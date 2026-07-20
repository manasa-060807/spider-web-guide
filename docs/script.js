/* ============================================================
   SPIDER WEB VERSE — app logic (vanilla JS, no framework)
   Mirrors the original single-page mock spec exactly:
   loggedIn gate, showPage router, runtime-built content.
   ============================================================ */

let loggedIn = false;

/* ---------------- DATA ---------------- */
const STRANDS = {
  technology:{ name:"Technology", color:"var(--c-tech)", hex:"#00e5ff", mentor:"ARIA", tagline:"Build & break things",
    clubs:[
      {n:"Robotics Club", d:"Autonomous bots, national events."},
      {n:"Coding Society", d:"Weekly DSA sessions + hackathons."},
      {n:"Cybersecurity Cell", d:"CTFs and security workshops."}],
    faculty:[
      {n:"Dr. N. Kannan", r:"HOD, CS"},
      {n:"Prof. S. Iyer", r:"AI & ML Coordinator"}],
    events:[
      {n:"Hack-the-Web 2026", d:"Aug 14 · 24hr hackathon"},
      {n:"Intro to Git Workshop", d:"Jul 25"}]},
  leadership:{ name:"Leadership", color:"var(--c-lead)", hex:"#ffd166", mentor:"ORION", tagline:"Lead the room",
    clubs:[
      {n:"Student Council", d:"Campus governance & events."},
      {n:"Toastmasters Chapter", d:"Public speaking practice."},
      {n:"MUN Society", d:"Diplomacy & debate."}],
    faculty:[
      {n:"Dr. P. Menon", r:"Dean of Student Affairs"},
      {n:"Prof. R. Das", r:"Council Advisor"}],
    events:[
      {n:"Freshers Council Elections", d:"Aug 2"},
      {n:"Leadership Bootcamp", d:"Jul 29"}]},
  research:{ name:"Research", color:"var(--c-res)", hex:"#00ffa3", mentor:"NOVA", tagline:"Ask the next question",
    clubs:[
      {n:"Research Cell", d:"Undergrad paper mentorship."},
      {n:"Astronomy Club", d:"Stargazing & astrophysics."},
      {n:"Innovation Lab", d:"Prototype funding & guidance."}],
    faculty:[
      {n:"Dr. A. Verma", r:"Research Coordinator"},
      {n:"Prof. K. Nair", r:"Innovation Lab Lead"}],
    events:[
      {n:"Paper Writing Workshop", d:"Jul 30"},
      {n:"Research Symposium", d:"Sep 10"}]},
  creativity:{ name:"Creativity", color:"var(--c-crea)", hex:"#ff2ec4", mentor:"MUSE", tagline:"Make something new",
    clubs:[
      {n:"Fine Arts Society", d:"Painting, design, exhibitions."},
      {n:"Drama Club", d:"Theatre & street plays."},
      {n:"Music Collective", d:"Bands & open mics."}],
    faculty:[
      {n:"Prof. L. Fernandes", r:"Arts Coordinator"},
      {n:"Dr. T. Roy", r:"Cultural Fest Advisor"}],
    events:[
      {n:"Open Mic Night", d:"Jul 26"},
      {n:"Canvas Fest", d:"Aug 20"}]},
  entrepreneurship:{ name:"Entrepreneurship", color:"var(--c-ent)", hex:"#ff6b35", mentor:"FORGE", tagline:"Build ventures",
    clubs:[
      {n:"E-Cell", d:"Startup mentorship & funding."},
      {n:"Product Club", d:"Build & ship MVPs."},
      {n:"Finance Society", d:"Markets & investing basics."}],
    faculty:[
      {n:"Dr. V. Reddy", r:"E-Cell Faculty Head"},
      {n:"Prof. M. Shetty", r:"Incubation Centre"}],
    events:[
      {n:"Pitch Night", d:"Aug 5"},
      {n:"Startup 101 Talk", d:"Jul 24"}]},
  sports:{ name:"Sports", color:"var(--c-sport)", hex:"#ff3355", mentor:"BLITZ", tagline:"Compete & train",
    clubs:[
      {n:"Football Club", d:"Inter-college league."},
      {n:"Athletics Club", d:"Track & field."},
      {n:"Chess Club", d:"Weekly rated tournaments."}],
    faculty:[
      {n:"Coach D. Singh", r:"Director of Sports"},
      {n:"Coach A. Thomas", r:"Athletics Head"}],
    events:[
      {n:"Freshers Sports Meet", d:"Aug 8"},
      {n:"Chess Rapid Tournament", d:"Jul 27"}]}
};

const MENTOR_REPLIES = [
  "Good question — check the clubs list above, most of them accept walk-ins during orientation week.",
  "You can register for that from the event card — I'll remind you a day before.",
  "That coordinator holds office hours most weekday afternoons — I can share their email if you follow this thread.",
  "Here's a tip: attending one taster session before joining a club helps you pick the right fit."
];

const FAQS = [
  ["Joining a club", "Open the thread, scroll to the clubs section, and click Join."],
  ["Can I follow multiple threads?", "Yes — all six threads are open to follow at once."],
  ["Fee issues", "Head to the Fees page, or visit the Accounts Office in Block A."],
  ["Is the mentor chat real?", "It's simulated in this demo. The full build connects to the Gemini API with campus data grounding."],
  ["Updating my department", "You can update it from the Profile page, before the add/drop deadline."],
  ["Registration documents", "10th/12th mark sheets, transfer certificate, migration certificate, ID proof, and passport photos."],
  ["Forgot password", "Use the Forgot Password link (in this demo, use the Register tab instead) — a reset link is sent to your college email."],
  ["Hostel allotment vs fee payment", "Pay the hostel fee under the Hosteller tab first; allotment is confirmed separately by the Hostel Office."],
  ["Complaints or grievances", "Speak to your faculty advisor first, then escalate to the Student Grievance Cell in Block A."],
  ["Finding my faculty advisor", "Listed on your Profile page after registration, and also under the Departments page."],
  ["Fee deadline", "Announced on the Fees page banner and sent to your college email."],
  ["Day scholar switching to hosteller", "Switch to the Hosteller tab anytime, pay the fee, and the Hostel Office will confirm."],
  ["Can't log in", "Contact the IT Helpdesk at Block A Room 5, or email itsupport@college.edu."],
  ["Student ID card", "Collected at the Admissions Office after registration and your first fee payment."]
];

const DEPARTMENTS = [
  {code:"CSE", name:"Computer Science & Engineering", loc:"Block B, 2nd Floor", faculty:[
    {n:"Dr. N. Kannan",r:"HOD",q:"Ph.D CS (IIT Madras), 18 yrs, distributed systems",m:"n.kannan@college.edu",p:"+91 98765 10001"},
    {n:"Prof. S. Iyer",r:"AI & ML Coordinator",q:"M.Tech AI, 10 yrs teaching ML/neural nets",m:"s.iyer@college.edu",p:"+91 98765 10002"},
    {n:"Dr. V. Kumar",r:"Asst. Prof",q:"Ph.D Data Structures & Algorithms, 12 papers on graph theory",m:"v.kumar@college.edu",p:"+91 98765 10003"},
    {n:"Prof. A. Sharma",r:"Asst. Prof",q:"M.E Software Engineering, web tech & databases",m:"a.sharma@college.edu",p:"+91 98765 10004"},
    {n:"Dr. R. Nair",r:"Assoc. Prof",q:"Ph.D Computer Networks, 8 yrs industry",m:"r.nair@college.edu",p:"+91 98765 10005"},
    {n:"Prof. T. Das",r:"Asst. Prof",q:"M.Tech Cybersecurity, runs security research group",m:"t.das@college.edu",p:"+91 98765 10006"},
    {n:"Dr. P. Menon",r:"Asst. Prof",q:"Ph.D Operating Systems, CS theory & compiler design",m:"p.menon@college.edu",p:"+91 98765 10007"}]},
  {code:"ECE", name:"Electronics & Communication Engineering", loc:"Block B, 3rd Floor", faculty:[
    {n:"Dr. F. Khan",r:"HOD",q:"Ph.D VLSI Design (IISc), 20 yrs",m:"f.khan@college.edu",p:"+91 98765 10011"},
    {n:"Prof. M. Iqbal",r:"Faculty",q:"M.Tech Communication Systems, signal processing",m:"m.iqbal@college.edu",p:"+91 98765 10012"},
    {n:"Dr. S. Bala",r:"Assoc. Prof",q:"Ph.D Embedded Systems, leads IoT lab",m:"s.bala@college.edu",p:"+91 98765 10013"},
    {n:"Prof. K. Raju",r:"Faculty",q:"M.E Microelectronics, analog/digital circuits",m:"k.raju@college.edu",p:"+91 98765 10014"},
    {n:"Dr. L. Prasad",r:"Faculty",q:"Ph.D Wireless Communication, 5G research",m:"l.prasad@college.edu",p:"+91 98765 10015"},
    {n:"Prof. N. Varma",r:"Faculty",q:"M.Tech Control Systems, robotics lab",m:"n.varma@college.edu",p:"+91 98765 10016"},
    {n:"Dr. H. Joseph",r:"Faculty",q:"Ph.D Digital Signal Processing, 9 yrs",m:"h.joseph@college.edu",p:"+91 98765 10017"}]},
  {code:"EEE", name:"Electrical & Electronics Engineering", loc:"Block B, 3rd Floor", faculty:[
    {n:"Dr. G. Bose",r:"HOD",q:"Ph.D Power Systems, 17 yrs, ex-state electricity board consultant",m:"g.bose@college.edu",p:"+91 98765 10021"},
    {n:"Prof. D. Chatterjee",r:"Faculty",q:"M.Tech Power Electronics, machines & drives",m:"d.chatterjee@college.edu",p:"+91 98765 10022"},
    {n:"Dr. I. Roy",r:"Assoc. Prof",q:"Ph.D Renewable Energy Systems, solar research",m:"i.roy@college.edu",p:"+91 98765 10023"},
    {n:"Prof. A. Ghosh",r:"Faculty",q:"M.E Control Systems, automation",m:"a.ghosh@college.edu",p:"+91 98765 10024"},
    {n:"Dr. B. Sen",r:"Faculty",q:"Ph.D Electrical Machines, 11 yrs",m:"b.sen@college.edu",p:"+91 98765 10025"},
    {n:"Prof. C. Mitra",r:"Faculty",q:"M.Tech Power Systems, high-voltage lab",m:"c.mitra@college.edu",p:"+91 98765 10026"},
    {n:"Dr. R. Dutta",r:"Faculty",q:"Ph.D Smart Grids, energy storage research",m:"r.dutta@college.edu",p:"+91 98765 10027"}]},
  {code:"ICE", name:"Instrumentation & Control Engineering", loc:"Block B, 1st Floor", faculty:[
    {n:"Dr. J. Nathan",r:"HOD",q:"Ph.D Process Control, 15 yrs industrial automation",m:"j.nathan@college.edu",p:"+91 98765 10031"},
    {n:"Prof. S. Pandey",r:"Faculty",q:"M.Tech Instrumentation, sensors & transducers",m:"s.pandey@college.edu",p:"+91 98765 10032"},
    {n:"Dr. K. Iyer",r:"Assoc. Prof",q:"Ph.D Control Systems, robotics automation",m:"k.iyer@college.edu",p:"+91 98765 10033"},
    {n:"Prof. V. Rathi",r:"Faculty",q:"M.E Process Instrumentation, PLC lab",m:"v.rathi@college.edu",p:"+91 98765 10034"},
    {n:"Dr. N. George",r:"Faculty",q:"Ph.D Biomedical Instrumentation, 8 yrs",m:"n.george@college.edu",p:"+91 98765 10035"},
    {n:"Prof. R. Kapoor",r:"Faculty",q:"M.Tech Control Engineering, industrial automation",m:"r.kapoor@college.edu",p:"+91 98765 10036"},
    {n:"Dr. A. Thomas",r:"Faculty",q:"Ph.D Signal Processing, measurement systems",m:"a.thomas@college.edu",p:"+91 98765 10037"}]},
  {code:"CIVIL", name:"Civil Engineering", loc:"Block D, 1st Floor", faculty:[
    {n:"Dr. R. Bhatt",r:"HOD",q:"Ph.D Structural Engineering, 19 yrs, infra consultant",m:"r.bhatt@college.edu",p:"+91 98765 10041"},
    {n:"Prof. M. Trivedi",r:"Faculty",q:"M.Tech Geotechnical Engineering, soil mechanics",m:"m.trivedi@college.edu",p:"+91 98765 10042"},
    {n:"Dr. S. Rawal",r:"Assoc. Prof",q:"Ph.D Transportation Engineering, sustainable roadways",m:"s.rawal@college.edu",p:"+91 98765 10043"},
    {n:"Prof. K. Desai",r:"Faculty",q:"M.E Structural Design, concrete testing lab",m:"k.desai@college.edu",p:"+91 98765 10044"},
    {n:"Dr. P. Solanki",r:"Faculty",q:"Ph.D Environmental Engineering, 9 yrs",m:"p.solanki@college.edu",p:"+91 98765 10045"},
    {n:"Prof. J. Modi",r:"Faculty",q:"M.Tech Water Resources, hydraulics & irrigation",m:"j.modi@college.edu",p:"+91 98765 10046"},
    {n:"Dr. H. Parekh",r:"Faculty",q:"Ph.D Construction Management, project planning",m:"h.parekh@college.edu",p:"+91 98765 10047"}]},
  {code:"AIDS", name:"Artificial Intelligence & Data Science", loc:"Block B, 1st Floor", faculty:[
    {n:"Dr. M. Suresh",r:"HOD",q:"Ph.D Data Science, 12 yrs academia + analytics industry",m:"m.suresh@college.edu",p:"+91 98765 10051"},
    {n:"Prof. A. Krishnan",r:"Faculty",q:"M.Tech Big Data Analytics, data mining/visualization",m:"a.krishnan@college.edu",p:"+91 98765 10052"},
    {n:"Dr. S. Reddy",r:"Assoc. Prof",q:"Ph.D Statistical Learning, predictive modeling",m:"s.reddy@college.edu",p:"+91 98765 10053"},
    {n:"Prof. V. Nambiar",r:"Faculty",q:"M.E Data Engineering, data science lab",m:"v.nambiar@college.edu",p:"+91 98765 10054"},
    {n:"Dr. C. Pillai",r:"Faculty",q:"Ph.D Machine Learning, 7 yrs",m:"c.pillai@college.edu",p:"+91 98765 10055"},
    {n:"Prof. D. Acharya",r:"Faculty",q:"M.Tech Data Science, probability & stats for AI",m:"d.acharya@college.edu",p:"+91 98765 10056"},
    {n:"Dr. E. Bhatia",r:"Faculty",q:"Ph.D Databases, data warehousing & ETL",m:"e.bhatia@college.edu",p:"+91 98765 10057"}]},
  {code:"AIML", name:"Artificial Intelligence & Machine Learning", loc:"Block B, 1st Floor", faculty:[
    {n:"Dr. K. Ramesh",r:"HOD",q:"Ph.D Machine Learning (IIT Bombay), 14 yrs",m:"k.ramesh@college.edu",p:"+91 98765 10061"},
    {n:"Prof. R. Venkatesh",r:"Faculty",q:"M.Tech Deep Learning, neural networks & CV",m:"r.venkatesh@college.edu",p:"+91 98765 10062"},
    {n:"Dr. S. Chawla",r:"Assoc. Prof",q:"Ph.D NLP, conversational AI research",m:"s.chawla@college.edu",p:"+91 98765 10063"},
    {n:"Prof. T. Bansal",r:"Faculty",q:"M.E AI Systems, GPU/ML research lab",m:"t.bansal@college.edu",p:"+91 98765 10064"},
    {n:"Dr. U. Malhotra",r:"Faculty",q:"Ph.D Reinforcement Learning, 6 yrs",m:"u.malhotra@college.edu",p:"+91 98765 10065"},
    {n:"Prof. Y. Kapoor",r:"Faculty",q:"M.Tech Computer Vision, image processing & robotics AI",m:"y.kapoor@college.edu",p:"+91 98765 10066"},
    {n:"Dr. Z. Agarwal",r:"Faculty",q:"Ph.D AI Ethics, explainable/responsible AI",m:"z.agarwal@college.edu",p:"+91 98765 10067"}]},
  {code:"CSBS", name:"Computer Science & Business Systems", loc:"Block B, 2nd Floor", faculty:[
    {n:"Dr. P. Anand",r:"HOD",q:"Ph.D Information Systems, 13 yrs CS+business analytics",m:"p.anand@college.edu",p:"+91 98765 10071"},
    {n:"Prof. Q. Bhalla",r:"Faculty",q:"MBA + M.Tech, business analytics & enterprise systems",m:"q.bhalla@college.edu",p:"+91 98765 10072"},
    {n:"Dr. S. Chandran",r:"Assoc. Prof",q:"Ph.D FinTech, fintech applications research",m:"s.chandran@college.edu",p:"+91 98765 10073"},
    {n:"Prof. U. Deshpande",r:"Faculty",q:"M.Tech Software Systems, ERP systems lab",m:"u.deshpande@college.edu",p:"+91 98765 10074"},
    {n:"Dr. W. Bhatia",r:"Faculty",q:"Ph.D Operations Research, 8 yrs",m:"w.bhatia@college.edu",p:"+91 98765 10075"},
    {n:"Prof. X. Kulkarni",r:"Faculty",q:"M.Tech Data Analytics, supply chain & BI",m:"x.kulkarni@college.edu",p:"+91 98765 10076"},
    {n:"Dr. Y. Narayan",r:"Faculty",q:"Ph.D Management Information Systems, digital transformation",m:"y.narayan@college.edu",p:"+91 98765 10077"}]},
  {code:"IT", name:"Information Technology", loc:"Block B, 2nd Floor", faculty:[
    {n:"Dr. S. Rao",r:"HOD",q:"Ph.D Information Technology, 16 yrs, cloud infra industry stint",m:"s.rao@college.edu",p:"+91 98765 10081"},
    {n:"Prof. A. Bhatt",r:"Faculty",q:"M.Tech Cloud Computing, distributed & cloud systems",m:"a.bhatt@college.edu",p:"+91 98765 10082"},
    {n:"Dr. B. Nayar",r:"Assoc. Prof",q:"Ph.D Network Security, secure system design",m:"b.nayar@college.edu",p:"+91 98765 10083"},
    {n:"Prof. C. Saxena",r:"Faculty",q:"M.E Software Engineering, app development lab",m:"c.saxena@college.edu",p:"+91 98765 10084"},
    {n:"Dr. D. Bajaj",r:"Faculty",q:"Ph.D Web Technologies, 7 yrs",m:"d.bajaj@college.edu",p:"+91 98765 10085"},
    {n:"Prof. E. Malik",r:"Faculty",q:"M.Tech Database Systems, DBMS & system design",m:"e.malik@college.edu",p:"+91 98765 10086"},
    {n:"Dr. F. Chopra",r:"Faculty",q:"Ph.D DevOps & Systems, CI/CD & infra automation",m:"f.chopra@college.edu",p:"+91 98765 10087"}]}
];

const FEES = {
  day:[["Tuition Fee (Sem 1)","₹68,000"],["Transport Fee","₹12,000"],["Club & Activity Fee","₹1,500"],["Exam Fee","₹900"]],
  dayTotal:"₹82,400",
  hostel:[["Tuition Fee (Sem 1)","₹68,000"],["Hostel & Mess Fee","₹42,500"],["Hostel Caution Deposit (refundable)","₹5,000"],["Club & Activity Fee","₹1,500"],["Exam Fee","₹900"]],
  hostelTotal:"₹1,17,900"
};

/* ---------------- ROUTER ---------------- */
function showPage(id){
  if(!loggedIn && id!=='login'){ showPage('login'); showToast('Please log in first'); return; }
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  const target = document.getElementById('page-'+id);
  if(target) target.classList.add('active');
  document.querySelectorAll('.nav-btn[data-nav]').forEach(b=>{
    b.classList.toggle('active', b.dataset.nav===id);
  });
  window.scrollTo({top:0, behavior:'smooth'});
  if(id==='home') requestAnimationFrame(initHomeMotion);
}

function showToast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(()=>t.classList.remove('show'), 2400);
}

/* ---------------- AUTH ---------------- */
function switchTab(tab){
  document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active', b.dataset.tab===tab));
  document.getElementById('form-login').classList.toggle('hidden', tab!=='login');
  document.getElementById('form-register').classList.toggle('hidden', tab!=='register');
}

function mockLogin(e){
  e.preventDefault();
  loggedIn = true;
  document.getElementById('navbar').classList.add('show');
  showToast('Welcome to the web!');
  setTimeout(()=>{ buildWeb(); showPage('home'); }, 700);
}

function logout(){
  loggedIn = false;
  document.getElementById('navbar').classList.remove('show');
  showToast('Logged out');
  showPage('login');
}

/* ---------------- HOME / THE WEB ---------------- */
const NODE_ANGLES = {
  technology:-90, leadership:-30, research:30, creativity:90, entrepreneurship:150, sports:-150
};

function buildWeb(){
  const svgns = "http://www.w3.org/2000/svg";
  const svg = document.getElementById('web-svg');
  svg.innerHTML = '';
  const cx=300, cy=300, r=280;
  const rings=[90,150,210,270];

  // rings
  rings.forEach(rr=>{
    const c = document.createElementNS(svgns,'circle');
    c.setAttribute('cx',cx); c.setAttribute('cy',cy); c.setAttribute('r',rr);
    c.setAttribute('fill','none'); c.setAttribute('stroke','#4a3a8a');
    c.setAttribute('stroke-width','1'); c.setAttribute('stroke-dasharray','4 6');
    c.setAttribute('opacity','.55');
    svg.appendChild(c);
  });

  // radial threads + nodes
  Object.entries(NODE_ANGLES).forEach(([key,deg])=>{
    const rad = deg*Math.PI/180;
    const nx = cx + r*Math.cos(rad);
    const ny = cy + r*Math.sin(rad);
    const s = STRANDS[key];

    const line = document.createElementNS(svgns,'line');
    line.setAttribute('x1',cx); line.setAttribute('y1',cy);
    line.setAttribute('x2',nx); line.setAttribute('y2',ny);
    line.setAttribute('stroke',s.hex); line.setAttribute('stroke-width','1.4');
    line.setAttribute('opacity','.55');
    svg.appendChild(line);

    const g = document.createElementNS(svgns,'g');
    g.setAttribute('class','node-glow');
    g.style.color = s.hex;
    g.addEventListener('click', (event)=>crawlToThread(event, key));
    g.addEventListener('mouseenter', ()=>showToast(s.tagline));

    const circ = document.createElementNS(svgns,'circle');
    circ.setAttribute('cx',nx); circ.setAttribute('cy',ny); circ.setAttribute('r',30);
    circ.setAttribute('fill',s.hex);
    g.appendChild(circ);

    const label = document.createElementNS(svgns,'text');
    label.setAttribute('x',nx); label.setAttribute('y',ny+46);
    label.setAttribute('text-anchor','middle');
    label.setAttribute('class','web-node-label');
    label.textContent = s.name;
    g.appendChild(label);

    svg.appendChild(g);
  });

  // core
  const core = document.createElementNS(svgns,'g');
  core.setAttribute('class','web-core');
  core.addEventListener('click', ()=>showPage('profile'));
  const coreGlow = document.createElementNS(svgns,'circle');
  coreGlow.setAttribute('cx',cx); coreGlow.setAttribute('cy',cy); coreGlow.setAttribute('r',56);
  coreGlow.setAttribute('fill','url(#coreGrad)');
  core.appendChild(coreGlow);
  const coreLabel = document.createElementNS(svgns,'text');
  coreLabel.setAttribute('x',cx); coreLabel.setAttribute('y',cy+5);
  coreLabel.setAttribute('text-anchor','middle');
  coreLabel.setAttribute('class','web-core-label');
  coreLabel.textContent = 'YOU';
  core.appendChild(coreLabel);
  svg.appendChild(core);
}

/* ---------------- STRAND PAGE ---------------- */
function openStrand(key){
  const s = STRANDS[key];
  document.documentElement.style.setProperty('--nc', s.hex);
  document.getElementById('strand-title').textContent = s.name;
  document.getElementById('strand-tagline').textContent = s.tagline;
  document.getElementById('strand-badge').textContent = s.name[0];
  document.getElementById('mentor-name').textContent = s.mentor;

  const log = document.getElementById('mentor-log');
  log.innerHTML = `<div class="msg bot">Hi, I'm ${s.mentor}. Ask me anything about the ${s.name} thread.</div>`;

  const events = document.getElementById('strand-events');
  events.innerHTML = s.events.map(ev=>`
    <div class="event-item"><span>${ev.n}</span><span class="event-date">${ev.d}</span></div>`).join('');

  const clubs = document.getElementById('strand-clubs');
  clubs.innerHTML = s.clubs.map(c=>`
    <div class="mini-card glass"><h4>${c.n}</h4><p>${c.d}</p></div>`).join('');

  const fac = document.getElementById('strand-faculty');
  fac.innerHTML = s.faculty.map(f=>`
    <div class="mini-card glass"><h4>${f.n}</h4><p>${f.r}</p></div>`).join('');

  document.getElementById('join-btn').onclick = ()=>showToast(`Joined the ${s.name} thread!`);
  showPage('strand');
}

function scrollToWeb(){
  document.getElementById('the-web').scrollIntoView({behavior:'smooth', block:'start'});
}

function generatePoster(){
  showToast('Poster studio is ready — connect Nano Banana to generate your personalized verse.');
}

function buildVerseShowcase(){
  const universeGrid = document.getElementById('universe-grid');
  const mentorShowcase = document.getElementById('mentor-showcase');
  if(!universeGrid || !mentorShowcase) return;
  universeGrid.innerHTML = Object.entries(STRANDS).map(([key,s], index)=>`
    <button class="universe-card" style="--universe:${s.hex}" data-symbol="0${index + 1}" onclick="openUniverse('${key}')">
      <span class="mentor-chip">AI MENTOR · ${s.mentor}</span><h3>${s.name}</h3><p>${s.tagline}. Explore the people, projects and first moves waiting in this world.</p>
    </button>`).join('');
  mentorShowcase.innerHTML = Object.values(STRANDS).map(s=>`
    <article class="mentor-card" style="--mentor-color:${s.hex}"><div class="mentor-avatar">${s.mentor.slice(0,1)}</div><h3>${s.mentor}</h3><small>${s.name.toUpperCase()} UNIVERSE</small><p>${s.tagline}. Your guide for the next right move.</p></article>`).join('');
}

function openUniverse(key){
  document.getElementById('the-web').scrollIntoView({behavior:'smooth', block:'center'});
  setTimeout(()=>openStrand(key), 450);
}

function crawlToThread(event, key){
  const spider = document.getElementById('spider-cursor');
  if(!spider || window.matchMedia('(max-width: 540px)').matches){ openStrand(key); return; }
  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2, y = rect.top + rect.height / 2;
  spider.classList.add('is-moving');
  spider.style.transition = 'transform .48s cubic-bezier(.16,.8,.2,1)';
  spider.style.transform = `translate(${x - 26}px, ${y - 26}px) rotate(0deg)`;
  setTimeout(()=>{ spider.style.transition=''; spider.classList.remove('is-moving'); openStrand(key); }, 500);
}

function sendMentorMsg(e){
  e.preventDefault();
  const input = document.getElementById('mentor-input-field');
  const text = input.value.trim();
  if(!text) return;
  const log = document.getElementById('mentor-log');
  log.insertAdjacentHTML('beforeend', `<div class="msg me">${escapeHtml(text)}</div>`);
  input.value='';
  log.scrollTop = log.scrollHeight;
  setTimeout(()=>{
    const reply = MENTOR_REPLIES[Math.floor(Math.random()*MENTOR_REPLIES.length)];
    log.insertAdjacentHTML('beforeend', `<div class="msg bot">${reply}</div>`);
    log.scrollTop = log.scrollHeight;
  }, 500);
}

function escapeHtml(str){
  const d = document.createElement('div'); d.textContent = str; return d.innerHTML;
}

/* ---------------- FAQ ---------------- */
function buildFaq(){
  const wrap = document.getElementById('faq-list');
  wrap.innerHTML = FAQS.map((f,i)=>`
    <div class="faq-item" id="faq-${i}">
      <div class="faq-q" onclick="toggleFaq(${i})"><span>${f[0]}</span><span class="plus">+</span></div>
      <div class="faq-a">${f[1]}</div>
    </div>`).join('');
}
function toggleFaq(i){
  const item = document.getElementById('faq-'+i);
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(el=>{
    el.classList.remove('open');
    el.querySelector('.faq-a').style.maxHeight = null;
  });
  if(!wasOpen){
    item.classList.add('open');
    const a = item.querySelector('.faq-a');
    a.style.maxHeight = a.scrollHeight+'px';
  }
}

/* ---------------- FEES ---------------- */
function buildFees(){ switchFeeTab('day'); }
function switchFeeTab(tab){
  document.querySelectorAll('.fee-tab-btn').forEach(b=>b.classList.toggle('active', b.dataset.fee===tab));
  const rows = tab==='day'?FEES.day:FEES.hostel;
  const total = tab==='day'?FEES.dayTotal:FEES.hostelTotal;
  document.getElementById('fee-rows').innerHTML =
    rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') +
    `<tr class="total"><td>Total</td><td>${total}</td></tr>`;
}
function payNow(){
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-content');
  overlay.classList.add('show');
  box.innerHTML = `<div class="spinner"></div><p>Simulating gateway…</p>`;
  setTimeout(()=>{
    box.innerHTML = `<div class="eyebrow">Success</div><h3 style="margin-top:8px;">Payment received ✓</h3><p style="color:var(--muted);margin-top:8px;font-size:.85rem;">This is a simulated transaction for demo purposes.</p>`;
    setTimeout(()=>overlay.classList.remove('show'), 1600);
  }, 1400);
}

/* ---------------- DEPARTMENTS ---------------- */
function buildDept(){
  const grid = document.getElementById('dept-grid');
  grid.innerHTML = DEPARTMENTS.map((d,i)=>`
    <div class="dept-card glass" onclick="openDeptDetail(${i})">
      <h4>${d.code}</h4>
      <p>${d.name}</p>
      <p style="margin-top:6px;">${d.loc}</p>
    </div>`).join('');
}
function openDeptDetail(i){
  const d = DEPARTMENTS[i];
  document.getElementById('dept-detail-title').textContent = d.name;
  document.getElementById('dept-detail-loc').textContent = d.loc;
  document.getElementById('dept-faculty-grid').innerHTML = d.faculty.map(f=>`
    <div class="mini-card glass">
      <h4>${f.n}</h4><p>${f.r} — ${f.q}</p>
      <span class="fac-mail">${f.m} · ${f.p}</span>
    </div>`).join('');
  document.getElementById('dept-grid-wrap').style.display='none';
  document.getElementById('dept-detail-wrap').style.display='block';
}
function backToDeptGrid(){
  document.getElementById('dept-grid-wrap').style.display='block';
  document.getElementById('dept-detail-wrap').style.display='none';
}

/* ---------------- GLOWING SPIDER CURSOR (signature element) ---------------- */
function initSpider(){
  const spider = document.getElementById('spider-cursor');
  if(!spider) return;
  let lastX=window.innerWidth/2, lastY=window.innerHeight/2, angle=0, movingTimer;
  document.addEventListener('mousemove', event=>{
    const dx=event.clientX-lastX, dy=event.clientY-lastY;
    if(dx || dy) angle=Math.atan2(dy,dx)*180/Math.PI+90;
    spider.style.transform=`translate(${event.clientX-26}px, ${event.clientY-26}px) rotate(${angle}deg)`;
    spider.classList.add('is-moving'); clearTimeout(movingTimer);
    movingTimer=setTimeout(()=>spider.classList.remove('is-moving'),110);
    lastX=event.clientX; lastY=event.clientY;
  });
  document.addEventListener('mouseover', event=>{
    spider.classList.toggle('is-hover', Boolean(event.target.closest('button, a, .node-glow, .web-core')));
  });
}

function initHomeMotion(){
  document.querySelectorAll('.reveal').forEach(el=>{
    if(el.getBoundingClientRect().top < window.innerHeight*.92) el.classList.add('visible');
  });
}

/* ---------------- INIT ---------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  buildFaq();
  buildFees();
  buildDept();
  buildVerseShowcase();
  initSpider();
  window.addEventListener('scroll', initHomeMotion, {passive:true});
  showPage('login');
});
