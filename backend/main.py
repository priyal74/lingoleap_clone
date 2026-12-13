from datetime import date
from pathlib import Path
import hashlib, secrets
from typing import Optional
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String, Boolean, ForeignKey, Text
from sqlalchemy.orm import declarative_base, sessionmaker, Session, relationship

ROOT = Path(__file__).resolve().parent
DATABASE_URL = f"sqlite:///{ROOT / 'lingoleap.db'}"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Learner(Base):
    __tablename__ = "learner"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, default="Priyal")
    xp = Column(Integer, default=240)
    streak = Column(Integer, default=7)
    hearts = Column(Integer, default=5)
    gems = Column(Integer, default=120)
    daily_xp = Column(Integer, default=20)
    last_activity = Column(String, default=str(date.today()))

class Unit(Base):
    __tablename__ = "unit"
    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    subtitle = Column(String, default="")
    order = Column(Integer, default=1)
    lessons = relationship("Lesson", back_populates="unit", cascade="all, delete-orphan")

class Lesson(Base):
    __tablename__ = "lesson"
    id = Column(Integer, primary_key=True)
    unit_id = Column(Integer, ForeignKey("unit.id"))
    title = Column(String, nullable=False)
    order = Column(Integer, default=1)
    status = Column(String, default="locked")
    xp_reward = Column(Integer, default=20)
    unit = relationship("Unit", back_populates="lessons")
    exercises = relationship("Exercise", back_populates="lesson", cascade="all, delete-orphan")

class Exercise(Base):
    __tablename__ = "exercise"
    id = Column(Integer, primary_key=True)
    lesson_id = Column(Integer, ForeignKey("lesson.id"))
    kind = Column(String)
    prompt = Column(String)
    instruction = Column(String, default="")
    options = Column(Text, default="")
    answer = Column(String)
    explanation = Column(String, default="")
    lesson = relationship("Lesson", back_populates="exercises")

class LessonCompletion(Base):
    __tablename__ = "lesson_completion"
    id = Column(Integer, primary_key=True)
    lesson_id = Column(Integer, ForeignKey("lesson.id"))
    completed_on = Column(String, default=str(date.today()))
    xp_earned = Column(Integer, default=20)



class Account(Base):
    __tablename__ = "account"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)

def password_digest(password: str) -> str:
    salt = "lingoleap-demo-auth-v1"
    return hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt.encode("utf-8"), 180000).hex()

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def seed(db: Session):
    if db.query(Learner).first():
        return
    db.add(Learner(name="Priyal"))
    units_data = [
        ("Hangul & first words", "Learn Hangul and everyday Korean", [
            ("Greetings", "completed"), ("Common phrases", "completed"),
            ("Numbers 1–10", "available"), ("Everyday objects", "locked"),
            ("Basic sentences", "locked")]),
        ("Build your basics", "Start making simple sentences", [
            ("People and places", "locked"), ("Food and drink", "locked"),
            ("Quick review", "locked")])
    ]
    for ui, (title, subtitle, lessons) in enumerate(units_data, 1):
        unit = Unit(title=title, subtitle=subtitle, order=ui)
        db.add(unit); db.flush()
        for li, (ltitle, status) in enumerate(lessons, 1):
            lesson = Lesson(unit_id=unit.id, title=ltitle, order=li, status=status)
            db.add(lesson); db.flush()
            if status == "available":
                exercises = [
                    ("multiple_choice", "How do you say “hello” in Korean?", "Choose the correct translation", '["안녕하세요","감사합니다","안녕히 가세요","주세요"]', "안녕하세요", "안녕하세요 means hello."),
                    ("translate", "Translate: Thank you", "Choose the words in the correct order", '["감사합니다","안녕하세요","안녕히","가세요"]', "감사합니다", "감사합니다 means thank you."),
                    ("fill_blank", "Complete: 제 이름은 Priyal___ .", "Choose the missing word", '["입니다","감사합니다","안녕하세요"]', "입니다", "입니다 completes the sentence politely."),
                    ("type", "Type “hello” in Korean", "Write the Korean translation", "[]", "안녕하세요", "안녕하세요 means hello."),
                    ("match", "Match each Korean word to English", "Select matching pairs", '[["안녕하세요","Hello"],["감사합니다","Thank you"],["안녕히 가세요","Goodbye"]]', "안녕하세요=Hello;감사합니다=Thank you;안녕히 가세요=Goodbye", "Great matching!")
                ]
                for kind, prompt, instruction, options, answer, explanation in exercises:
                    db.add(Exercise(lesson_id=lesson.id, kind=kind, prompt=prompt, instruction=instruction, options=options, answer=answer, explanation=explanation))
    db.commit()

app = FastAPI(title="LingoLeap API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

@app.on_event("startup")
def startup():
    db = SessionLocal()
    seed(db)
    db.close()

def learner_dict(l):
    return {"name": l.name, "xp": l.xp, "streak": l.streak, "hearts": l.hearts, "gems": l.gems, "daily_xp": l.daily_xp, "daily_goal": 30}

def state_payload(db):
    learner = db.query(Learner).first()
    units = []
    for u in db.query(Unit).order_by(Unit.order):
        units.append({"id": u.id, "title": u.title, "subtitle": u.subtitle, "lessons": [
            {"id": x.id, "title": x.title, "status": x.status, "xp_reward": x.xp_reward}
            for x in sorted(u.lessons, key=lambda z: z.order)
        ]})
    leaderboard = [
        {"rank": 1, "name": "Aarav", "xp": 610},
        {"rank": 2, "name": "Mehak", "xp": 520},
        {"rank": 3, "name": "Riya", "xp": 480},
        {"rank": 4, "name": learner.name + " (You)", "xp": learner.xp},
    ]
    return {"learner": learner_dict(learner), "units": units, "leaderboard": leaderboard}


class SignupBody(BaseModel):
    name: str
    email: str
    password: str

class LoginBody(BaseModel):
    email: str
    password: str

@app.post("/api/auth/signup")
def signup(body: SignupBody, db: Session = Depends(get_db)):
    name = body.name.strip()
    email = body.email.strip().lower()
    if len(name) < 2:
        raise HTTPException(400, "Please enter your name.")
    if "@" not in email or "." not in email:
        raise HTTPException(400, "Please enter a valid email address.")
    if len(body.password) < 8:
        raise HTTPException(400, "Password must contain at least 8 characters.")
    if db.query(Account).filter(Account.email == email).first():
        raise HTTPException(409, "An account with this email already exists. Please log in.")
    account = Account(name=name, email=email, password_hash=password_digest(body.password))
    db.add(account)
    db.commit()
    return {"success": True, "user": {"name": account.name, "email": account.email}}

@app.post("/api/auth/login")
def login(body: LoginBody, db: Session = Depends(get_db)):
    email = body.email.strip().lower()
    account = db.query(Account).filter(Account.email == email).first()
    if not account or account.password_hash != password_digest(body.password):
        raise HTTPException(401, "Incorrect email or password.")
    return {"success": True, "user": {"name": account.name, "email": account.email}}

@app.get("/")
def root():
    return {"message": "LingoLeap API is running", "docs": "/docs"}

@app.get("/api/health")
def health():
    return {"status": "ok"}

@app.get("/api/state")
def get_state(db: Session = Depends(get_db)):
    return state_payload(db)

@app.get("/api/lesson/{lesson_id}")
def get_lesson(lesson_id: int, db: Session = Depends(get_db)):
    lesson = db.query(Lesson).filter(Lesson.id == lesson_id).first()
    if not lesson:
        raise HTTPException(404, "Lesson not found")
    if lesson.status == "locked":
        raise HTTPException(403, "This lesson is locked. Complete the previous lesson first.")
    return {"id": lesson.id, "title": lesson.title, "xp_reward": lesson.xp_reward, "exercises": [
        {"id": e.id, "kind": e.kind, "prompt": e.prompt, "instruction": e.instruction,
         "options": __import__("json").loads(e.options or "[]"), "explanation": e.explanation}
        for e in sorted(lesson.exercises, key=lambda z: z.id)
    ]}

class AnswerBody(BaseModel):
    exercise_id: int
    answer: str

@app.post("/api/answer")
def answer(body: AnswerBody, db: Session = Depends(get_db)):
    ex = db.query(Exercise).filter(Exercise.id == body.exercise_id).first()
    if not ex: raise HTTPException(404, "Exercise not found")
    correct = body.answer.strip().lower() == ex.answer.strip().lower()
    learner = db.query(Learner).first()
    if not correct:
        learner.hearts = max(0, learner.hearts - 1)
    db.commit()
    return {"correct": correct, "hearts": learner.hearts, "explanation": ex.explanation}

class CompleteBody(BaseModel):
    lesson_id: int

@app.post("/api/complete-lesson")
def complete(body: CompleteBody, db: Session = Depends(get_db)):
    lesson = db.query(Lesson).filter(Lesson.id == body.lesson_id).first()
    if not lesson: raise HTTPException(404, "Lesson not found")
    learner = db.query(Learner).first()
    if not db.query(LessonCompletion).filter_by(lesson_id=lesson.id).first():
        reward = lesson.xp_reward
        learner.xp += reward
        learner.daily_xp += reward
        db.add(LessonCompletion(lesson_id=lesson.id, xp_earned=reward))
    lesson.status = "completed"
    next_lesson = db.query(Lesson).filter(Lesson.unit_id == lesson.unit_id, Lesson.order == lesson.order + 1).first()
    if next_lesson and next_lesson.status == "locked":
        next_lesson.status = "available"
    db.commit()
    return {"success": True, "xp_awarded": lesson.xp_reward, "state": state_payload(db)}

@app.post("/api/practice")
def practice(db: Session = Depends(get_db)):
    learner = db.query(Learner).first()
    learner.hearts = min(5, learner.hearts + 1)
    db.commit()
    return {"hearts": learner.hearts, "message": "Practice complete — one heart restored!"}

@app.get("/api/leaderboard")
def leaderboard(db: Session = Depends(get_db)):
    return state_payload(db)["leaderboard"]

@app.get("/api/profile")
def profile(db: Session = Depends(get_db)):
    state = state_payload(db)
    completed = db.query(LessonCompletion).count()
    return {**state["learner"], "completed_lessons": completed, "course": "Korean Foundations", "league": "Sapphire League"}
