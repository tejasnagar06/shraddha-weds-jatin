import React, {useEffect,useState} from "react";
import {createRoot} from "react-dom/client";
import "./style.css";

const wedding={date:"2027-02-02T10:30:00+05:30",dateLabel:"02 February 2027",venue:"Leuva Patel Wadi",address:"Hiramoti Chowk, Amreli, Gujarat 365601",map:"https://www.google.com/maps/search/?api=1&query=Leuva+Patel+Wadi%2C+Hiramoti+Chowk%2C+Amreli%2C+Gujarat+365601"};
const events=[
{name:"Haldi",gu:"હળદર",date:"Schedule to be announced",time:"Details coming soon",symbol:"✿"},
{name:"Mehendi",gu:"મહેંદી",date:"Schedule to be announced",time:"Details coming soon",symbol:"❋"},
{name:"Sangeet",gu:"સંગીત સંધ્યા",date:"Schedule to be announced",time:"Details coming soon",symbol:"♫"},
{name:"Wedding",gu:"શુભ લગ્ન",date:wedding.dateLabel,time:"10:30 AM · Hast Melap",symbol:"❀"},
{name:"Reception",gu:"સ્વાગત સમારંભ",date:"Schedule to be announced",time:"Details coming soon",symbol:"✧"}];
function Countdown(){const [left,setLeft]=useState({});useEffect(()=>{const tick=()=>{let d=Math.max(0,new Date(wedding.date)-Date.now());setLeft({Days:Math.floor(d/86400000),Hours:Math.floor(d/3600000%24),Minutes:Math.floor(d/60000%60),Seconds:Math.floor(d/1000%60)});};tick();let t=setInterval(tick,1000);return()=>clearInterval(t);},[]);return <div className="countdown">{Object.entries(left).map(([k,v])=><div className="count" key={k}><b>{String(v).padStart(2,"0")}</b><small>{k}</small></div>)}</div>}
function calendar(){const ics=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Shraddha Weds Jatin//Wedding//EN","BEGIN:VEVENT","UID:shraddha-jatin-wedding@2027","DTSTAMP:20261212T000000Z","DTSTART:20270202T050000Z","DTEND:20270202T070000Z","SUMMARY:Shraddha & Jatin - Wedding Ceremony","LOCATION:Leuva Patel Wadi, Hiramoti Chowk, Amreli, Gujarat 365601","DESCRIPTION:Hast Melap at 10:30 AM IST","END:VEVENT","END:VCALENDAR"].join("\r\n");let a=document.createElement("a");a.href=URL.createObjectURL(new Blob([ics],{type:"text/calendar"}));a.download="shraddha-jatin-wedding.ics";a.click();URL.revokeObjectURL(a.href);}
function App(){const [opened,setOpened]=useState(false),[music,setMusic]=useState(false),[menu,setMenu]=useState(false);const nav=[["Welcome","#welcome"],["Save the Date","#date"],["Celebrations","#events"],["Our Story","#story"],["Gallery","#gallery"],["Venue","#venue"]];return <main>
<audio id="bgmusic" src="/music/wedding-instrumental.mp3" loop/>
{!opened&&<div className="cover"><div className="cover-frame"><div className="om">ૐ</div><p className="gu">શુભ લગ્ન</p><small>WITH THE BLESSINGS OF OUR FAMILIES</small><h1>Shraddha <i>&</i> Jatin</h1><div className="rule">✦ ❧ ✦</div><p className="cover-date">02 · 02 · 2027</p><p className="gu">સ્નેહભર્યું આમંત્રણ</p><button onClick={()=>setOpened(true)}>Open Invitation ✧</button></div><p className="cover-foot">A NEW CHAPTER · A TIMELESS CELEBRATION</p></div>}
<header><a className="brand" href="#welcome">S <span>♥</span> J</a><button className="hamb" onClick={()=>setMenu(!menu)} aria-label="Menu">☰</button><nav className={menu?"show":""}>{nav.map(([n,h])=><a key={h} href={h} onClick={()=>setMenu(false)}>{n}</a>)}</nav><button className="music" onClick={async()=>{let a=document.getElementById("bgmusic");try{if(music){a.pause();setMusic(false)}else{await a.play();setMusic(true)}}catch{alert("Add your MP3 at public/music/wedding-instrumental.mp3 to enable music.")}}}>{music?"♫ Music On":"♪ Music Off"}</button></header>
<section className="hero section" id="welcome"><span className="flower left">❀</span><span className="flower right">❀</span><p className="gu">શુભ લગ્ન</p><small>TOGETHER WITH THEIR FAMILIES</small><h1>Shraddha <i>&</i> Jatin</h1><div className="rule">✦ ❧ ✦</div><p className="intro">With the blessings of our elders and the grace of the Almighty,<br/>we invite you to celebrate the beginning of our forever.</p><p className="gu">સ્નેહી સ્વજનો અને મિત્રોને હાર્દિક આમંત્રણ</p><a className="scroll" href="#date">SCROLL TO EXPLORE　⌄</a></section>
<section className="date-section section" id="date"><div className="heading"><small>A BEAUTIFUL BEGINNING</small><h2>Save the Date</h2><p className="gu">શુભ પ્રસંગે આપ સહુનું સ્વાગત છે</p></div><div className="date-card"><div className="tassel">✧<small>PULL THE TASSEL</small></div><div className="inner"><p className="gu">હસ્ત મેળાપ</p><small>THE WEDDING CEREMONY</small><div className="numbers"><span>02</span> · <span>02</span> · <span>2027</span></div><p className="weekday">TUESDAY　✦　10:30 AM</p><div className="rule">❀</div><p className="address">{wedding.venue}<br/>{wedding.address}</p><button className="outline" onClick={calendar}>＋ Add to Calendar</button></div></div><div className="count-wrap"><small>COUNTING DOWN TO OUR BIG DAY</small><Countdown/></div></section>
<section className="section events" id="events"><div className="heading"><small>CELEBRATE WITH US</small><h2>Wedding Festivities</h2><p className="gu">લગ્ન ઉત્સવ</p></div><div className="event-grid">{events.map((e,i)=><article className={e.name==="Wedding"?"event featured":"event"} key={e.name}><div className="symbol">{e.symbol}</div><small>0{i+1}</small><h3>{e.name}</h3><p className="gu">{e.gu}</p><div className="rule">✧</div><p>{e.date}</p><small>{e.time}</small></article>)}</div></section>
<section className="story section" id="story"><div className="photo large">
  <img src="/images/couple-1.jpeg" alt="Shraddha and Jatin" />
</div><div><small>TWO FAMILIES · ONE BEAUTIFUL BEGINNING</small><h2>Our Story</h2><p className="gu">અમારી કહાણી</p><div className="rule">❧ ✦ ❧</div><p className="story-copy">A new journey, a lifetime of memories, and a bond that brings two families together. We can't wait to celebrate this beautiful beginning with the people who mean the most to us.</p><p className="signature">Shraddha & Jatin</p></div></section>
<section className="section gallery" id="gallery"><div className="heading"><small>LITTLE MOMENTS, BIG MEMORIES</small><h2>Our Moments</h2><p className="gu">સુંદર યાદો</p></div><div className="gallery-grid">
  {[
  {src:"/images/couple-2.jpeg", caption:"A moment to remember"},
  {src:"/images/couple-3.jpeg", caption:"Together, forever"},
  {src:"/images/couple-4.jpeg", caption:"Our favourite memory"}
].map((photo,i)=>(
  <div className={"photo tile t"+i} key={photo.src}>
    <img src={photo.src} alt={photo.caption} />
    <b>{photo.caption}</b>
  </div>
))}
</div></section>
<section className="venue section" id="venue"><div className="heading"><small>WE WOULD LOVE TO SEE YOU</small><h2>Join Us</h2><p className="gu">આપની ઉપસ્થિતિ અમારે મન અમૂલ્ય છે</p></div><div className="venue-card"><div className="pin">⌖</div><small>THE WEDDING VENUE</small><h3>{wedding.venue}</h3><p>{wedding.address}</p><a className="gold-button" href={wedding.map} target="_blank" rel="noreferrer">⌖　View on Google Maps</a></div></section>
<footer><div className="footer-flower">❀</div><p className="gu">સ્નેહ અને આશીર્વાદ સાથે</p><small>WE CAN'T WAIT TO CELEBRATE WITH YOU</small><p className="signature">Shraddha <i>&</i> Jatin</p><p className="family">VAGHELA FAMILY　♥　NAGAR FAMILY</p><small>02 · 02 · 2027</small></footer>
</main>}
createRoot(document.getElementById("root")).render(<App/>);