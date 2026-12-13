'use strict';
const $=id=>document.getElementById(id);
const raw=`Al-Fatihah|الفاتحة|7
Al-Baqarah|البقرة|286
Ali 'Imran|آل عمران|200
An-Nisa|النساء|176
Al-Ma'idah|المائدة|120
Al-An'am|الأنعام|165
Al-A'raf|الأعراف|206
Al-Anfal|الأنفال|75
At-Tawbah|التوبة|129
Yunus|يونس|109
Hud|هود|123
Yusuf|يوسف|111
Ar-Ra'd|الرعد|43
Ibrahim|إبراهيم|52
Al-Hijr|الحجر|99
An-Nahl|النحل|128
Al-Isra|الإسراء|111
Al-Kahf|الكهف|110
Maryam|مريم|98
Taha|طه|135
Al-Anbiya|الأنبياء|112
Al-Hajj|الحج|78
Al-Mu'minun|المؤمنون|118
An-Nur|النور|64
Al-Furqan|الفرقان|77
Ash-Shu'ara|الشعراء|227
An-Naml|النمل|93
Al-Qasas|القصص|88
Al-'Ankabut|العنكبوت|69
Ar-Rum|الروم|60
Luqman|لقمان|34
As-Sajdah|السجدة|30
Al-Ahzab|الأحزاب|73
Saba|سبأ|54
Fatir|فاطر|45
Ya-Sin|يس|83
As-Saffat|الصافات|182
Sad|ص|88
Az-Zumar|الزمر|75
Ghafir|غافر|85
Fussilat|فصلت|54
Ash-Shuraa|الشورى|53
Az-Zukhruf|الزخرف|89
Ad-Dukhan|الدخان|59
Al-Jathiyah|الجاثية|37
Al-Ahqaf|الأحقاف|35
Muhammad|محمد|38
Al-Fath|الفتح|29
Al-Hujurat|الحجرات|18
Qaf|ق|45
Adh-Dhariyat|الذاريات|60
At-Tur|الطور|49
An-Najm|النجم|62
Al-Qamar|القمر|55
Ar-Rahman|الرحمن|78
Al-Waqi'ah|الواقعة|96
Al-Hadid|الحديد|29
Al-Mujadila|المجادلة|22
Al-Hashr|الحشر|24
Al-Mumtahanah|الممتحنة|13
As-Saf|الصف|14
Al-Jumu'ah|الجمعة|11
Al-Munafiqun|المنافقون|11
At-Taghabun|التغابن|18
At-Talaq|الطلاق|12
At-Tahrim|التحريم|12
Al-Mulk|الملك|30
Al-Qalam|القلم|52
Al-Haqqah|الحاقة|52
Al-Ma'arij|المعارج|44
Nuh|نوح|28
Al-Jinn|الجن|28
Al-Muzzammil|المزمل|20
Al-Muddaththir|المدثر|56
Al-Qiyamah|القيامة|40
Al-Insan|الإنسان|31
Al-Mursalat|المرسلات|50
An-Naba|النبأ|40
An-Nazi'at|النازعات|46
'Abasa|عبس|42
At-Takwir|التكوير|29
Al-Infitar|الانفطار|19
Al-Mutaffifin|المطففين|36
Al-Inshiqaq|الانشقاق|25
Al-Buruj|البروج|22
At-Tariq|الطارق|17
Al-A'la|الأعلى|19
Al-Ghashiyah|الغاشية|26
Al-Fajr|الفجر|30
Al-Balad|البلد|20
Ash-Shams|الشمس|15
Al-Layl|الليل|21
Ad-Duhaa|الضحى|11
Ash-Sharh|الشرح|8
At-Tin|التين|8
Al-'Alaq|العلق|19
Al-Qadr|القدر|5
Al-Bayyinah|البينة|8
Az-Zalzalah|الزلزلة|8
Al-'Adiyat|العاديات|11
Al-Qari'ah|القارعة|11
At-Takathur|التكاثر|8
Al-'Asr|العصر|3
Al-Humazah|الهمزة|9
Al-Fil|الفيل|5
Quraysh|قريش|4
Al-Ma'un|الماعون|7
Al-Kawthar|الكوثر|3
Al-Kafirun|الكافرون|6
An-Nasr|النصر|3
Al-Masad|المسد|5
Al-Ikhlas|الإخلاص|4
Al-Falaq|الفلق|5
An-Nas|الناس|6`;

const surahs=raw.split('\n').map((line,i)=>{const [name,arabic,count]=line.split('|');return {id:i+1,name,arabic,count:Number(count)}});

// Chapter and verse references only; scripture and transliteration are displayed by Quran.com.

const KEY='sabr-hifz-v1', statuses=['Learning','Needs revision','Confident'], categories=['Sabaq','Sabqi','Manzil'];

const reciters={Alafasy_128kbps:'Mishary Rashid Alafasy',MaherAlMuaiqly128kbps:'Maher Al Muaiqly',Abdul_Basit_Murattal_192kbps:'Abdul Basit Abdus Samad (Murattal)','Abdurrahmaan_As-Sudais_192kbps':'Abdur Rahman As-Sudais',Husary_128kbps:'Mahmoud Khalil Al-Husary',Minshawy_Murattal_128kbps:'Mohamed Siddiq Al-Minshawi','Yasser_Ad-Dussary_128kbps':'Yasser Al-Dosari'};

const juzStarts=[[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];

const offsets=[0];surahs.forEach(s=>offsets.push(offsets.at(-1)+s.count));const total=offsets.at(-1);
const dateKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
function plusDays(n){const d=new Date();d.setDate(d.getDate()+n);return dateKey(d)}
const validDate=v=>typeof v==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(v)&&!Number.isNaN(Date.parse(v))&&new Date(v+'T12:00:00Z').toISOString().slice(0,10)===v;
const titleDate=d=>validDate(d)?new Date(d+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'}):'Not scheduled';
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const idOf=(s,a,b)=>`${s}:${a}-${b}`;
const passageName=p=>`${surahs[p.s-1].name} · Ayah${p.a===p.b?'':'s'} ${p.a}${p.a===p.b?'':'–'+p.b}`;
const emptyState=()=>({version:1,passages:[],marks:{},current:null,goal:null,settings:{reciter:'Alafasy_128kbps',method:'ayah',repeat:5,pause:5}});
const isInt=(x,a,b)=>Number.isInteger(x)&&x>=a&&x<=b;

function cleanState(input){if(!input||input.version!==1||!Array.isArray(input.passages)||input.passages.length>6500||!input.marks||typeof input.marks!=='object'||Array.isArray(input.marks))throw Error('Unrecognised Hifz backup.');const out=emptyState(),seen=new Set();for(const p of input.passages){if(!p||!isInt(p.s,1,114)||!isInt(p.a,1,surahs[p.s-1].count)||!isInt(p.b,p.a,surahs[p.s-1].count)||!categories.includes(p.category)||!statuses.includes(p.status))throw Error('Invalid passage in backup.');const id=idOf(p.s,p.a,p.b);if(seen.has(id))throw Error('Duplicate passage in backup.');seen.add(id);out.passages.push({id,s:p.s,a:p.a,b:p.b,category:p.category,status:p.status,due:validDate(p.due)?p.due:'',last:validDate(p.last)?p.last:'',interval:isInt(p.interval,0,30)?p.interval:0,notes:typeof p.notes==='string'?p.notes.slice(0,5000):'',imam:typeof p.imam==='string'?p.imam.slice(0,5000):''})}for(const [k,v] of Object.entries(input.marks)){if(!/^\d+$/.test(k)||!isInt(Number(k),1,114)||!Array.isArray(v)||v.length>286||v.some(n=>!isInt(n,1,surahs[Number(k)-1].count)))throw Error('Invalid ayah marks in backup.');out.marks[Number(k)]=[...new Set(v)].sort((a,b)=>a-b)}out.current=seen.has(input.current)?input.current:null;const g=input.goal;if(g&&['ayah','surah','juz'].includes(g.type)){if(g.type==='juz'&&isInt(g.juz,1,30))out.goal={type:'juz',juz:g.juz,date:validDate(g.date)?g.date:''};else if(g.type!=='juz'&&isInt(g.s,1,114)&&isInt(g.a,1,surahs[g.s-1].count)&&isInt(g.b,g.a,surahs[g.s-1].count))out.goal={type:g.type,s:g.s,a:g.type==='surah'?1:g.a,b:g.type==='surah'?surahs[g.s-1].count:g.b,date:validDate(g.date)?g.date:''}}const st=input.settings||{};if(Object.hasOwn(reciters,st.reciter))out.settings.reciter=st.reciter;if(['ayah','passage','cumulative'].includes(st.method))out.settings.method=st.method;if([1,3,5,10,20].includes(st.repeat))out.settings.repeat=st.repeat;if(isInt(st.pause,0,30))out.settings.pause=st.pause;return out}

let state=emptyState(),initialWarning='';try{const raw=localStorage.getItem(KEY);if(raw)state=cleanState(JSON.parse(raw))}catch{initialWarning='Saved Hifz data could not be loaded. Import a backup if you have one.'}

function notice(msg,error=false){$('notice').textContent=msg;$('notice').classList.toggle('error',error);$('notice').hidden=false}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));return true}catch{notice('Browser storage is unavailable or full. Export a backup before closing this page.',true);return false}}
function saved(msg){if(save())notice(msg)}

const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e};
const button=(text,fn,cls='secondary')=>{const b=el('button',text,cls);b.type='button';b.addEventListener('click',fn);return b};
const addOptions=(select,items)=>{select.replaceChildren(...items.map(([v,t])=>{const o=el('option',t);o.value=v;return o}))};
const surahOptions=surahs.map(s=>[s.id,`${s.id}. ${s.name} — ${s.arabic}`]);
const current=()=>state.passages.find(p=>p.id===state.current)||null;
const marks=s=>new Set(state.marks[s]||[]);
const countPassage=p=>{const m=marks(p.s);return range(p.a,p.b).filter(a=>m.has(a)).length};

function setMarks(s,values,on){const m=marks(s);values.forEach(n=>on?m.add(n):m.delete(n));state.marks[s]=[...m].sort((a,b)=>a-b);for(const p of state.passages.filter(x=>x.s===s)){if(countPassage(p)<p.b-p.a+1&&p.status==='Confident'){p.status='Needs revision';p.interval=0;p.due=plusDays(1)}}save();renderOverview()}

function setTheme(t){document.documentElement.dataset.theme=t;$('theme').textContent=t==='dark'?'◐  Light mode':'◐  Dark mode';try{localStorage.setItem('sabr-theme',t);localStorage.setItem('theme',t)}catch{}}

let theme='dark';try{for(const k of ['sabr-theme','theme','sabrTheme']){let t=localStorage.getItem(k);if(t==='"dark"'||t==='"light"')t=JSON.parse(t);if(['dark','light'].includes(t)){theme=t;break}}}catch{}setTheme(theme);

$('theme').addEventListener('click',()=>{setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');if(current()&&!textHidden)loadReference()});

$('menu').addEventListener('click',()=>{const open=$('sidebar').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});

let activeTab='overview';const tabs=[...document.querySelectorAll('[role=tab]')];

function switchTab(name){if(name!=='learn')stopAudio();activeTab=name;for(const t of tabs){const active=t.dataset.tab===name;t.setAttribute('aria-selected',String(active));t.tabIndex=active?0:-1;$(t.dataset.tab).hidden=!active}if(name==='overview')renderOverview();if(name==='learn')renderChecklist();if(name==='revision')renderRevision();if(name==='logbook')renderLogbook()}

tabs.forEach((t,i)=>{t.addEventListener('click',()=>switchTab(t.dataset.tab));t.addEventListener('keydown',e=>{let n;if(e.key==='ArrowRight')n=(i+1)%tabs.length;else if(e.key==='ArrowLeft')n=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=tabs.length-1;else return;e.preventDefault();tabs[n].focus();switchTab(tabs[n].dataset.tab)})});

document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.go)));

function duePassages(){return state.passages.filter(p=>p.due&&p.due<=dateKey()).sort((a,b)=>a.due.localeCompare(b.due))}

function renderOverview(){const learnt=surahs.reduce((n,s)=>n+marks(s.id).size,0);$('stat-ayahs').textContent=learnt;$('stat-surahs').textContent=surahs.filter(s=>marks(s.id).size===s.count).length;$('stat-due').textContent=duePassages().length;categories.forEach(c=>{$('count-'+c.toLowerCase()).textContent=`${state.passages.filter(p=>p.category===c).length} passages`});const p=current();$('current-title').textContent=p?surahs[p.s-1].name:'Start your Hifz journey';$('current-detail').textContent=p?`Ayahs ${p.a}–${p.b} · ${countPassage(p)} of ${p.b-p.a+1} learnt · ${p.category}`:'Choose a passage to memorise.';$('current-progress').value=p?100*countPassage(p)/(p.b-p.a+1):0;$('continue').textContent=p?'Continue memorising →':'Choose a passage';const list=$('today-list');list.replaceChildren();const due=duePassages();if(!due.length)list.append(el('p','No revision due today.','empty'));else for(const x of due.slice(0,4)){const row=el('div',undefined,'entry');row.append(el('strong',passageName(x)),el('small',`${x.category} · ${titleDate(x.due)}`),button('Practise',()=>openPassage(x)));list.append(row)}renderGoal()}

$('continue').addEventListener('click',()=>{const p=current();if(p)openPassage(p);else switchTab('learn')});

function globalIndex(s,a){return offsets[s-1]+a-1}

function goalBounds(g){if(g.type==='juz'){const start=juzStarts[g.juz-1],end=juzStarts[g.juz];return [globalIndex(...start),end?globalIndex(...end)-1:total-1]}return [globalIndex(g.s,g.a),globalIndex(g.s,g.b)]}

function goalStats(g){const [a,b]=goalBounds(g);let n=0;for(const s of surahs)for(const v of marks(s.id)){const i=globalIndex(s.id,v);if(i>=a&&i<=b)n++}return[n,b-a+1]}

function renderGoal(){const g=state.goal,box=$('goal-summary');box.hidden=!g;$('clear-goal').disabled=!g;box.replaceChildren();if(!g)return;const [n,max]=goalStats(g);const label=g.type==='juz'?`Juz ${g.juz}`:g.type==='surah'?surahs[g.s-1].name:passageName(g);const bar=el('progress');bar.max=max;bar.value=n;box.append(el('strong',label),el('p',`${n} of ${max} ayahs learnt${g.date?' · Target '+titleDate(g.date):''}`,'muted'),bar)}

function goalFields(g=null){const type=$('goal-type').value;addOptions($('goal-select'),type==='juz'?range(1,30).map(n=>[n,`Juz ${n}`]):surahOptions);if(g)$('goal-select').value=g.type==='juz'?g.juz:g.s;$('goal-select').previousElementSibling.textContent=type==='juz'?'Juz':'Surah';$('goal-range').hidden=type!=='ayah';$('goal-from').required=type==='ayah';$('goal-to').required=type==='ayah';$('goal-from').disabled=type!=='ayah';$('goal-to').disabled=type!=='ayah';goalLimits();if(g&&type==='ayah'){$('goal-from').value=g.a;$('goal-to').value=g.b}}

function goalLimits(){if($('goal-type').value==='juz')return;const s=surahs[Number($('goal-select').value)-1];$('goal-from').max=$('goal-to').max=s.count;$('goal-from').value=Math.min(s.count,Math.max(1,Number($('goal-from').value)||1));$('goal-to').value=Math.min(s.count,Math.max(Number($('goal-from').value),Number($('goal-to').value)||1))}

function fillGoal(){const g=state.goal;$('goal-type').value=g?.type||'ayah';goalFields(g);$('goal-date').value=g?.date||''}

$('goal-type').addEventListener('change',()=>goalFields());
$('goal-select').addEventListener('change',goalLimits);

$('goal-form').addEventListener('submit',e=>{e.preventDefault();const type=$('goal-type').value,s=Number($('goal-select').value),date=$('goal-date').value;let g;if(type==='juz')g={type,juz:s,date};else{const a=type==='surah'?1:Number($('goal-from').value),b=type==='surah'?surahs[s-1].count:Number($('goal-to').value);if(!isInt(a,1,surahs[s-1].count)||!isInt(b,a,surahs[s-1].count))return notice('Choose a valid ayah range.',true);g={type,s,a,b,date}}state.goal=g;saved('Personal target saved.');renderGoal()});

$('clear-goal').addEventListener('click',()=>{state.goal=null;fillGoal();saved('Target cleared.');renderGoal()});

addOptions($('surah'),surahOptions);
addOptions($('reciter'),Object.entries(reciters));

function limits(reset=false){const s=surahs[Number($('surah').value)-1];$('from').max=$('to').max=s.count;if(reset){$('from').value=1;$('to').value=Math.min(5,s.count)}else{$('from').value=Math.min(s.count,Math.max(1,Number($('from').value)||1));$('to').value=Math.min(s.count,Math.max(Number($('from').value),Number($('to').value)||1))}}

$('surah').addEventListener('change',()=>limits(true));

let textHidden=false,textFirst=1;

// Quran.com reference: Arabic and full-ayah transliteration.

function loadReference(){
  const p=current();
  if(!p)return;

  const end=Math.min(p.b,textFirst+9);

  $('text-range').textContent=`Showing ayahs ${textFirst}–${end} of selected passage`;
  $('prev-text').disabled=textFirst===p.a;
  $('next-text').disabled=end===p.b;
  $('external').href=`https://quran.com/${p.s}/${textFirst}`;

  const url=new URL('https://quran.com/embed/v1');

  url.search=new URLSearchParams({
    verses:`${p.s}:${textFirst}${end>textFirst?'-'+end:''}`,
    theme:document.documentElement.dataset.theme,
    mushaf:'kfgqpc_v2',
    locale:'en',
    audio:'false',
    showArabic:'true',
    translations:'57',
    tafsir:'false',
    lessons:'false',
    reflections:'false',
    answers:'false'
  });

  if(!textHidden)$('quran-frame').src=url.href;
}

function showText(hidden){textHidden=hidden;$('frame-wrap').hidden=hidden;$('hidden-message').hidden=!hidden;$('hide-text').setAttribute('aria-pressed',String(hidden));$('hide-text').textContent=hidden?'Reveal text':'Hide text';if(hidden)$('quran-frame').src='about:blank';else loadReference()}

$('hide-text').addEventListener('click',()=>showText(!textHidden));

$('prev-text').addEventListener('click',()=>{const p=current();if(p){textFirst=Math.max(p.a,textFirst-10);loadReference()}});

$('next-text').addEventListener('click',()=>{const p=current();if(p){textFirst=Math.min(p.b,textFirst+10);loadReference()}});

function setCurrent(p){stopAudio();state.current=p.id;$('surah').value=p.s;limits();$('from').value=p.a;$('to').value=p.b;$('category').value=p.category;$('reader-empty').hidden=true;$('reader-area').hidden=false;$('hide-text').disabled=false;$('passage-title').textContent=passageName(p);$('passage-arabic').textContent=surahs[p.s-1].arabic;textFirst=p.a;showText(false);renderChecklist();renderOverview();save()}

function openPassage(p){setCurrent(p);switchTab('learn')}

function resetCurrent(){stopAudio();state.current=null;$('reader-empty').hidden=false;$('reader-area').hidden=true;$('hide-text').disabled=true;$('quran-frame').src='about:blank';renderChecklist()}

function formPassage(){const s=Number($('surah').value),a=Number($('from').value),b=Number($('to').value);if(!isInt(s,1,114)||!isInt(a,1,surahs[s-1].count)||!isInt(b,a,surahs[s-1].count)){notice('Choose a valid Surah and ayah range.',true);return null}const id=idOf(s,a,b);let p=state.passages.find(x=>x.id===id);if(!p){if(state.passages.length>=6500){notice('Logbook is full. Export a backup before adding more passages.',true);return null}p={id,s,a,b,category:$('category').value,status:'Learning',due:plusDays(1),last:'',interval:0,notes:'',imam:''};state.passages.push(p)}else p.category=$('category').value;return p}

$('passage-form').addEventListener('submit',e=>{e.preventDefault();const p=formPassage();if(p){setCurrent(p);saved('Passage saved. Ready to practise.')}});

function renderChecklist(){const p=current(),box=$('checklist');box.replaceChildren();for(const id of ['mark-all','mark-none','finish-practice'])$(id).disabled=!p;if(!p){box.append(el('p','No passage open.','empty'));return}const m=marks(p.s),grid=el('div',undefined,'checklist-grid');box.append(el('p',`${countPassage(p)} / ${p.b-p.a+1} ayahs learnt`,'muted'),grid);for(const a of range(p.a,p.b)){const label=el('label',undefined,'ayah-check'),input=el('input');input.type='checkbox';input.checked=m.has(a);input.addEventListener('change',()=>{setMarks(p.s,[a],input.checked);box.firstChild.textContent=`${countPassage(p)} / ${p.b-p.a+1} ayahs learnt`});label.append(input,el('span',`Ayah ${a}`));grid.append(label)}}

$('mark-all').addEventListener('click',()=>{const p=current();if(p){setMarks(p.s,range(p.a,p.b),true);renderChecklist()}});

$('mark-none').addEventListener('click',()=>{const p=current();if(p&&confirm('Clear memorisation marks for these ayahs? This also affects overlapping passages.')){setMarks(p.s,range(p.a,p.b),false);renderChecklist()}});

$('finish-practice').addEventListener('click',()=>{const p=current();if(!p)return;p.last=dateKey();p.due=plusDays(1);p.interval=0;p.status=countPassage(p)===p.b-p.a+1?'Needs revision':'Learning';saved('Practice saved. Revision scheduled for tomorrow.');renderOverview();switchTab('revision');$('revision-filter').value='all';renderRevision()});

// Playback is independent of the reference iframe.
// One source per verse and reciter.

const audio=$('audio');let playback=null, timer=null, generation=0;

function settingsFromForm(){const pause=Number($('pause-seconds').value);if(!isInt(pause,0,30)||$('pause-seconds').value===''){notice('Choose a pause between 0 and 30 seconds.',true);return null}return {reciter:$('reciter').value,method:$('method').value,repeat:Number($('repeat').value),pause}}

function methodHelp(){const m=$('method').value;$('method-help').textContent=m==='ayah'?'Repeat each ayah before moving to the next.':m==='passage'?'Repeat the whole selected passage; pause after each complete pass.':'Learn each new ayah, then link it with all preceding ayahs. Use up to 20 ayahs per cumulative session.'}

function fillSettings(){const s=state.settings;$('reciter').value=s.reciter;$('method').value=s.method;$('repeat').value=s.repeat;$('pause-seconds').value=s.pause;methodHelp()}

for(const id of ['reciter','method','repeat','pause-seconds'])$(id).addEventListener('change',()=>{methodHelp();const s=settingsFromForm();if(s){state.settings=s;save();if(playback){stopAudio('Settings changed. Start a new session.')}}});

function queueFor(p,s){const q=[];const push=(a,wait,label)=>q.push({a,wait,label});const verses=range(p.a,p.b);if(s.method==='ayah'){for(const a of verses)for(let r=1;r<=s.repeat;r++)push(a,true,`Ayah ${a} · repetition ${r}/${s.repeat}`)}else if(s.method==='passage'){for(let r=1;r<=s.repeat;r++)for(const a of verses)push(a,a===p.b,`Ayah ${a} · passage ${r}/${s.repeat}`)}else{for(const a of verses){for(let r=1;r<=s.repeat;r++)push(a,true,`Ayah ${a} · repetition ${r}/${s.repeat}`);if(a>p.a)for(let n=p.a;n<=a;n++)push(n,n===a,`Linking ayahs ${p.a}–${a} · ayah ${n}`)}}return q}

function audioUrl(s,a,reciter){return `https://everyayah.com/data/${reciter}/${String(s).padStart(3,'0')}${String(a).padStart(3,'0')}.mp3`}

function controls(running,paused=false){$('pause-play').disabled=!running;$('stop-play').disabled=!running;$('pause-play').textContent=paused?'Resume':'Pause';$('play').textContent=running?'↻ Restart Hifz session':'▶ Start Hifz session'}

function stopAudio(message='Ready to practise'){generation++;clearTimeout(timer);timer=null;playback=null;audio.pause();audio.removeAttribute('src');audio.load();controls(false);$('play-status').textContent=message;if(message!=='Session complete. Mark the ayahs you have learnt.'){$('audio-progress').value=0;$('audio-progress').max=1}}

function playbackError(g){if(g!==generation||!playback)return;stopAudio('Audio unavailable. Check your connection or choose another reciter, then restart.');notice('The external audio file could not be played. You can still use the Quran.com reference and save your practice.',true)}

function startTrack(){const p=playback;if(!p)return;if(p.i>=p.queue.length){$('audio-progress').value=p.queue.length;stopAudio('Session complete. Mark the ayahs you have learnt.');return}const step=p.queue[p.i];p.phase='audio';p.paused=false;$('play-status').textContent=step.label+' · '+reciters[p.settings.reciter];$('audio-progress').value=p.i;const g=generation;audio.src=audioUrl(p.s,step.a,p.settings.reciter);audio.play().catch(()=>playbackError(g));controls(true)}

function advance(){if(!playback)return;playback.i++;startTrack()}

function beginWait(ms){const p=playback;if(!p)return;p.phase='wait';p.remaining=ms;p.deadline=Date.now()+ms;$('play-status').textContent=`Your turn · ${Math.ceil(ms/1000)}s pause`;$('audio-progress').value=p.i+1;const g=generation;clearTimeout(timer);timer=setTimeout(()=>{if(g===generation&&playback&&!playback.paused)advance()},ms)}

audio.addEventListener('ended',()=>{const p=playback;if(!p||p.phase!=='audio'||p.paused)return;const step=p.queue[p.i];if(step.wait&&p.settings.pause>0)beginWait(p.settings.pause*1000);else advance()});

audio.addEventListener('error',()=>{if(playback&&audio.getAttribute('src'))playbackError(generation)});

$('play').addEventListener('click',()=>{const settings=settingsFromForm();if(!settings)return;if(settings.method==='cumulative'&&Number($('to').value)-Number($('from').value)+1>20){notice('For cumulative memorisation, choose 20 ayahs or fewer per session.',true);return}const p=formPassage();if(!p)return;setCurrent(p);state.settings=settings;save();const queue=queueFor(p,settings);playback={s:p.s,queue,i:0,settings,phase:'audio',paused:false,remaining:0};$('audio-progress').max=queue.length;$('audio-progress').value=0;startTrack()});

$('pause-play').addEventListener('click',()=>{const p=playback;if(!p)return;if(p.paused){p.paused=false;controls(true);if(p.phase==='wait')beginWait(p.remaining);else{const g=generation;$('play-status').textContent=p.queue[p.i].label+' · '+reciters[p.settings.reciter];audio.play().catch(()=>playbackError(g))}}else{p.paused=true;if(p.phase==='wait'){clearTimeout(timer);p.remaining=Math.max(0,p.deadline-Date.now())}else audio.pause();$('play-status').textContent='Paused';controls(true,true)}});

$('stop-play').addEventListener('click',()=>stopAudio('Session stopped.'));

// Revision uses local calendar dates and self-assessed confidence,
// not automated marking.

function rate(p,status){p.status=status;p.last=dateKey();p.interval=status==='Confident'?Math.min(30,Math.max(3,p.interval?Math.round(p.interval*2):3)):status==='Needs revision'?2:1;p.due=plusDays(p.interval);saved(`Revision saved. Next revision: ${titleDate(p.due)}.`);renderOverview();renderRevision()}

function revisionRow(p){const row=el('div',undefined,'entry'),head=el('div',undefined,'section-head');head.append(el('strong',passageName(p)),el('small',p.category));row.append(head,el('small',`${p.status} · Due ${titleDate(p.due)}${p.due<dateKey()?' (overdue)':''}`),el('small',`${countPassage(p)} / ${p.b-p.a+1} ayahs marked learnt`));const actions=el('div',undefined,'actions');actions.append(button('Practise',()=>openPassage(p),'primary'));for(const status of statuses)actions.append(button(status,()=>rate(p,status)));row.append(actions);const label=el('label','Change revision date'),input=el('input');input.type='date';input.value=p.due;input.addEventListener('change',()=>{if(!validDate(input.value)){input.value=p.due;return}p.due=input.value;saved('Revision date updated.');renderOverview();renderRevision()});label.append(input);row.append(label);return row}

let month=new Date();month.setDate(1);let selectedDay=dateKey();

function renderRevision(){const f=$('revision-filter').value,c=$('revision-category').value,today=dateKey();const list=state.passages.filter(p=>p.due&&(c==='all'||p.category===c)&&(f==='all'||(f==='due'?p.due<=today:p.due>today))).sort((a,b)=>a.due.localeCompare(b.due));const box=$('revision-list');box.replaceChildren();if(!list.length)box.append(el('p','No passages match this view.','empty'));else list.forEach(p=>box.append(revisionRow(p)));renderCalendar()}

for(const id of ['revision-filter','revision-category'])$(id).addEventListener('change',renderRevision);

function renderCalendar(){const box=$('calendar');box.replaceChildren();$('calendar-title').textContent=month.toLocaleDateString('en-GB',{month:'long',year:'numeric'});['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].forEach(d=>box.append(el('span',d,'weekday')));const first=new Date(month.getFullYear(),month.getMonth(),1),count=new Date(month.getFullYear(),month.getMonth()+1,0).getDate(),pad=(first.getDay()+6)%7;for(let i=0;i<pad;i++)box.append(el('span'));for(let i=1;i<=count;i++){const key=dateKey(new Date(month.getFullYear(),month.getMonth(),i));const n=state.passages.filter(p=>p.due===key).length;const b=button(String(i),()=>{selectedDay=key;renderCalendar()},key===dateKey()?'today':'');b.setAttribute('aria-label',`${titleDate(key)}: ${n} passages`);b.setAttribute('aria-pressed',String(selectedDay===key));if(n)b.append(el('small',`${n} due`));box.append(b)}const detail=$('calendar-detail');detail.replaceChildren(el('h3',titleDate(selectedDay)));const due=state.passages.filter(p=>p.due===selectedDay);if(!due.length)detail.append(el('p','No revision scheduled.','empty'));else for(const p of due){const r=el('div',undefined,'entry');r.append(el('strong',passageName(p)),el('small',`${p.category} · ${p.status}`),button('Practise',()=>openPassage(p)));detail.append(r)}}

$('prev-month').addEventListener('click',()=>{month.setMonth(month.getMonth()-1);selectedDay=dateKey(month);renderCalendar()});

$('next-month').addEventListener('click',()=>{month.setMonth(month.getMonth()+1);selectedDay=dateKey(month);renderCalendar()});

function logRow(p){const row=el('div',undefined,'entry'),head=el('div',undefined,'section-head');head.append(el('strong',passageName(p)),el('small',p.category));row.append(head,el('small',`${p.status} · ${countPassage(p)} / ${p.b-p.a+1} learnt · Last practice: ${p.last?titleDate(p.last):'Not yet'}`),el('small',`Next revision: ${titleDate(p.due)}`));const actions=el('div',undefined,'actions');actions.append(button('Open passage',()=>openPassage(p),'primary'),button('Remove passage',()=>{if(!confirm('Remove this passage from your logbook and revision schedule? Ayah memorisation marks will be kept.'))return;if(current()?.id===p.id)resetCurrent();state.passages=state.passages.filter(x=>x.id!==p.id);saved('Passage removed.');renderOverview();renderLogbook()}));row.append(actions);const details=el('details');details.append(el('summary','Edit category, notes & Imam’s feedback'));const cat=el('select');addOptions(cat,categories.map(c=>[c,c]));cat.value=p.category;const status=el('select');addOptions(status,statuses.map(s=>[s,s]));status.value=p.status;const notes=el('textarea'),imam=el('textarea');for(const [field,value] of [[notes,p.notes],[imam,p.imam]]){field.rows=3;field.maxLength=5000;field.value=value;field.dir='auto'}for(const [text,field] of [['Hifz category',cat],['Confidence (self-assessed)',status],['Personal notes',notes],['Imam’s notes (entered by you or your Imam)',imam]]){const l=el('label',text);l.append(field);details.append(l)}details.append(el('small','These notes are private and not independently teacher-verified.'),button('Save logbook entry',()=>{p.category=cat.value;p.status=status.value;p.notes=notes.value;p.imam=imam.value;if(current()?.id===p.id)$('category').value=p.category;saved('Logbook entry updated.');head.lastChild.textContent=p.category;row.children[1].textContent=`${p.status} · ${countPassage(p)} / ${p.b-p.a+1} learnt · Last practice: ${p.last?titleDate(p.last):'Not yet'}`;renderOverview()},'primary'));row.append(details);return row}

function renderLogbook(){const q=$('log-search').value.toLowerCase().trim(),box=$('log-list');box.replaceChildren();const results=state.passages.filter(p=>`${passageName(p)} ${p.category} ${p.notes} ${p.imam} ${surahs[p.s-1].arabic}`.toLowerCase().includes(q)).sort((a,b)=>(b.last||'').localeCompare(a.last||'')||a.s-b.s||a.a-b.a);if(!results.length)box.append(el('p','No passages found. Add a passage in Learn.','empty'));else results.forEach(p=>box.append(logRow(p)));renderCoverage()}

$('log-search').addEventListener('input',renderLogbook);

function renderCoverage(){const box=$('coverage');box.replaceChildren();let learnt=0;for(const s of surahs){const n=marks(s.id).size;learnt+=n;const b=button('',()=>{const p=state.passages.find(x=>x.s===s.id&&x.a===1&&x.b===s.count);if(p){openPassage(p);return}switchTab('learn');$('surah').value=s.id;limits(true);$('from').value=1;$('to').value=s.count;$('category').value=n===s.count?'Manzil':'Sabaq';const p2=formPassage();if(p2)setCurrent(p2)},n===s.count?'complete':'');b.append(el('strong',`${s.id}. ${s.name}`));const bar=el('progress');bar.max=s.count;bar.value=n;b.append(bar,el('small',`${n} / ${s.count} ayahs`));box.append(b)}$('map-summary').textContent=`${learnt.toLocaleString('en-GB')} / ${total.toLocaleString('en-GB')} ayahs learnt`}

$('export').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=el('a');a.href=url;a.download=`sabr-hifz-${dateKey()}.json`;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);notice('Backup created. Store it somewhere private.')});

$('import').addEventListener('click',()=>$('import-file').click());

$('import-file').addEventListener('change',async()=>{const input=$('import-file'),file=input.files[0];input.value='';if(!file)return;try{if(file.size>15*1024*1024)throw Error('Backup is too large.');const imported=cleanState(JSON.parse(await file.text()));if(!confirm(`Restore ${imported.passages.length} passages from this backup? This replaces existing Hifz data on this device.`))return;stopAudio();state=imported;fillGoal();fillSettings();if(current())setCurrent(current());else resetCurrent();saved('Backup restored.');renderOverview();switchTab('logbook')}catch(e){notice(`Import failed: ${e.message||'Invalid backup'}. Existing data was not replaced.`,true)}});

// Initialise with real saved data, never sample progress.

$('surah').value='67';
limits(true);
fillGoal();
fillSettings();

if(current())setCurrent(current());
else renderChecklist();

renderOverview();

if(initialWarning)notice(initialWarning,true);
