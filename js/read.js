'use strict';
const $ = id => document.getElementById(id);
const readLocal=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const writeLocal=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value))}catch{}};
function storedTheme(){try{for(const key of ['sabr-theme','theme','sabrTheme']){const val=localStorage.getItem(key);if(['dark','light'].includes(val))return val;if(['"dark"','"light"'].includes(val))return JSON.parse(val)}}catch{}return 'dark'}
function setTheme(theme){document.documentElement.dataset.theme=theme;$('theme').textContent=theme==='dark'?'◐  Light mode':'◐  Dark mode';try{localStorage.setItem('sabr-theme',theme);localStorage.setItem('theme',theme)}catch{}}
setTheme(storedTheme());$('theme').addEventListener('click',()=>{setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');document.dispatchEvent(new Event('sabr-theme-change'))});
$('menu').addEventListener('click',()=>{const open=$('sidebar').classList.toggle('open');$('menu').setAttribute('aria-expanded',String(open))});
// Chapter names and verse counts are directory metadata, not Quran text.
// Reference: https://quran.com/surahs ; embedded verses always served by Quran.com.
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
let favourites=new Set((()=>{const a=readLocal('sabr-quran-favourites',[]);return Array.isArray(a)?a:[]})()),onlyFav=false,selected=null,first=1;

// Reciter preference uses Quran.com's chapter-reciter IDs.
const reciterSelect=$('reciter');
const reciterIds=new Set(Array.from(reciterSelect.options,option=>option.value));
const defaultReciter='7';
const storedReciter=String(readLocal('sabr-quran-reciter',defaultReciter));
reciterSelect.value=reciterIds.has(storedReciter)?storedReciter:defaultReciter;

function syncReciterControl(){
  const full=Boolean(selected&&$('mode').value==='full');
  reciterSelect.disabled=full;
  $('reciter-note').textContent=full?'Full website mode uses Quran.com’s own reciter settings.':'Preference saved on this device when selected.';
}

reciterSelect.addEventListener('change',()=>{
  if(!reciterIds.has(reciterSelect.value))reciterSelect.value=defaultReciter;
  writeLocal('sabr-quran-reciter',reciterSelect.value);
  if(selected&&$('mode').value==='embed')loadFrame(false,true);
});

const norm=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[أإآ]/g,'ا').replace(/[^\p{L}\p{N}]/gu,'');
const aliases={1:'fatiha fatihah',18:'kahf',36:'yasin yaseen',55:'rahman',67:'mulk',112:'ikhlas',113:'falaq',114:'nas'};

function element(tag,cls,text){
  const e=document.createElement(tag);
  if(cls)e.className=cls;
  if(text!==undefined)e.textContent=text;
  return e;
}

function toggleFavourite(id){
  if(favourites.has(id))favourites.delete(id);
  else favourites.add(id);
  writeLocal('sabr-quran-favourites',[...favourites]);
  if(selected)updateReaderStar();
  else renderDirectory();
}

function renderDirectory(){
  const list=$('surah-list');
  list.replaceChildren();
  const q=norm($('search').value.trim());
  const digits=/^\d+$/.test(q);
  const matches=surahs.filter(s=>(!onlyFav||favourites.has(s.id))&&(!q||(digits?String(s.id)===q:norm(s.name+s.arabic+(aliases[s.id]||'')).includes(q))));
  $('count').textContent=`${matches.length} chapter${matches.length===1?'':'s'}`;
  $('empty').hidden=matches.length>0;

  for(const s of matches){
    const card=element('div','surah-card');
    const open=element('button','surah-link');
    open.type='button';
    const body=element('div');
    body.append(element('strong','',s.name),element('small','',`${s.count} ayahs`));
    const arabic=element('span','arabic',s.arabic);
    arabic.lang='ar';
    arabic.dir='rtl';
    open.append(element('span','number',String(s.id)),body,arabic);
    open.addEventListener('click',()=>openSurah(s.id));

    const star=element('button','star',favourites.has(s.id)?'★':'☆');
    star.type='button';
    star.setAttribute('aria-label',`${favourites.has(s.id)?'Remove favourite':'Favourite'} ${s.name}`);
    star.setAttribute('aria-pressed',String(favourites.has(s.id)));
    star.addEventListener('click',()=>toggleFavourite(s.id));
    card.append(open,star);
    list.append(card);
  }

  const last=readLocal('sabr-quran-last',null);
  const s=surahs[last?.id-1];
  $('continue').hidden=!s;
  if(s)$('continue-name').textContent=`${s.name} · Ayah ${last.first||1}`;
}

function updateReaderStar(){
  const yes=favourites.has(selected.id);
  $('star-reader').textContent=yes?'★ Favourited':'☆ Favourite';
  $('star-reader').setAttribute('aria-pressed',String(yes));
}

function showDirectory(update=true){
  selected=null;
  syncReciterControl();
  $('reader').hidden=true;
  $('directory').hidden=false;
  $('quran-frame').src='about:blank';
  if(update)history.pushState({},'',location.pathname);
  renderDirectory();
  window.scrollTo(0,0);
}

function openSurah(id,ayah=1,update=true){
  const s=surahs[Number(id)-1];
  if(!s)return;
  selected=s;
  first=Math.min(s.count,Math.max(1,Math.floor(Number(ayah)||1)));
  $('directory').hidden=true;
  $('reader').hidden=false;
  $('surah-name').textContent=s.name;
  $('surah-arabic').textContent=s.arabic;
  $('surah-meta').textContent=`Surah ${s.id} · ${s.count} ayahs`;
  $('ayah').max=s.count;
  $('prev-surah').disabled=s.id===1;
  $('next-surah').disabled=s.id===114;
  updateReaderStar();
  loadFrame(update);
  window.scrollTo(0,0);
}

function loadFrame(update=true,freshAudio=false){
  if(!selected)return;

  syncReciterControl();

  const full=$('mode').value==='full',
        end=Math.min(first+9,selected.count),
        base='https://quran.com/';

  $('external').href=base+selected.id+'/'+first;
  $('jump').hidden=full;
  $('range-controls').hidden=full;
  $('ayah').value=first;
  $('prev-range').disabled=first===1;
  $('next-range').disabled=end===selected.count;

  $('range').textContent=full
    ?'Full website preview'
    :`Ayahs ${first}–${end} of ${selected.count}`;

  $('frame-note').textContent=full
    ?'Full-page embedding may be blocked by Quran.com. Use the direct link or switch to Quran.com reader.'
    :'Official Quran.com embed · Arabic, transliteration and recitation.';

  let iframe=$('quran-frame');

  if(freshAudio&&!full){
    const replacement=iframe.cloneNode(false);
    replacement.removeAttribute('src');
    iframe.replaceWith(replacement);
    iframe=replacement;
  }

  if(full){
    iframe.src=base+selected.id;
  }else{
    const params=new URLSearchParams({
      verses:`${selected.id}:${first}${end>first?'-'+end:''}`,
      theme:document.documentElement.dataset.theme,
      mushaf:'kfgqpc_v2',
      locale:'en',
      audio:'true',
      reciter:reciterSelect.value,
      showArabic:'true',
      translations:'57',
      tafsir:'false',
      lessons:'false',
      reflections:'false',
      answers:'false'
    });

    if(freshAudio)params.set('_sabrReload',String(Date.now()));

    iframe.src=base+'embed/v1?'+params.toString();
  }

  writeLocal('sabr-quran-last',{id:selected.id,first});

  if(update){
    const url=new URL(location.href);
    url.searchParams.set('surah',selected.id);
    url.searchParams.set('ayah',first);
    history.pushState({},'',url);
  }
}

$('search').addEventListener('input',renderDirectory);

$('favourites').addEventListener('click',()=>{
  onlyFav=!onlyFav;
  $('favourites').setAttribute('aria-pressed',String(onlyFav));
  renderDirectory();
});

$('resume').addEventListener('click',()=>{
  const r=readLocal('sabr-quran-last',null);
  if(r)openSurah(r.id,r.first);
});

$('back').addEventListener('click',()=>showDirectory());

$('star-reader').addEventListener('click',()=>{
  if(selected)toggleFavourite(selected.id);
});

$('mode').addEventListener('change',()=>loadFrame(false));

$('jump-go').addEventListener('click',()=>{
  if(selected)openSurah(selected.id,$('ayah').value);
});

$('ayah').addEventListener('keydown',e=>{
  if(e.key==='Enter')$('jump-go').click();
});

$('prev-range').addEventListener('click',()=>{
  if(selected)openSurah(selected.id,Math.max(1,first-10));
});

$('next-range').addEventListener('click',()=>{
  if(selected)openSurah(selected.id,Math.min(selected.count,first+10));
});

$('prev-surah').addEventListener('click',()=>{
  if(selected)openSurah(selected.id-1);
});

$('next-surah').addEventListener('click',()=>{
  if(selected)openSurah(selected.id+1);
});

document.addEventListener('sabr-theme-change',()=>{
  if(selected&&$('mode').value==='embed')loadFrame(false);
});

function fromURL(){
  const q=new URLSearchParams(location.search);
  const id=Number(q.get('surah'));

  if(Number.isInteger(id)&&id>=1&&id<=114){
    openSurah(id,q.get('ayah'),false);
  }else{
    showDirectory(false);
  }
}

window.addEventListener('popstate',fromURL);
fromURL();
