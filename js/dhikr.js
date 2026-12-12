/* Sabr Academy Dhikr — no dependencies, no external data collection. */
(() => {
  'use strict';
  function init() {
  const root = document.querySelector('.dhikr-page');
  if (!root || root.dataset.dkReady === 'true') return;
  root.dataset.dkReady = 'true';
  const $ = (q, scope = root) => scope.querySelector(q);
  const $$ = (q, scope = root) => [...scope.querySelectorAll(q)];
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const button = (text, className = 'dk-btn') => { const node = el('button',className,text); node.type = 'button'; return node; };
  const arabic = (text, tag = 'p') => { const node = el(tag,'dk-arabic',text); node.lang = 'ar'; node.dir = 'rtl'; return node; };
  const source = (label,url) => { const a = el('a','dk-source',label); a.href=url; a.target='_blank'; a.rel='noopener noreferrer'; return a; };
  // English meanings below are independently worded explanatory renderings.
  const duas = {
    worry: { title:'Seeking refuge from worry and grief', ar:'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ', latin:"Allahumma inni a‘udhu bika minal-hammi wal-hazan, wal-‘ajzi wal-kasal, wal-jubni wal-bukhl, wa dala‘id-dayni wa ghalabatir-rijal.", meaning:'O Allah, protect me from anxiety, sorrow, helplessness, laziness, cowardice, stinginess, burdensome debt and being overcome by others.', context:'An invocation the Prophet ﷺ regularly used when seeking Allah’s protection from these burdens.', ref:'Sahih al-Bukhari 6369', url:'https://sunnah.com/bukhari:6369' },
    yunus: { title:'The dua of Prophet Yunus', ar:'لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ', latin:'La ilaha illa anta, subhanaka, inni kuntu minaz-zalimin.', meaning:'You alone are worthy of worship; glory belongs to You. I have indeed been among those who did wrong.', context:'Prophet Yunus عليه السلام called upon Allah in the darkness. The following verse describes his deliverance from distress.', ref:'Quran 21:87–88 (dua in 21:87)', url:'https://quran.com/21/87' },
    trust: { title:'Placing your trust in Allah', ar:'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ', latin:'Hasbunallahu wa ni‘mal-wakil.', meaning:'Allah is enough for us, and He is the finest guardian of our affairs.', context:'The believers said these words when confronted with a frightening warning.', ref:'Quran 3:173', url:'https://quran.com/3/173' },
    anger: { title:'Seeking protection from Shaytan', ar:'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ', latin:'A‘udhu billahi minash-shaytan.', meaning:'I turn to Allah for protection from Satan.', context:'The Prophet ﷺ advised seeking refuge in Allah when a man became angry.', ref:'Sahih al-Bukhari 3282', url:'https://sunnah.com/bukhari:3282' },
    thanks: { title:'Asking for help to be grateful', ar:'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ', latin:'Allahumma a‘inni ‘ala dhikrika wa shukrika wa husni ‘ibadatik.', meaning:'O Allah, enable me to remember You, thank You and serve You with excellence.', context:'The Prophet ﷺ taught Mu‘adh this supplication in connection with every prescribed prayer.', ref:'Sunan Abi Dawud 1522', url:'https://sunnah.com/abudawud:1522' },
    loss: { title:'Remembering our return to Allah', ar:'إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ', latin:'Inna lillahi wa inna ilayhi raji‘un.', meaning:'We belong to Allah, and our return is to Him.', context:'The Quran describes the patient as saying these words when calamity strikes.', ref:'Quran 2:156', url:'https://quran.com/2/156' },
    pardon: { title:'Sayyid al-Istighfar', ar:'اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ', latin:'Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana ‘abduka, wa ana ‘ala ‘ahdika wa wa‘dika mastata‘tu, a‘udhu bika min sharri ma sana‘tu, abu’u laka bini‘matika ‘alayya, wa abu’u laka bidhanbi faghfir li, fa innahu la yaghfirudh-dhunuba illa anta.', meaning:'O Allah, You are my Lord and only deity. You made me and I am Your servant. I uphold my pledge to You as far as I can. Protect me from the evil of my actions. I acknowledge Your blessings and my sin; pardon me, for none but You forgives sins.', context:'The Prophet ﷺ described this as the foremost supplication for forgiveness, with a special virtue for sincere recitation by day or night.', ref:'Sahih al-Bukhari 6306', url:'https://sunnah.com/bukhari:6306' },
    need: { title:'The dua of Prophet Musa', ar:'رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ', latin:'Rabbi inni lima anzalta ilayya min khayrin faqir.', meaning:'My Lord, I am in need of whatever good You grant me.', context:'Prophet Musa عليه السلام prayed for Allah’s provision after helping others in Madyan.', ref:'Quran 28:24', url:'https://quran.com/28/24' },
    guidance: { title:'Asking for steadfastness', ar:'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ', latin:'Rabbana la tuzigh qulubana ba‘da idh hadaytana wa hab lana min ladunka rahmah, innaka antal-wahhab.', meaning:'Our Lord, keep our hearts from straying after guiding us. Grant us mercy from Yourself, for You are the generous Bestower.', context:'A Quranic prayer for hearts to remain firm upon guidance.', ref:'Quran 3:8', url:'https://quran.com/3/8' }
  };
  const common = {
    subhan: { title:'SubhanAllah', ar:'سُبْحَانَ اللَّهِ', latin:'SubhanAllah', meaning:'Glory be to Allah.' },
    hamd: { title:'Alhamdulillah', ar:'الْحَمْدُ لِلَّهِ', latin:'Alhamdulillah', meaning:'All praise belongs to Allah.' },
    akbar: { title:'Allahu Akbar', ar:'اللَّهُ أَكْبَرُ', latin:'Allahu Akbar', meaning:'Allah is the Greatest.' },
    tahlil: { title:'La ilaha illallah', ar:'لَا إِلَٰهَ إِلَّا اللَّهُ', latin:'La ilaha illallah', meaning:'None is worthy of worship except Allah.' },
    istighfar: { title:'Astaghfirullah', ar:'أَسْتَغْفِرُ اللَّهَ', latin:'Astaghfirullah', meaning:'I seek Allah’s forgiveness.' },
    hawqala: { title:'La hawla wa la quwwata illa billah', ar:'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', latin:'La hawla wa la quwwata illa billah', meaning:'There is no power or strength except through Allah.' },
    praise: { title:'SubhanAllahi wa bihamdihi', ar:'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', latin:'SubhanAllahi wa bihamdihi', meaning:'Glory and praise belong to Allah.' },
    azim: { title:'SubhanAllahil-‘Azim', ar:'سُبْحَانَ اللَّهِ الْعَظِيمِ', latin:'SubhanAllahil-‘Azim', meaning:'Glory be to Allah, the Magnificent.' },
    salawat: { title:'Allahumma salli ‘ala Muhammad', ar:'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ', latin:'Allahumma salli ‘ala Muhammad', meaning:'O Allah, send blessings upon Muhammad ﷺ.' }
  };
  const phrases = {...common, ...duas};
  const feelings = [
    ['Anxious','≈',['worry','trust']], ['Sad','☁',['worry','yunus']], ['Angry','⚡',['anger']], ['Afraid','◇',['trust','worry']], ['Grateful','✦',['hamd','thanks']], ['Happy','☀',['hamd','thanks']], ['Overwhelmed','≋',['yunus','worry']], ['Grieving','♡',['loss','worry']], ['Regretful','↶',['pardon','yunus']], ['In need','◌',['need','trust']], ['Spiritually distant','☾',['guidance','pardon']], ['Seeking peace','✧',['praise','guidance']]
  ];
  // General remembrance suggestions are marked as such, never as emotion-specific hadith.
  common.hamd.context='A general expression of praise and gratitude, not a special formula for a particular feeling.';
  common.hamd.ref='Quran 1:2 (opening words)'; common.hamd.url='https://quran.com/1/2';
  common.praise.context='A general remembrance of Allah; this is not a specific prescription for this feeling.';
  common.praise.ref='Sahih al-Bukhari 6405'; common.praise.url='https://sunnah.com/bukhari:6405';
  // Native details grouping is also backed up for older browsers.
  const emotionCards = $$('.dk-feeling-card');
  emotionCards.forEach(card => card.addEventListener('toggle', () => {
    if (card.open) emotionCards.forEach(other => { if (other !== card) other.open = false; });
  }));
  const tabs = $$('[role=tab]');
  function selectTab(tab, focus = false) {
    tabs.forEach(t => { const active = t === tab; t.setAttribute('aria-selected',String(active)); t.tabIndex = active ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !active; });
    if (focus) tab.focus();
    if (tab.id === 'dk-tab-beads') requestAnimationFrame(() => models.beads?.layout());
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click',() => selectTab(tab));
    tab.addEventListener('keydown',e => {
      const target = {ArrowLeft:tabs[(i+tabs.length-1)%tabs.length],ArrowRight:tabs[(i+1)%tabs.length],Home:tabs[0],End:tabs[tabs.length-1]}[e.key];
      if (target) { e.preventDefault(); selectTab(target,true); }
    });
  });
  const models = {};
  // Native HTML details make the guide readable even before scripts load.
  $$('[data-use][data-phrase]').forEach(b => {
    b.addEventListener('click', () => {
      const type = b.dataset.use;
      if (!models[type]) return;
      models[type].choose(b.dataset.phrase);
      selectTab(tabs[type === 'simple' ? 1 : 2], true);
    });
  });
  const storageKey = 'sabr-academy:dhikr:v1';
  let stored = {};
  try { stored = JSON.parse(localStorage.getItem(storageKey) || '{}') || {}; } catch (_) {}
  const MAX = 999999;
  const safeInt = (n,max = MAX) => Number.isInteger(n) && n>=0 && n<=max ? n : 0;
  const cleanText = s => typeof s === 'string' ? s.trim().slice(0,180) : '';
  const own = (obj,key) => Object.prototype.hasOwnProperty.call(obj,key);
  const normalise = raw => {
    raw = raw && typeof raw === 'object' ? raw : {};
    const custom = cleanText(raw.custom), key = typeof raw.key === 'string' && (own(phrases,raw.key) || (raw.key==='custom' && custom)) ? raw.key : 'subhan';
    const counts = {};
    for (const k of [...Object.keys(phrases),'custom']) counts[k] = safeInt(raw.counts?.[k]);
    return {key,custom,counts,goal:raw.goal === undefined ? 33 : safeInt(raw.goal,9999),material:['jade','amber','onyx'].includes(raw.material)?raw.material:'jade'};
  };
  function save() { try { localStorage.setItem(storageKey,JSON.stringify({...stored, ...Object.fromEntries(Object.entries(models).map(([k,m])=>[k,m.state]))})); } catch (_) {} }
  const makeField = (label,control,extra='') => { const f = el('label','dk-field '+extra); f.append(el('span','',label),control); return f; };
  const option = (value,label) => { const o=el('option','',label); o.value=value; return o; };
  const select = () => el('select');
  const reduced = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : {matches:false};
  function makeCounter(type) {
    const shell = $(`[data-counter="${type}"]`), state = normalise(stored[type]);
    const settings = $('.dk-settings',shell), recite = $('.dk-recite',shell), progress = $('.dk-progress',shell), actions = $('.dk-actions',shell);
    const choice = select();
    const groups = [['Common dhikr',common],['Duas from the feelings guide',duas]];
    groups.forEach(([label,data]) => { const g=el('optgroup'); g.label=label; Object.entries(data).forEach(([key,item])=>g.append(option(key,item.title))); choice.append(g); });
    choice.append(option('custom','＋ Custom dhikr'));
    const goal = select(); [[0,'No target'],[10,'10'],[33,'33'],[34,'34'],[99,'99'],[100,'100'],[1000,'1,000'],[-1,'Custom target…']].forEach(([v,t])=>goal.append(option(String(v),t)));
    settings.append(makeField('Choose dhikr',choice,'dk-choice-field'),makeField('Personal target',goal));
    const goalInput = el('input'); goalInput.type='number'; goalInput.min='1'; goalInput.max='9999'; goalInput.step='1';
    const goalField=makeField('Custom target (1–9,999)',goalInput); goalField.hidden=true; settings.append(goalField);
    const customInput=el('input'); customInput.type='text'; customInput.maxLength=180; customInput.placeholder='Enter your dhikr'; customInput.dir='auto';
    const customRow=el('div','dk-custom-row'); const apply=button('Use dhikr'); customRow.append(makeField('Your custom dhikr',customInput),apply); customRow.hidden=true; settings.append(customRow);
    const studio = $('.dk-studio',shell);
    if (studio) { const material=select(); [['jade','Jade green'],['amber','Honey amber'],['onyx','Midnight onyx']].forEach(([v,t])=>material.append(option(v,t))); material.value=state.material; settings.append(makeField('Bead material',material)); studio.dataset.material=state.material; material.addEventListener('change',()=>{state.material=material.value;studio.dataset.material=state.material;save();}); }
    const line=el('div','dk-progress-line'), status=el('span'), percent=el('span'), bar=el('progress'); bar.max=100; bar.value=0; bar.setAttribute('aria-label','Progress towards personal target'); line.append(status,percent); progress.append(line,bar);
    const undo=button('− Undo'), reset=button('Reset count'); actions.append(undo,reset);
    const live=el('span','dk-live'); live.setAttribute('role','status'); live.setAttribute('aria-atomic','true'); shell.append(live);
    const phrase=()=>state.key==='custom'?{title:'Custom dhikr',ar:state.custom,latin:'',meaning:''}:phrases[state.key];
    const count=()=>state.counts[state.key] || 0;
    let beadView;
    function syncGoal() { const preset=[0,10,33,34,99,100,1000].includes(state.goal); goal.value=preset?String(state.goal):'-1'; goalField.hidden=preset; goalInput.value=state.goal || 33; }
    function update(announce=false,animate=false) {
      const n=count(), target=state.goal, p=target?Math.min(n/target*100,100):0;
      $$('[data-count]',shell).forEach(node=>node.textContent=n.toLocaleString('en-GB'));
      $$('[data-target]',shell).forEach(node=>node.textContent=target?`of ${target.toLocaleString('en-GB')} target`:'Open count');
      const tally=$('.dk-tally',shell); if(tally)tally.style.setProperty('--dk-progress',`${p}%`);
      bar.value=p; bar.hidden=!target; percent.textContent=target?`${Math.floor(p)}%`:'';
      status.textContent=target?(n>=target?'Personal target reached':`${(target-n).toLocaleString('en-GB')} remaining`):'No personal target set';
      undo.disabled=n===0; reset.disabled=n===0;
      if(announce)live.textContent=`${n} recitations${target && n===target?', personal target reached':''}.`;
      if(beadView)beadView.move(n,animate);
      save();
    }
    function renderPhrase() {
      const p=phrase(); recite.replaceChildren();
      if(state.key==='custom'){ const text=el('p','dk-arabic',p.ar); text.dir='auto'; recite.append(text); }
      else { recite.append(arabic(p.ar),el('p','dk-translit',p.latin),el('p','dk-meaning',p.meaning)); }
      if(beadView)beadView.inscribe(p.ar);
    }
    function choose(key) {
      if(!own(phrases,key) && key!=='custom')return;
      choice.value=key; customRow.hidden=key!=='custom';
      if(key==='custom'&&!state.custom){customInput.focus();return;}
      state.key=key; renderPhrase(); update();
    }
    function add(){ if(choice.value!==state.key || count()>=MAX)return; state.counts[state.key]=count()+1; update(true,true); }
    choice.addEventListener('change',()=>choose(choice.value));
    customInput.value=state.custom; customInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();apply.click();}});
    apply.addEventListener('click',()=>{const text=cleanText(customInput.value);if(!text){customInput.setCustomValidity('Enter your custom dhikr first.');customInput.reportValidity();return;}customInput.setCustomValidity('');if(text!==state.custom)state.counts.custom=0;state.custom=text;choose('custom');});
    customInput.addEventListener('input',()=>customInput.setCustomValidity(''));
    goal.addEventListener('change',()=>{if(goal.value==='-1'){goalField.hidden=false;goalInput.focus();return;}state.goal=Number(goal.value);goalField.hidden=true;update();});
    goalInput.addEventListener('change',()=>{const n=goalInput.valueAsNumber;if(!Number.isInteger(n)||n<1||n>9999){goalInput.reportValidity();goalInput.value=state.goal||33;return;}state.goal=n;update();});
    $$('[data-act=add]',shell).forEach(b=>b.addEventListener('click',add));
    undo.addEventListener('click',()=>{if(count()>0){state.counts[state.key]=count()-1;update(true,true);}});
    reset.addEventListener('click',()=>{if(count()>0 && window.confirm('Reset this dhikr count to zero?')){state.counts[state.key]=0;update(true);}});
    if(studio)beadView=makeBeads($('.dk-bead-stage',shell),add,count);
    syncGoal(); choose(state.key);
    return {state,choose,layout:()=>beadView?.layout()};
  }
  /* A fixed, perspective-projected thread with one free bead-sized space.
     Each recitation pulls exactly one physical bead along the thread. */
  function makeBeads(stage,add,getCount) {
    const N=24, SLOTS=N+1, TAU=2*Math.PI;
    const note=stage.closest('[data-counter]')?.querySelector('.dk-note');
    if(note)note.textContent=note.textContent.replace('12-bead','24-bead');
    const model=$('.dk-bead-model',stage), svg=$('.dk-cord',stage), paths=$$('path',svg);
    const beads=Array.from({length:N},(_,i)=>{
      const bead=el('span','dk-bead'), text=el('span','dk-bead-text');
      // Tiny variations in stone tone make individual beads easier to follow.
      bead.style.filter=`brightness(${[1,.96,1.035,.98][i%4]})`;
      bead.append(text); model.append(bead); return {bead,text};
    });
    const wrap=(n,m)=>((n%m)+m)%m;
    let width=0,height=0,track=[],length=0,diameter=0;
    // The imame and silk tassel are anchored to the end of the curved cord.
    const ornament = document.createElementNS('http://www.w3.org/2000/svg','g');
    ornament.setAttribute('class','dk-tassel');
    ornament.innerHTML = `<defs>
      <linearGradient id="dk-tassel-gold" x1="0" x2="1" y1="0" y2="0">
        <stop stop-color="#89653a"/><stop offset=".28" stop-color="#d5ad66"/><stop offset=".47" stop-color="#f7e6b5"/><stop offset=".7" stop-color="#c69b51"/><stop offset="1" stop-color="#8e683c"/>
      </linearGradient>
      <linearGradient id="dk-tassel-silk" x1="0" x2="1" y1="0" y2="0">
        <stop class="dk-silk-dark"/><stop offset=".38" class="dk-silk-light"/><stop offset=".68" class="dk-silk-mid"/><stop offset="1" class="dk-silk-dark"/>
      </linearGradient>
    </defs>
    <path d="M0 0 Q-2 6 0 11" fill="none" stroke="#cda96f" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 8 C-13 12 -15 27 0 41 C15 27 13 12 0 8Z" fill="url(#dk-tassel-gold)" stroke="#a37c46" stroke-width=".7"/>
    <path d="M0 14 C-9 18 -7 23 0 24 S9 30 0 35 M0 14 C9 18 7 23 0 24 S-9 30 0 35" fill="none" stroke="#876332" stroke-width="1.1" stroke-linecap="round"/>
    <ellipse cy="44" rx="5.5" ry="4" fill="url(#dk-tassel-gold)"/>
    <path d="M-5 47 Q-8 61 -20 94 Q0 103 22 94 Q8 62 5 47Z" fill="url(#dk-tassel-silk)"/>
    <g class="dk-tassel-fringe" fill="none" stroke-linecap="round">${Array.from({length:23},(_,i)=>{const t=(i-11)/11;return `<path d="M${t*4} 49 Q${t*9+2} 70 ${t*21+Math.sin(i*1.7)*2} ${95+Math.cos(i*1.4)*3}" stroke-width="${i%3===0?1.05:.65}" opacity="${i%2===0?.62:.3}"/>`;}).join('')}</g>
    <rect x="-7" y="45" width="14" height="7" rx="3" fill="url(#dk-tassel-gold)" stroke="#ab8249" stroke-width=".5"/>
    <path d="M-5 47.5H5" stroke="#fff1ce" stroke-width=".7" opacity=".7"/>`;
    svg.append(ornament);
    // An asymmetric, flowing strand, with two visibly curved arms.
    // Its far half remains beyond the right edge of the stage.
    const curves=[
      [[.23,.67],[.08,.60],[.02,.39],[.12,.28]],
      [[.12,.28],[.21,.13],[.32,.08],[.42,.17]],
      [[.42,.17],[.52,.26],[.61,.41],[.76,.36]],
      [[.76,.36],[.97,.29],[1.08,.04],[1.38,.13]],
      [[1.38,.13],[1.82,.26],[1.95,.67],[1.68,.78]],
      [[1.68,.78],[1.38,.90],[1.23,.63],[1.01,.62]],
      [[1.01,.62],[.84,.61],[.77,.85],[.62,.83]],
      [[.62,.83],[.47,.81],[.38,.74],[.23,.67]]
    ];
    let activeSlots=[], phaseOffset=0;
    let shown=0,target=0,motion=null,preview=0,frame=0,drag=null,suppressClick=false;
    function project(a) {
      const f=Math.min(curves.length-1e-9,a/TAU*curves.length), j=Math.floor(f), t=f-j, u=1-t;
      const c=curves[j], coord=k=>u*u*u*c[0][k]+3*u*u*t*c[1][k]+3*u*t*t*c[2][k]+t*t*t*c[3][k];
      const x=coord(0),y=coord(1);
      const depth=(y-.5)*height*.34, scale=1+(y-.5)*.20;
      return {x:x*width,y:y*height,depth,scale};
    }
    function buildTrack(){
      // Equal distances along the visible curved thread, not equal angles.
      length=0;track=[];
      for(let i=0;i<=384;i++){
        const p=project(i*TAU/384), prev=track[i-1];
        if(prev)length+=Math.hypot(p.x-prev.x,p.y-prev.y);
        track.push({...p,distance:length});
      }
      diameter=Math.min(96,length/SLOTS*.85/Math.max(...track.map(p=>p.scale)),height*.24);
      buildVisibleCycle();
      const d=track.map((p,i)=>`${i?'L':'M'}${p.x.toFixed(2)},${p.y.toFixed(2)}`).join(' ')+' Z';
      paths.forEach(p=>p.setAttribute('d',d));
      const anchor=track[0],fit=Math.min(width/600,height/355);
      ornament.setAttribute('transform',`translate(${anchor.x},${anchor.y}) scale(${fit*.87}) rotate(40)`);
    }
    function point(slot){
      const dist=wrap(slot,SLOTS)/SLOTS*length;
      let lo=0,hi=track.length-1;
      while(hi-lo>1){const mid=(lo+hi)>>1;if(track[mid].distance<=dist)lo=mid;else hi=mid;}
      const a=track[lo],b=track[hi],t=(dist-a.distance)/(b.distance-a.distance||1);
      return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t,depth:a.depth+(b.depth-a.depth)*t,scale:a.scale+(b.scale-a.scale)*t};
    }
    // Find the visible run and one fully clipped buffer slot at each end.
    // The gap jumps between those two invisible buffers, never across the
    // hidden half of the loop. Every count animates a visible neighbour.
    function buildVisibleCycle(){
      const hidden=Array.from({length:SLOTS},(_,i)=>{
        const p=point(i);return p.x-diameter*p.scale/2>=width-3;
      });
      const first=hidden.findIndex((v,i)=>v&&!hidden[(i+1)%SLOTS]);
      if(first<0){activeSlots=Array.from({length:SLOTS},(_,i)=>i);phaseOffset=0;return;}
      activeSlots=[first];
      for(let k=1;k<SLOTS;k++){
        const slot=wrap(first+k,SLOTS);activeSlots.push(slot);
        if(hidden[slot])break;
      }
      phaseOffset=Math.max(0,Math.min(activeSlots.length-2,activeSlots.indexOf(0)));
    }
    function slotsAt(n){
      const first=activeSlots[0], last=activeSlots[activeSlots.length-1];
      // The offscreen beads retain their own positions and identities.
      const slots=Array.from({length:SLOTS},(_,i)=>i===first?-1:(i<first?i:i-1));
      let cursor=0;
      const steps=activeSlots.length-1, cycle=steps*steps;
      for(let i=0;i<wrap(n+phaseOffset,cycle);i++){
        const gap=activeSlots[cursor], next=activeSlots[cursor+1];
        slots[gap]=slots[next];slots[next]=-1;cursor++;
        if(cursor===steps){slots[last]=slots[first];slots[first]=-1;cursor=0;}
      }
      return {slots,gap:activeSlots[cursor],cursor};
    }
    function paint(){
      if(!width||!height||!track.length||activeSlots.length<2)return;
      let {slots,gap,cursor}=slotsAt(shown);
      const moving=motion || (preview>0?{dir:1,progress:preview}:null);
      // Undo at the wrap point uses the opposite invisible buffer immediately.
      if(moving?.dir===-1&&cursor===0){
        const last=activeSlots[activeSlots.length-1];slots[gap]=slots[last];slots[last]=-1;gap=last;
      }
      const from=moving?wrap(gap+moving.dir,SLOTS):-1;
      let highlighted=moving?slots[from]:slots[wrap(gap+(shown>0?-1:1),SLOTS)];
      if(!moving&&cursor===0)highlighted=slots[activeSlots[activeSlots.length-2]];
      slots.forEach((id,slot)=>{
        if(id<0)return;
        const p=point(slot===from?gap+moving.dir*(1-moving.progress):slot);
        const {bead,text}=beads[id],chars=Array.from(text.textContent).length;
        bead.style.width=`${diameter}px`;bead.style.height=`${diameter}px`;
        bead.style.transform=`translate3d(${p.x-diameter/2}px,${p.y-diameter/2}px,0) scale(${p.scale})`;
        bead.style.zIndex=String(Math.round(p.depth+1000));
        // Fade the final few clipped pixels so recycling cannot flash a shadow.
        bead.style.opacity=String(Math.max(0,Math.min(1,(width-3-(p.x-diameter*p.scale/2))/9)));
        text.style.fontSize=`${Math.max(6,Math.min(diameter*.28,diameter*(chars>20?.13:chars>12?.18:.24)))}px`;
        bead.classList.toggle('is-front',id===highlighted);
      });
    }
    function layout(){
      width=stage.clientWidth;height=stage.clientHeight;
      if(width&&height){svg.setAttribute('viewBox',`0 0 ${width} ${height}`);buildTrack();paint();}
    }
    if('ResizeObserver' in window)new ResizeObserver(layout).observe(stage);else window.addEventListener('resize',layout);
    function tick(now){
      frame=0;
      if(!motion){
        if(shown===target){paint();return;}
        const dir=Math.sign(target-shown), initial=dir===1?preview:0;preview=0;
        motion={dir,initial,progress:initial,start:now,duration:Math.max(100,430/Math.sqrt(Math.abs(target-shown)))*(1-initial)};
      }
      const t=Math.min(1,(now-motion.start)/Math.max(1,motion.duration));
      // A smooth, tactile pull: accelerate gently and settle without jumping.
      const eased=t*t*(3-2*t);
      motion.progress=motion.initial+(1-motion.initial)*eased;
      if(t===1){shown+=motion.dir;motion=null;}
      paint();
      if(motion||shown!==target)frame=requestAnimationFrame(tick);
    }
    function move(n,animate){
      target=n;
      if(!animate||reduced.matches){cancelAnimationFrame(frame);frame=0;shown=n;motion=null;preview=0;paint();return;}
      // Queue rapid taps so every recitation gets its own bead movement.
      if(!frame)frame=requestAnimationFrame(tick);
    }
    function inscribe(text){const chars=Array.from(text);const shortened=chars.length>32?chars.slice(0,30).join('').trim()+'…':text;beads.forEach(b=>{b.text.textContent=shortened;b.text.dir='auto';b.bead.title=text;});paint();}
    stage.addEventListener('pointerdown',e=>{
      if(!e.isPrimary||e.button!==0)return;
      suppressClick=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,active:false};
      try{stage.setPointerCapture(e.pointerId);}catch(_){}
    });
    stage.addEventListener('pointermove',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy))drag.active=true;
      if(drag.active&&!frame&&!motion&&shown===target&&!reduced.matches){preview=Math.min(.85,Math.abs(dx)/Math.max(38,length/SLOTS));paint();}
    });
    stage.addEventListener('pointerup',e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      const swiped=drag.active&&Math.abs(dx)>=25&&Math.abs(dx)>Math.abs(dy), moved=drag.active;
      drag=null;
      if(swiped){suppressClick=true;const before=getCount();add();if(getCount()===before){preview=0;paint();}}
      else if(moved){suppressClick=true;preview=0;paint();}
    });
    stage.addEventListener('pointercancel',()=>{drag=null;suppressClick=true;preview=0;paint();});
    stage.addEventListener('click',e=>{if(suppressClick&&e.detail!==0){suppressClick=false;return;}suppressClick=false;add();});
    layout();return {move,inscribe,layout};
  }
  models.simple=makeCounter('simple'); models.beads=makeCounter('beads'); save();
  $$('[data-dk-enhanced]').forEach(node => node.hidden = false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
