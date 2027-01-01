import { useMemo, useState } from 'react';
import { Swords, Trophy, Users, Wallet, CalendarDays, ShieldCheck, LayoutDashboard, Gamepad2, Bell, Settings, Menu, X, ArrowUpRight, Clock3, CheckCircle2, Plus, Search, ChevronRight, LogOut, Copy } from 'lucide-react';
import { supabase, backendReady } from './supabase';

const seed = [
  {id:1,name:'Bermuda Solo Showdown',mode:'Solo',fee:'₹10',prize:'₹200',date:'Schedule to be confirmed',slots:'0 / 48',status:'Registration open'},
  {id:2,name:'Bermuda Squad Clash',mode:'Squad',fee:'₹50',prize:'₹540',date:'Schedule to be confirmed',slots:'0 / 12 teams',status:'Registration open'},
  {id:3,name:'Clash Squad Arena',mode:'Clash Squad',fee:'₹50',prize:'₹190',date:'Schedule to be confirmed',slots:'0 / 10 teams',status:'Coming soon'}
];

export default function App(){
 const [role,setRole]=useState('player'), [page,setPage]=useState('home'), [events,setEvents]=useState(seed), [joined,setJoined]=useState([]), [query,setQuery]=useState(''), [notice,setNotice]=useState(''), [showForm,setShowForm]=useState(false), [selected,setSelected]=useState(seed[0]), [form,setForm]=useState({name:'',mobile:'',upi:'',uid:'',ign:'',team:'',transaction:''}), [menu,setMenu]=useState(false), [payments,setPayments]=useState([]);
 const nav=role==='admin'?[['dashboard','Overview',LayoutDashboard],['tournaments','Tournaments',Trophy],['players','Players',Users],['payments','Payments',Wallet],['matches','Matches & results',Gamepad2],['announcements','Announcements',Bell],['settings','Settings',Settings]]:[['home','Home',LayoutDashboard],['tournaments','Tournaments',Trophy],['my-matches','My matches',Gamepad2],['payments','Payments',Wallet],['profile','Profile',Users],['leaderboard','Leaderboard',Trophy]];
 const filtered=useMemo(()=>events.filter(e=>e.name.toLowerCase().includes(query.toLowerCase())),[events,query]);
 const setField=(k,v)=>setForm(f=>({...f,[k]:v}));
 const register=async()=>{
   if(!form.name.trim() || !/^[0-9]{10}$/.test(form.mobile)){setNotice('Please enter player name and a valid 10-digit mobile number.');return;}
   const record={...form,tournament_id:selected.id,tournament:selected.name,fee:selected.fee,status:'Pending'};
   if(backendReady){
     const {error}=await supabase.from('registrations').insert([{player_name:form.name,mobile:form.mobile,upi_id:form.upi||null,free_fire_uid:form.uid||null,ign:form.ign||null,team_name:form.team||null,tournament_name:selected.name,entry_fee:selected.fee,status:'Pending'}]);
     if(error){setNotice('Registration could not be saved: '+error.message);return;}
   } else { setJoined(a=>[...a,record]); }
   setNotice(backendReady?'Registration submitted. Check your account for updates.':'Demo registration saved on this device only. Connect Supabase to make it live for everyone.');
   setShowForm(false); setForm({name:'',mobile:'',upi:'',uid:'',ign:'',team:'',transaction:''});
 };
 const add=()=>{setEvents(a=>[...a,{id:Date.now(),name:'New tournament draft',mode:'Solo',fee:'₹10',prize:'TBD',date:'Schedule to be confirmed',slots:'0 / 48',status:'Coming soon'}]);setNotice('Tournament draft added in this preview.');};
 const approve=(i)=>{setPayments(a=>a.map((p,n)=>n===i?{...p,status:'Approved'}:p));setNotice('Payment approved in this preview.');};
 return <div className="shell">
  <aside className={`sidebar ${menu?'show':''}`}>
   <div className="brand"><span className="mark"><Swords/></span><div><b>BATTLE <i>GRENA</i></b><small>TOURNAMENT ARENA</small></div><button className="close" onClick={()=>setMenu(false)}><X/></button></div>
   <div className="switch"><button className={role==='player'?'active':''} onClick={()=>{setRole('player');setPage('home');setMenu(false)}}>Player</button><button className={role==='admin'?'active':''} onClick={()=>{setRole('admin');setPage('dashboard');setMenu(false)}}>Admin preview</button></div>
   <small className="caption">NAVIGATION</small>
   {nav.map(([id,label,Icon])=><button className={'nav '+(page===id?'chosen':'')} key={id} onClick={()=>{setPage(id);setMenu(false)}}><Icon size={17}/>{label}<ChevronRight size={14}/></button>)}
   <div className="sidefoot">● Community arena <span>v1.0</span></div>
  </aside>
  <main className="main">
   <header><button className="menubtn" onClick={()=>setMenu(true)}><Menu/></button><div><small>WELCOME TO THE ARENA</small><h2>{role==='admin'?'Admin Control Center':'BATTLE GRENA Arena'}</h2></div><span className="live"><span/> LIVE PLATFORM</span></header>
   <div className="content">
    {!backendReady&&<div className="warning"><ShieldCheck size={18}/> Preview mode: connect Supabase to store registrations and payments online across devices.</div>}
    {notice&&<div className="notice"><CheckCircle2 size={18}/>{notice}<button onClick={()=>setNotice('')}>×</button></div>}
    {page==='home'&&<><section className="hero"><div className="hero-copy"><span className="eyebrow">FREE FIRE • ESPORTS • COMMUNITY</span><h1>ENTER THE<br/><em>BATTLE.</em></h1><p>Compete with the best. Prove your skills. Claim your victory.</p><button className="primary" onClick={()=>setPage('tournaments')}>Explore tournaments <ArrowUpRight size={17}/></button></div><div className="hero-art"><div className="crosshair">✣</div><Swords size={100}/><b>BG</b><small>FIGHT FOR GLORY</small></div></section><div className="stats"><Stat icon={Trophy} label="Tournaments" value={events.length}/><Stat icon={Users} label="Your registrations" value={joined.length}/><Stat icon={Wallet} label="Entry starts at" value="₹10"/><Stat icon={ShieldCheck} label="Arena status" value="Online"/></div><SectionTitle title="FEATURED TOURNAMENTS" sub="Choose your battleground" action="View all" click={()=>setPage('tournaments')}/><div className="events">{events.slice(0,3).map(e=><Event key={e.id} e={e} onRegister={()=>{setSelected(e);setShowForm(true)}} />)}</div></>}
    {page==='tournaments'&&<><SectionTitle title="TOURNAMENTS" sub="Find your next match"/><div className="search"><Search size={18}/><input placeholder="Search tournaments..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="events">{filtered.map(e=><Event key={e.id} e={e} onRegister={()=>{setSelected(e);setShowForm(true)}}/>)}{!filtered.length&&<Empty text="No tournaments found."/></div></>}
    {page==='dashboard'&&role==='admin'&&<><SectionTitle title="OVERVIEW" sub="Your tournament operations at a glance"/><div className="stats"><Stat icon={Trophy} label="Total tournaments" value={events.length}/><Stat icon={Users} label="Players (preview)" value={joined.length}/><Stat icon={Wallet} label="Payment reviews" value={payments.length}/><Stat icon={Clock3} label="Pending" value={payments.filter(p=>p.status==='Pending').length}/></div><div className="panel"><h3>Quick actions</h3><button className="primary" onClick={add}><Plus size={16}/> Create tournament</button></div></>}
    {page==='tournaments'&&role==='admin'&&<button className="primary" onClick={add}><Plus size={16}/> Add tournament</button>}
    {page==='players'&&role==='admin'&&<Panel title="Player management" text="Player records will appear here after the Supabase database and authentication are configured."/>}
    {page==='payments'&&<><SectionTitle title="PAYMENTS" sub={role==='admin'?'Review player payment submissions':'Your payment records'}/><Panel title="Manual UPI payments" text="Use the tournament instructions to pay the displayed entry fee. Submit your transaction ID and payment screenshot to the admin for approval. Do not share your UPI PIN or OTP."/></>}
    {page==='my-matches'&&<Panel title="My matches" text="Approved tournament room details and match schedules will appear here. Room ID and password must only be shared with approved players."/ >}
    {page==='matches'&&role==='admin'&&<Panel title="Matches & results" text="Create match schedules, add map details and room credentials, then publish results and leaderboard after connecting the database."/ >}
    {page==='announcements'&&<Panel title="Announcements" text="Tournament notices and match reminders will appear here when published by the admin."/ >}
    {page==='settings'&&role==='admin'&&<><SectionTitle title="SETTINGS" sub="Configure your tournament arena"/><Panel title="Platform configuration" text="Set your UPI ID, payment QR image, WhatsApp support number and Supabase credentials in the project configuration. Never place a Supabase service-role key in frontend code."/></>}
    {page==='profile'&&<Panel title="Player profile" text="Your player profile and registration details will appear here after account sign-in is connected."/ >}
    {page==='leaderboard'&&<Panel title="Leaderboard" text="Published tournament rankings, kills and points will appear here after results are entered by the admin."/ >}
   </div>
  </main>
  {showForm&&<div className="modalback" onClick={()=>setShowForm(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modalx" onClick={()=>setShowForm(false)}>×</button><span className="eyebrow">TOURNAMENT REGISTRATION</span><h2>{selected.name}</h2><p className="muted">Entry fee: <b className="red">{selected.fee}</b></p><label>Player Name<input value={form.name} onChange={e=>setField('name',e.target.value)} placeholder="Enter your name"/></label><label>Mobile Number<input inputMode="numeric" maxLength="10" value={form.mobile} onChange={e=>setField('mobile',e.target.value)} placeholder="10-digit mobile number"/></label><label>Payment UPI ID (optional)<input value={form.upi} onChange={e=>setField('upi',e.target.value)} placeholder="yourname@upi"/></label><small className="muted">UPI ID देना जरूरी नहीं है; नहीं है तो खाली छोड़ सकते हैं.</small><label>Free Fire UID<input value={form.uid} onChange={e=>setField('uid',e.target.value)} placeholder="Your game UID"/></label><label>In-game name (IGN)<input value={form.ign} onChange={e=>setField('ign',e.target.value)} placeholder="Your game name"/></label>{selected.mode!=='Solo'&&<label>Team name<input value={form.team} onChange={e=>setField('team',e.target.value)} placeholder="Team name"/></label>}<button className="primary full" onClick={register}>Submit registration <ArrowUpRight size={16}/></button></div></div>}
 </div>;
}
function Stat({icon:Icon,label,value}){return <div className="stat"><Icon/><div><b>{value}</b><small>{label}</small></div></div>}
function Event({e,onRegister}){return <article className="event"><div className="eventtop"><small><Swords size={13}/> FREE FIRE</small><span className={e.status==='Registration open'?'open':'pending'}>{e.status}</span></div><h3>{e.name}</h3><p><Gamepad2 size={14}/> {e.mode} <CalendarDays size={14}/> {e.date}</p><div className="prizes"><div><small>ENTRY FEE</small><b>{e.fee}</b></div><div><small>PRIZE POOL</small><b className="red">{e.prize}</b></div><div><small>SLOTS</small><b>{e.slots}</b></div></div><button disabled={e.status!=='Registration open'} onClick={onRegister}>{e.status==='Registration open'?'Register now':'Not open'} ↗</button></article>}
function SectionTitle({title,sub,action,click}){return <div className="sectiontitle"><div><h2>{title}</h2><p>{sub}</p></div>{action&&<button onClick={click}>{action} <ArrowUpRight size={15}/></button>}</div>}
function Panel({title,text}){return <div className="panel"><ShieldCheck/><h3>{title}</h3><p>{text}</p></div>}
function Empty({text}){return <div className="panel">{text}</div>}
