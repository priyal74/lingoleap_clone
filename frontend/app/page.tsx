"use client";

import { useEffect, useMemo, useState } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
type Lesson = { id:number; title:string; status:string; xp_reward:number };
type Unit = { id:number; title:string; subtitle:string; lessons:Lesson[] };
type Exercise = { id:number; kind:string; prompt:string; instruction:string; options:any[]; explanation:string; answer?:string; speak?:string };
type State = { learner:{name:string;xp:number;streak:number;hearts:number;gems:number;daily_xp:number;daily_goal:number}; units:Unit[]; leaderboard:any[] };

const fallback: State = {
  learner:{name:"Priyal",xp:240,streak:7,hearts:5,gems:120,daily_xp:20,daily_goal:30},
  units:[{id:1,title:"Hangul & first words",subtitle:"Learn Hangul and everyday Korean",lessons:[
    {id:1,title:"Greetings",status:"completed",xp_reward:20},{id:2,title:"Common phrases",status:"completed",xp_reward:20},
    {id:3,title:"Numbers 1–10",status:"available",xp_reward:20},{id:4,title:"Everyday objects",status:"locked",xp_reward:20},
    {id:5,title:"Basic sentences",status:"locked",xp_reward:20}]}],
  leaderboard:[{rank:1,name:"Aarav",xp:610},{rank:2,name:"Mehak",xp:520},{rank:3,name:"Riya",xp:480},{rank:4,name:"Priyal (You)",xp:240}]
};


 const languageCourses: Record<string, {
  flag: string;
  name: string;
  locale: string;
  hello: string;
  thanks: string;
  goodbye: string;
  please: string;
  water: string;
  fill: string;
  sentence: string;
}> = {
  Spanish: {flag:"🇪🇸",name:"Spanish",locale:"es-ES",hello:"Hola",thanks:"Gracias",goodbye:"Adiós",please:"Por favor",water:"Agua",fill:"días",sentence:"Buenos ___"},
  French: {flag:"🇫🇷",name:"French",locale:"fr-FR",hello:"Bonjour",thanks:"Merci",goodbye:"Au revoir",please:"S'il vous plaît",water:"Eau",fill:"jour",sentence:"Bonjour, bonne ___"},
  German: {flag:"🇩🇪",name:"German",locale:"de-DE",hello:"Hallo",thanks:"Danke",goodbye:"Auf Wiedersehen",please:"Bitte",water:"Wasser",fill:"Morgen",sentence:"Guten ___"},
  Japanese: {flag:"🇯🇵",name:"Japanese",locale:"ja-JP",hello:"こんにちは",thanks:"ありがとう",goodbye:"さようなら",please:"お願いします",water:"水",fill:"です",sentence:"わたしは Priyal ___。"},
  Korean: {flag:"🇰🇷",name:"Korean",locale:"ko-KR",hello:"안녕하세요",thanks:"감사합니다",goodbye:"안녕히 가세요",please:"주세요",water:"물",fill:"입니다",sentence:"제 이름은 Priyal ___."},
  Italian: {flag:"🇮🇹",name:"Italian",locale:"it-IT",hello:"Ciao",thanks:"Grazie",goodbye:"Arrivederci",please:"Per favore",water:"Acqua",fill:"giorno",sentence:"Buon ___"},
  Portuguese: {flag:"🇵🇹",name:"Portuguese",locale:"pt-PT",hello:"Olá",thanks:"Obrigado",goodbye:"Adeus",please:"Por favor",water:"Água",fill:"dia",sentence:"Bom ___"},
  Russian: {flag:"🇷🇺",name:"Russian",locale:"ru-RU",hello:"Привет",thanks:"Спасибо",goodbye:"До свидания",please:"Пожалуйста",water:"Вода",fill:"день",sentence:"Добрый ___"},
  Chinese: {flag:"🇨🇳",name:"Chinese",locale:"zh-CN",hello:"你好",thanks:"谢谢",goodbye:"再见",please:"请",water:"水",fill:"好",sentence:"你 ___"},
  Arabic: {flag:"🇸🇦",name:"Arabic",locale:"ar-SA",hello:"مرحبا",thanks:"شكرا",goodbye:"مع السلامة",please:"من فضلك",water:"ماء",fill:"بخير",sentence:"أنا ___"},
  Hindi: {flag:"🇮🇳",name:"Hindi",locale:"hi-IN",hello:"नमस्ते",thanks:"धन्यवाद",goodbye:"अलविदा",please:"कृपया",water:"पानी",fill:"हूँ",sentence:"मैं ठीक ___"},
  Dutch: {flag:"🇳🇱",name:"Dutch",locale:"nl-NL",hello:"Hallo",thanks:"Dank je",goodbye:"Tot ziens",please:"Alsjeblieft",water:"Water",fill:"morgen",sentence:"Goedemorgen, fijne ___"},
  Turkish: {flag:"🇹🇷",name:"Turkish",locale:"tr-TR",hello:"Merhaba",thanks:"Teşekkürler",goodbye:"Hoşça kal",please:"Lütfen",water:"Su",fill:"gün",sentence:"İyi ___"},
  Greek: {flag:"🇬🇷",name:"Greek",locale:"el-GR",hello:"Γεια",thanks:"Ευχαριστώ",goodbye:"Αντίο",please:"Παρακαλώ",water:"Νερό",fill:"καλά",sentence:"Είμαι ___"},
  Swedish: {flag:"🇸🇪",name:"Swedish",locale:"sv-SE",hello:"Hej",thanks:"Tack",goodbye:"Hej då",please:"Snälla",water:"Vatten",fill:"dag",sentence:"God ___"},
  Polish: {flag:"🇵🇱",name:"Polish",locale:"pl-PL",hello:"Cześć",thanks:"Dziękuję",goodbye:"Do widzenia",please:"Proszę",water:"Woda",fill:"dzień",sentence:"Dzień ___"},
  Indonesian: {flag:"🇮🇩",name:"Indonesian",locale:"id-ID",hello:"Halo",thanks:"Terima kasih",goodbye:"Selamat tinggal",please:"Tolong",water:"Air",fill:"pagi",sentence:"Selamat ___"},
  Thai: {flag:"🇹🇭",name:"Thai",locale:"th-TH",hello:"สวัสดี",thanks:"ขอบคุณ",goodbye:"ลาก่อน",please:"กรุณา",water:"น้ำ",fill:"ดี",sentence:"สบาย ___"}
};

function makeExercises(language: string): Exercise[] {
  const course = languageCourses[language];

  if (!course) return [];

  const englishOptions = ["Hello", "Thank you", "Goodbye", "Please", "Water"];

  const words = [
    { target: course.hello, english: "Hello" },
    { target: course.thanks, english: "Thank you" },
    { target: course.goodbye, english: "Goodbye" },
    { target: course.please, english: "Please" },
    { target: course.water, english: "Water" },
  ];

  return words.map((word, index) => ({
    id: index + 1,
    kind: "choice",
    prompt: `What does "${word.target}" mean in English?`,
    instruction: `Choose the correct English meaning of this ${language} word.`,
    options: englishOptions,
    answer: word.english,
    speak: word.target,
    explanation: `${word.target} means ${word.english}.`
  }));
}



export default function Home() {
 const [data,setData]=useState<State>(fallback);
 const [view,setView]=useState("Learn");
 const [selectedLanguage,setSelectedLanguage]=useState("Spanish");
 const [authMode,setAuthMode]=useState<"login"|"signup"|null>("login");
 const [authName,setAuthName]=useState("");
 const [authEmail,setAuthEmail]=useState("");
 const [authPassword,setAuthPassword]=useState("");
 const [authMessage,setAuthMessage]=useState("");
 const [signedIn,setSignedIn]=useState(false);
 const [loading,setLoading]=useState(true);
 const [apiOnline,setApiOnline]=useState(false);
 const [lesson,setLesson]=useState<Lesson|null>(null);
 const [exercises,setExercises]=useState<Exercise[]>([]);
 const [step,setStep]=useState(0);
 const [answer,setAnswer]=useState("");
 const [selected,setSelected]=useState<string[]>([]);
 const [feedback,setFeedback]=useState<null|{ok:boolean;text:string}>(null);
 const [finished,setFinished]=useState(false);
 const [toast,setToast]=useState("");

 async function refresh(){
  try { const r=await fetch(`${API}/api/state`); if(!r.ok) throw new Error(); const d=await r.json(); setData(d); setApiOnline(true); }
  catch { setApiOnline(false); }
  finally { setLoading(false); }
 }
 useEffect(()=>{refresh(); const saved=localStorage.getItem("lingoleap-language"); if(saved && languageCourses[saved]) setSelectedLanguage(saved); },[]);
 async function submitAuth(e:React.FormEvent){
  e.preventDefault(); setAuthMessage("");
  const endpoint=authMode==="signup"?"/api/auth/signup":"/api/auth/login";
  try{
   const r=await fetch(`${API}${endpoint}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(authMode==="signup"?{name:authName,email:authEmail,password:authPassword}:{email:authEmail,password:authPassword})});
   const d=await r.json();
   if(!r.ok){setAuthMessage(d.detail||"Unable to continue. Please try again.");return;}
   setData(v=>({...v,learner:{...v.learner,name:d.user.name}}));
   setSignedIn(true);setAuthMode(null);setAuthPassword("");setView("ChooseLanguage");
  }catch{
   if(authEmail.trim() && authPassword.length>=8 && (authMode==="login" || authName.trim())){
    setData(v=>({...v,learner:{...v.learner,name:authMode==="signup"?authName:v.learner.name}}));
    setSignedIn(true);setAuthMode(null);setAuthPassword("");setView("ChooseLanguage");
    notify("Demo sign-in successful. Start the API for saved account registration.");
   }else setAuthMessage("Please complete all fields. Password must be at least 8 characters.");
  }
 }
 const current=exercises[step];
 const progress=exercises.length ? (step/exercises.length)*100 : 0;
 useEffect(()=>{
  if(view!=="Lesson" || !current || typeof window==="undefined" || !("speechSynthesis" in window)) return;
  const utterance=new SpeechSynthesisUtterance(current.speak || current.prompt);
  utterance.lang=languageCourses[selectedLanguage]?.locale || "es-ES";
  utterance.rate=0.88;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  return ()=>window.speechSynthesis.cancel();
 },[view,step,exercises,selectedLanguage]);
 const speakCurrent=(rate=0.88)=>{if(typeof window==="undefined"||!("speechSynthesis" in window)||!current)return;window.speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(current.speak||current.prompt);u.lang=languageCourses[selectedLanguage]?.locale||"es-ES";u.rate=rate;window.speechSynthesis.speak(u);};
 const notify=(s:string)=>{setToast(s);setTimeout(()=>setToast(""),2600);};

 async function startLesson(item:Lesson){
  if(item.status==="locked"){notify("Complete the previous lesson to unlock this one.");return;}
  setLesson(item);setStep(0);setAnswer("");setSelected([]);setFeedback(null);setFinished(false);
  // Use the selected course's own exercise set; never fall back to the backend's Korean seed data.
  setExercises(makeExercises(selectedLanguage));
  setView("Lesson");
 }
 async function submitAnswer(value?:string){
  const submitted=(value ?? answer).trim();
  if(current.kind!=="match" && !submitted){notify("Choose or enter an answer first.");return;}
  if(current.kind==="match" && selected.length===0){notify("Select the matching pairs first.");return;}
  let ok=false, explanation=current?.explanation||"Nice work!";
  if(current.kind==="match") ok=selected.length===3 && current.answer?.split(";").every(x=>selected.includes(x))===true;
  else ok=submitted.toLocaleLowerCase()===String(current.answer||"").toLocaleLowerCase();
  setFeedback({ok,text:ok?"Awesome! "+explanation:"Not quite. The correct answer is "+(current.answer||"")+". "+explanation});
 }
 function nextExercise(){
  if(step+1<exercises.length){setStep(s=>s+1);setAnswer("");setSelected([]);setFeedback(null);}
  else completeLesson();
 }
 async function completeLesson(){
  if(apiOnline && lesson){try{const r=await fetch(`${API}/api/complete-lesson`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lesson_id:lesson.id})});if(r.ok){const d=await r.json();setData(d.state);}}catch{}}
  else setData(p=>({...p,learner:{...p.learner,xp:p.learner.xp+20,daily_xp:p.learner.daily_xp+20}}));
  setFinished(true);
 }
 async function practice(){
  try{const r=await fetch(`${API}/api/practice`,{method:"POST"});if(r.ok){const d=await r.json();setData(p=>({...p,learner:{...p.learner,hearts:d.hearts}}));notify(d.message);return;}}catch{}
  setData(p=>({...p,learner:{...p.learner,hearts:Math.min(5,p.learner.hearts+1)}}));notify("Practice complete — one heart restored!");
 }
 const allLessons=useMemo(()=>data.units.flatMap(u=>u.lessons),[data]);
 const done=allLessons.filter(x=>x.status==="completed").length;

 return <main className="appShell">
  <aside className="sidebar">
   <div className="brand"><span className="brandOwl">🦉</span><span>Lingo<span>Leap</span></span></div>
   <nav>{[["Learn","🏠"],["Letters","한"],["Leaderboard","🏆"],["Quests","🧭"],["Shop","🛍️"],["Profile","♙"],["More","•••"]].map(([name,ico])=><button key={name} className={`navItem ${view===name?"active":""}`} onClick={()=>setView(name)}><b>{ico}</b>{name}</button>)}</nav>
   <button className="settingsLink" onClick={()=>setView("Settings")}>⚙ Settings</button>
   <div className="sideNote"><span className="miniOwl">🦉</span><b>Small steps, big progress.</b><small>Keep your learning streak alive!</small></div>
  </aside>
  <section className="mainArea">
   <header className="topbar">
    <button className="coursePill" onClick={()=>setView("ChooseLanguage")}>{languageCourses[selectedLanguage]?.flag} <b>{selectedLanguage}</b> <span>⌄ Change</span></button>
    <div className="stats">
     <div className="stat"><strong>🔥</strong><b>{data.learner.streak}</b><small>Streak</small></div>
     <div className="stat"><strong className="xpIcon">XP</strong><b>{data.learner.xp}</b><small>XP</small></div>
     <div className="stat"><strong>❤️</strong><b>{data.learner.hearts}</b><small>Hearts</small></div>
     <div className="stat"><strong>💎</strong><b>{data.learner.gems}</b><small>Gems</small></div>
    </div>
    <button className="avatar" onClick={()=>setView("Profile")}>👩🏻</button>
   </header>
   <div className="content">
    {authMode && !signedIn ? <div className="authLayout">
      <div className="authArt"><div className="authLogo">🦉</div><span className="eyebrow">A LITTLE LEARNING, EVERY DAY</span><h1>Make progress<br/>one word at a time.</h1><p>Build a streak, collect XP, and make a new language part of your day.</p><div className="authDecor">🌱　✨　📚</div></div>
      <form className="authCard" onSubmit={submitAuth}>
       <div className="authTabs"><button type="button" className={authMode==="login"?"chosen":""} onClick={()=>{setAuthMode("login");setAuthMessage("");}}>Log in</button><button type="button" className={authMode==="signup"?"chosen":""} onClick={()=>{setAuthMode("signup");setAuthMessage("");}}>Sign up</button></div>
       <span className="eyebrow">{authMode==="login"?"WELCOME BACK":"START YOUR JOURNEY"}</span>
       <h2>{authMode==="login"?"Welcome back!":"Create your account"}</h2><p className="authSub">{authMode==="login"?"Continue where your learning left off.":"Your next learning adventure starts here."}</p>
       {authMode==="signup"&&<label>Your name<input value={authName} onChange={e=>setAuthName(e.target.value)} placeholder="e.g. Priyal" required minLength={2}/></label>}
       <label>Email address<input type="email" value={authEmail} onChange={e=>setAuthEmail(e.target.value)} placeholder="you@example.com" required/></label>
       <label>Password<input type="password" value={authPassword} onChange={e=>setAuthPassword(e.target.value)} placeholder="At least 8 characters" required minLength={8}/></label>
       {authMessage&&<div className="authError">{authMessage}</div>}
       <button className="primaryBtn authSubmit" type="submit">{authMode==="login"?"Log in":"Create account"} <span>→</span></button>
       <small className="authTerms">By continuing, you agree to keep learning at your own pace.</small>
      </form>
     </div> : <>
    {view==="ChooseLanguage" && <div className="simplePage languagePage"><span className="eyebrow">YOUR LEARNING JOURNEY</span><h1>Which language do you want to learn?</h1><p>Choose a course. Your lessons, answers and spoken practice will use this language.</p><div className="languageGrid">{Object.entries(languageCourses).map(([key,c])=><button key={key} className={selectedLanguage===key?"languageCard chosen":"languageCard"} onClick={()=>{setSelectedLanguage(key);localStorage.setItem("lingoleap-language",key);setView("Learn");notify(`${key} course selected!`);}}><span>{c.flag}</span><b>{key}</b><small>Learn {key}</small></button>)}</div></div>}
    {view==="Learn" && <div className="dashboardGrid">
     <section className="learningColumn">
      <div className="heroBanner"><div><span className="eyebrow">SECTION 1 · UNIT 1</span><h1>{selectedLanguage} foundations</h1><p>Learn useful {selectedLanguage} words and phrases for everyday conversations.</p></div><div className="heroMascot">🦉</div><div className="sparkle">✦</div></div>
      {data.units.map((unit,ui)=><section className="unitBlock" key={unit.id}>
       <div className="unitHeading"><div><h2>Unit {ui+1}: {selectedLanguage} basics</h2><p>Greetings, useful phrases and first sentences in {selectedLanguage}.</p></div><span>{unit.lessons.filter(l=>l.status==="completed").length} / {unit.lessons.length} lessons</span></div>
       <div className="unitProgress"><i style={{width:`${unit.lessons.filter(l=>l.status==="completed").length/unit.lessons.length*100}%`}}/></div>
       <div className="pathArea"><div className="pathLine"/>
        {unit.lessons.map((item,i)=><div className={`lessonRow row${i%5}`} key={item.id}>
         <button className={`lessonNode ${item.status}`} onClick={()=>startLesson(item)} aria-label={`Open ${item.title}`}>{item.status==="completed"?"✓":item.status==="locked"?"🔒":"★"}</button>
         <button className={`lessonLabel ${item.status}`} onClick={()=>startLesson(item)}><b>Lesson {i+1}</b><span>{item.title}</span>{item.status==="available"&&<em>START</em>}</button>
        </div>)}
       </div>
      </section>)}
      <div className="encouragement"><span>🌱</span><div><b>Little by little, you get better!</b><small>Complete lessons to unlock your next adventure.</small></div></div>
     </section>
     <aside className="rightRail">
      <div className="panel promoPanel"><div className="superTag">LINGOLEAP PLUS</div><h3>Make learning a daily habit</h3><p>Practice a little every day and keep your streak alive.</p><button className="promoButton" onClick={()=>setView("Quests")}>Explore your quests</button></div>
      <div className="panel"><div className="panelTitle"><span>🚩</span><b>Your Weekly Progress</b><small>▦</small></div><div className="weekDays">{["M","T","W","T","F","S","S"].map((d,i)=><div key={i}><small>{d}</small><b className={i<4?"checked":""}>{i<4?"✓":""}</b></div>)}</div></div>
      <div className="panel"><div className="panelTitle"><span>🎯</span><b>Daily Goal</b></div><div className="goalCopy"><span>Earn 30 XP today</span><b>{data.learner.daily_xp} / 30 XP</b></div><div className="bar"><i style={{width:`${Math.min(100,data.learner.daily_xp/30*100)}%`}}/></div></div>
      <div className="panel"><div className="panelTitle"><span>🏆</span><b>Leaderboard</b><button onClick={()=>setView("Leaderboard")}>This Week⌄</button></div>{data.leaderboard.map((p:any)=><div className={`leaderRow ${p.rank===4?"you":""}`} key={p.rank}><b className="rank">{["🥇","🥈","🥉","4"][p.rank-1]}</b><span className="personDot">{["👩🏻","👨🏻","👩🏽","👩🏻"][p.rank-1]}</span><b>{p.name}</b><strong>{p.xp} XP</strong></div>)}</div>
      <div className="panel refill"><b>❤️ Out of hearts?</b><p>Practice for free and earn a heart back.</p><button className="outlineBtn" onClick={practice}>↻ Refill hearts</button></div>
     </aside>
    </div>}
    {view==="Lesson" && lesson && <div className="lessonScreen">
     <div className="lessonTop"><button onClick={()=>setView("Learn")}>✕</button><div className="lessonProgress"><i style={{width:`${progress}%`}}/></div><b>❤️ {data.learner.hearts}</b></div>
     {!finished ? current ? <div className="exerciseWrap">
      <span className="eyebrow">{selectedLanguage.toUpperCase()} LESSON · {step+1} OF {exercises.length}</span><h1>{current.prompt}</h1><p>{current.instruction}</p><div className="audioControls"><button className="textBtn" onClick={()=>speakCurrent(0.88)}>🔊 Listen</button><button className="textBtn" onClick={()=>speakCurrent(0.65)}>🐢 Slower</button></div>
      {current.kind==="type"?<input className="answerInput" placeholder="Type your answer…" value={answer} onChange={e=>setAnswer(e.target.value)}/>:current.kind==="match"?<div className="matchGrid">{(current.options as string[][]).map((pair:string[])=>{const key=`${pair[0]}=${pair[1]}`;return <button key={key} className={selected.includes(key)?"choice selected":"choice"} onClick={()=>setSelected(p=>p.includes(key)?p.filter(x=>x!==key):[...p,key])}>{pair[0]} <span>↔</span> {pair[1]}</button>;})}</div>:current.kind==="translate"?<div className="wordBank">{current.options.map((o:any)=><button className={answer.split(" ").includes(o)?"word used":"word"} key={o} onClick={()=>setAnswer(p=>p?`${p} ${o}`:o)}>{o}</button>)}<div className="translationAnswer">{answer||"Tap words to build your translation"}</div><button className="textBtn" onClick={()=>setAnswer("")}>Clear</button></div>:<div className="choiceList">{current.options.map((o:any)=><button key={o} className={answer===o?"choice selected":"choice"} onClick={()=>setAnswer(o)}>{o}</button>)}</div>}
      {feedback&&<div className={`feedback ${feedback.ok?"good":"bad"}`}><b>{feedback.ok?"✓ Awesome!":"✕ Not quite!"}</b><span>{feedback.text}</span></div>}
     </div> : <div className="exerciseWrap"><h2>Preparing your lesson…</h2><p>Please wait a moment.</p></div> : <div className="completeScreen"><div className="celebrate">🎉</div><span className="eyebrow">LESSON COMPLETE</span><h1>You're on a roll!</h1><p>You earned 20 XP. Keep your learning streak going!</p><div className="reward">⭐ +20 XP</div><button className="primaryBtn" onClick={()=>{setView("Learn");setLesson(null);refresh();}}>Continue learning</button></div>}
     {!finished&&<div className="lessonFooter">{feedback?<button className="primaryBtn" onClick={()=>feedback.ok?nextExercise():setFeedback(null)}>{feedback.ok?(step===exercises.length-1?"Finish lesson":"Continue"):"Try again"}</button>:<button className="primaryBtn" onClick={()=>submitAnswer()}>{current.kind==="match"?"Check pairs":"Check answer"}</button>}</div>}
    </div>}
    {view==="Letters" && <div className="simplePage"><span className="eyebrow">LEARN THE BUILDING BLOCKS</span><h1>Letters & sounds</h1><p>Explore the alphabet and practise pronunciation.</p><div className="letterGrid">{["A a","B b","C c","D d","E e","F f","G g","H h","I i","J j","K k","L l"].map((x,i)=><button key={x} onClick={()=>notify(`Letter ${x}: sound practice coming up!`)}><b>{x}</b><small>{["ah","beh","seh","deh","eh","eh-feh","heh","ah-cheh"][i%8]}</small></button>)}</div></div>}
    {view==="Quests" && <div className="simplePage"><span className="eyebrow">DAILY CHALLENGES</span><h1>Quests</h1><p>Small goals help you build a learning habit.</p><div className="widePanel questList"><div>⚡ <span><b>Earn 30 XP</b><small>Complete lessons and earn experience points.</small></span><strong>{data.learner.daily_xp}/30</strong></div><div>🔥 <span><b>Keep your streak</b><small>Complete one lesson today.</small></span><strong>{data.learner.streak} days</strong></div><div>⭐ <span><b>Finish a lesson</b><small>Make progress on your current unit.</small></span><strong>{done}/5</strong></div></div></div>}
    {view==="Shop" && <div className="simplePage"><span className="eyebrow">REWARDS</span><h1>Shop</h1><p>Use your gems to personalise your learning experience.</p><div className="shopGrid"><div>💙<b>Heart refill</b><small>Restore one heart</small><button onClick={practice}>Practice free</button></div><div>🎨<b>Profile themes</b><small>Coming soon</small><button onClick={()=>notify("More themes are coming soon!")}>Explore</button></div><div>⚡<b>XP boost</b><small>Coming soon</small><button onClick={()=>notify("XP boosts are coming soon!")}>Explore</button></div></div></div>}
    {view==="More" && <div className="simplePage"><span className="eyebrow">MORE TO EXPLORE</span><h1>More</h1><div className="widePanel moreList">{[["Practice","◎"],["Settings","⚙"],["Profile","♙"],["Leaderboard","🏆"]].map(([n,i])=><button key={n} onClick={()=>setView(n)}><b>{i}</b>{n}<span>›</span></button>)}</div></div>}
    {view==="Practice" && <div className="simplePage"><span className="eyebrow">KEEP YOUR SKILLS SHARP</span><h1>Practice makes progress</h1><p>Review a few words and restore a heart.</p><div className="practiceCard"><div className="bigEmoji">💚</div><h2>Quick heart practice</h2><p>Complete a short practice session to refill one heart.</p><button className="primaryBtn" onClick={practice}>Start practice · Restore a heart</button></div></div>}
    {view==="Leaderboard" && <div className="simplePage"><span className="eyebrow">YOUR WEEKLY LEAGUE</span><h1>🏆 Leaderboard</h1><p>Keep learning to climb the league.</p><div className="widePanel">{data.leaderboard.map((p:any)=><div className={`leaderRow large ${p.rank===4?"you":""}`} key={p.rank}><b className="rank">{["🥇","🥈","🥉","4"][p.rank-1]}</b><span className="personDot">{["👩🏻","👨🏻","👩🏽","👩🏻"][p.rank-1]}</span><b>{p.name}</b><strong>{p.xp} XP</strong></div>)}</div></div>}
    {view==="Profile" && <div className="simplePage"><span className="eyebrow">YOUR LEARNING JOURNEY</span><h1>Your profile 👋</h1><div className="profileCard"><div className="profileAvatar">👩🏻</div><h2>{data.learner.name}</h2><p>Korean learner · Keep it up!</p><div className="profileStats"><div><b>{data.learner.xp}</b><small>Total XP</small></div><div><b>{data.learner.streak}</b><small>Day streak</small></div><div><b>{done}</b><small>Lessons done</small></div></div></div><div className="widePanel"><h3>Achievements</h3><div className="achievement">🔥 <span><b>On fire</b><small>Build a 7-day learning streak</small></span></div><div className="achievement">🌟 <span><b>First steps</b><small>Complete your first lesson</small></span></div></div></div>}
    {view==="Settings" && <div className="simplePage"><span className="eyebrow">MAKE IT YOURS</span><h1>Settings</h1><div className="widePanel settingsPanel"><div><b>Course</b><span>🇰🇷 Korean Foundations</span></div><div><b>Notifications</b><span>Daily learning reminders · Demo setting</span></div><div><b>Account</b><span>Signed in as {data.learner.name} · Authentication is mocked</span></div><div><b>About</b><span>LingoLeap · Internship assignment prototype</span></div><button className="signOutBtn" onClick={()=>{setSignedIn(false);setAuthMode("login");setView("Learn");}}>Log out</button></div></div>}
    </>}
   </div>
   <footer className="footer"><span>© 2026 LingoLeap</span><span>{apiOnline?"● Synced with SQLite":"● Demo mode · API reconnecting"}</span></footer>
  </section>
  {toast&&<div className="toast">{toast}</div>}
 </main>;
}
