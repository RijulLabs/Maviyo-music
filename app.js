// Supabase client: public browser key only. Database access is protected by RLS.
const maviyoSupabaseConfig = window.MAVIYO_SUPABASE_CONFIG;
const maviyoSupabase = (window.supabase && maviyoSupabaseConfig?.url && maviyoSupabaseConfig?.publishableKey)
  ? window.supabase.createClient(maviyoSupabaseConfig.url, maviyoSupabaseConfig.publishableKey)
  : null;
window.maviyoSupabase = maviyoSupabase;
if (!maviyoSupabase) {
  console.warn('Maviyo Music: Supabase client could not be initialized. Check the CDN and supabase-config.js.');
}

const iconPaths = {
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  library: '<path d="M4 5h16M4 10h16M4 15h10M4 20h10"/><path d="m18 15 3 2-3 2z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v4h16v-4"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  'arrow-up-right': '<path d="M7 17 17 7M7 7h10v10"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  play: '<path d="m8 5 12 7-12 7z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5h3v14H8zM15 5h3v14h-3z" fill="currentColor" stroke="none"/>',
  'skip-back': '<path d="M6 5v14M19 5l-10 7 10 7z"/>',
  'skip-forward': '<path d="M18 5v14M5 5l10 7-10 7z"/>',
  shuffle: '<path d="m18 14 4 4-4 4M18 2l4 4-4 4M2 18h2.5a5 5 0 0 0 4-2l7-10a5 5 0 0 1 4-2H22M2 6h2.5a5 5 0 0 1 4 2l1.2 1.7M13 14.3l2.5 3.7a5 5 0 0 0 4 2H22"/>',
  repeat: '<path d="m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  queue: '<path d="M4 6h16M4 11h16M4 16h10M4 21h10"/><path d="m18 16 4 3-4 3z"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3ZM19 14l1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14ZM5 2l.8 2.2L8 5l-2.2.8L5 8l-.8-2.2L2 5l2.2-.8L5 2Z"/>',
  headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14h4v7H5a2 2 0 0 1-2-2zM21 14h-4v7h2a2 2 0 0 0 2-2z"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19a10 10 0 0 1 0-14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  flag: '<path d="M5 21V5m0 0c5-4 9 4 14 0v10c-5 4-9-4-14 0"/>'
};
document.querySelectorAll('[data-icon]').forEach((el) => {
  const name = el.dataset.icon;
  if (iconPaths[name]) el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
});

const tracks = []; // The public catalog is loaded from Supabase; no fake demo recordings.

const viralPhonkTracks = [
 {title:"MONTAGEM ALQUIMIA",artist:"h6itam, n7san7os, Mc Menor Do Alvorada",credits:"Artists / producers: h6itam, n7san7os, Mc Menor Do Alvorada. Label: Black17 Media.",note:"Official release listing credits all three as producers."},
 {title:"MONTAGEM PEGADORA",artist:"Rubikdice, Chilx, WAA",credits:"Artists: Rubikdice, Chilx, WAA."},
 {title:"NO BATIDÃO",artist:"ZXKAI, slxughter",credits:"Artists: ZXKAI, slxughter."},
 {title:"MONTAGEM REBOLA",artist:"ATLXS, DJ FKU",credits:"Artists: ATLXS, DJ FKU."},
 {title:"TAKA LA DENTRO",artist:"SEKIMANE, shonci, Mc Gw",credits:"Artists: SEKIMANE, shonci, Mc Gw."},
 {title:"YALA",artist:"QMIIR, DJ Zarek, Irokz",credits:"Artists: QMIIR, DJ Zarek, Irokz."},
 {title:"MONTAGEM UNKNOWN",artist:"AKXNESHIVA, Avenxir, HamiBeats",credits:"Artists: AKXNESHIVA, Avenxir, HamiBeats."},
 {title:"FUNK SERENO",artist:"ICEDMANE, DYSMANE",credits:"Artists: ICEDMANE, DYSMANE."},
 {title:"MONTAGEM SETHRON",artist:"SASORIIXPP, Zhanbxqq, DJ Javi26",credits:"Artists: SASORIIXPP, Zhanbxqq, DJ Javi26."},
 {title:"MONTAGEM SANTA FE 2",artist:"qaraqshy, DJ B7 o Piranhão",credits:"Artists: qaraqshy, DJ B7 o Piranhão."},
 {title:"MONTAGEM SUPERSONIC",artist:"KHAOS, Jmilton, Mc Jajá",credits:"Artists: KHAOS, Jmilton, Mc Jajá."},
 {title:"MONTAGEM PERIGOSA",artist:"KVRXD, SEKIMANE, DJ Samir",credits:"Artists: KVRXD, SEKIMANE, DJ Samir."},
 {title:"MONTAGEM COMA",artist:"ANDROMEDA, elysian.",credits:"Artists: ANDROMEDA, elysian."},
 {title:"DIA DELÍCIA",artist:"Nakama, ΣP",credits:"Artists: Nakama, ΣP."},
 {title:"MONTAGEM RUGADA",artist:"cape, JXNDRO, Sayfalse",credits:"Artists: cape, JXNDRO, Sayfalse."},
 {title:"MONTAGEM GUERREIRO",artist:"Avenxir, SUNJI",credits:"Artists: Avenxir, SUNJI."},
 {title:"FUNK POWER",artist:"yatashi, LLOYDS PH",credits:"Artists: yatashi, LLOYDS PH."},
 {title:"SEM DEMORA",artist:"DJ Samir, MXXNAVRA, SIXTINAGER",credits:"Artists: DJ Samir, MXXNAVRA, SIXTINAGER."},
 {title:"TIKI TIKI",artist:"QMIIR, SALIMA CHICA",credits:"Artists: QMIIR, SALIMA CHICA."},
 {title:"MONTAGEM ELDER",artist:"DJ Samir, Nulteex, John Bis.T",credits:"Artists: DJ Samir, Nulteex, John Bis.T."},
 {title:"MONTAGEM PENSAR",artist:"Phonknight",credits:"Artist: Phonknight."},
 {title:"POKE POKE",artist:"Phonknight",credits:"Artist: Phonknight."},
 {title:"SLICK BACK FUNK",artist:"Nateki, Scythermane, dearukia",credits:"Artists: Nateki, Scythermane, dearukia."},
 {title:"GOZALO",artist:"Ariis",credits:"Artist: Ariis."},
 {title:"MONTAGEM URANIUM",artist:"ZAYLO",credits:"Artist: ZAYLO."}
];
const viralPhonkPlaylist = {id:"viral-phonk",name:"Viral Phonk",tracks:[],cover:"cover-phonk"};

const curatedPlaylists = [
 {id:"popular-picks",name:"Popular Picks",cover:"cover-popular",tracks:[
  {title:"7 Years",artist:"Lukas Graham",credits:"Performed by Lukas Graham. Songwriters include Lukas Forchhammer, Stefan Forrest, Morten Ristorp and Morten Pilegaard. Produced by Future Animals and Pilo.",url:"https://www.youtube.com/watch?v=LHCob76kigA"},
  {title:"The Nights",artist:"Avicii",credits:"Performed and produced by Avicii. Songwriters include Nicholas Furlong, Jordan Suecof, Arash Pournouri, John Feldmann and Tim Berg.",url:"https://www.youtube.com/watch?v=UtF6Jej8yb4"},
  {title:"See You Again",artist:"Wiz Khalifa feat. Charlie Puth",credits:"Performed by Wiz Khalifa and Charlie Puth. Production credits include Charlie Puth, Andrew Cedar, Kevin Weaver, Mike Caren and DJ Frank E.",url:"https://www.youtube.com/watch?v=RgKAFK5djSk"},
  {title:"Kasari",artist:"Yabesh Thapa",credits:"Written, composed, produced and performed by Yabesh Thapa. Mixed and mastered by Kobid Bazra. Cello: Nishad Shrestha; viola: Supriya Shrestha.",url:"https://www.youtube.com/watch?v=vnHTrxV7TMc",album:"Ghaam Chhaya"},
  {title:"BINDAS",artist:"Jamesy",credits:"Streaming release lists the artist as Jamesy and ℗ DGRECORDS (2026). You mentioned Jamesy Dada; the official listing I found uses Jamesy.",url:"https://music.apple.com/us/album/bindas-single/6821138100"},
  {title:"Dilruba Dilnasheen",artist:"Rito Riba",credits:"Singer and composer: Rito Riba. Lyrics: Siddhant Kaushal. Music production: Tongs Kichu. Backing vocals: Suzanne D’Mello. Saxophone: Harsh Bhavsar. Presented by Play DMF.",url:"https://www.youtube.com/watch?v=Ddm7VUgw5Vw"},
  {title:"Inaam",artist:"Anuv Jain",credits:"Written, sung and composed by Anuv Jain. Produced by Lost Stories.",url:"https://www.youtube.com/watch?v=9fKQJcbd-jY"},
  {title:"Jo Tum Mere Ho",artist:"Anuv Jain",credits:"Written, sung and composed by Anuv Jain. Music production, mixing and mastering by Angad Bahra.",url:"https://www.youtube.com/watch?v=ilNt2bikxDI"},
  {title:"Tu Keh De Toh",artist:"Anuv Jain",credits:"Written, sung and composed by Anuv Jain. Produced by Rishab Joshi; mixed by Rishab Joshi and Mukul Jain.",url:"https://www.youtube.com/watch?v=tOkYukXiG9Q"}
 ]},
{id:"yabesh-ghaamchhaya",name:"Yabesh Thapa — GhaamChhaya",cover:"cover-yabesh-album",albumEmbed:"https://www.youtube-nocookie.com/embed/videoseries?list=OLAK5uy_np4irQUhmYgBbrQCMjvPbDpbxzdb3_DiM",spotifyAlbum:"https://open.spotify.com/album/5HG4L9mvKp4NTyIFDIxFir",officialAlbum:"https://www.ghaamchhaya.com/",tracks:[{title:"Ghaam",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Shital",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Yo Mutu Mero",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Fulbari",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Herai Basai",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Tadha",artist:"Yabesh Thapa feat. Oshin Karki",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Saat Samundra",artist:"Yabesh Thapa feat. Dechen Phinasa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Laijau Hai Timro Ghar",artist:"Yabesh Thapa feat. Bizen",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Sun Chaadi",artist:"Yabesh Thapa feat. Bizen, Bidhan and Zanrix",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Smoothala",artist:"Yabesh Thapa feat. SNJV",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Ekkasi",artist:"Yabesh Thapa feat. pozod",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Bagirana Deu",artist:"Yabesh Thapa feat. Mallika Gurung and SNJV",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Mutu Bhari",artist:"Yabesh Thapa feat. Sneha",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Birami",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"K Hunthyo Hola (Interlude)",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Firfirey",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"GhaamChhaya",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Halkhabar",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Bhanu Kasari Ma",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Bhana Bhana",artist:"Yabesh Thapa feat. Bizen",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Untitled",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Muskuraye",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"24 Ghanta",artist:"Yabesh Thapa feat. Oshin Karki",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Timi Chau Ta Ma Chu",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"},{title:"Chhaya",artist:"Yabesh Thapa",credits:"Yabesh Thapa — GhaamChhaya (ClassX Presentation, 2026).",year:"2026"}]},
{id:"yabesh-singles",name:"Yabesh Thapa — Singles & Classics",cover:"cover-yabesh-singles",albumEmbed:"https://www.youtube-nocookie.com/embed/videoseries?list=UUXR00_5QcEleXwXloTNTv5A",tracks:[
{title:"Kasari",artist:"Yabesh Thapa",credits:"Official Yabesh Thapa release.",url:"https://www.youtube.com/watch?v=vnHTrxV7TMc"},
{title:"Laakhau Hajarau",artist:"Yabesh Thapa",credits:"Official Yabesh Thapa release."},
{title:"Alapatra",artist:"Yabesh Thapa",credits:"Official Yabesh Thapa release.",url:"https://www.youtube.com/watch?v=-0h0NOBfk_k"},
{title:"Aakhale",artist:"Yabesh Thapa x TWK",credits:"Official collaboration."},
{title:"Fewataal",artist:"Yabesh Thapa feat. DONG",credits:"Official collaboration."},
{title:"Prayas",artist:"Yabesh Thapa feat. Pratik Shakya",credits:"Early release."},
{title:"Bahana",artist:"Yabesh Thapa feat. Nixdii",credits:"Official collaboration."},
{title:"Maya Ko Katha",artist:"Yabesh Thapa",credits:"Official collaboration."},
{title:"Sahi Ho",artist:"Yabesh Thapa feat. Bizen",credits:"Official release."},
{title:"Kamal Phool",artist:"Yabesh Thapa",credits:"Official lyric video release."}
]},
 {id:"anuv-singles",name:"Anuv Jain — Singles",cover:"cover-anuv",albumEmbed:"https://www.youtube-nocookie.com/embed/videoseries?list=UUAfUh796DToiY2U3s7X_WTw",tracks:[
  {title:"Baarishein",artist:"Anuv Jain",credits:"Single by Anuv Jain (2016).",year:"2016"},
  {title:"Ocean",artist:"Anuv Jain",credits:"Single by Anuv Jain (2018).",year:"2018"},
  {title:"Riha",artist:"Anuv Jain",credits:"Single by Anuv Jain (2019).",year:"2019"},
  {title:"Maula",artist:"Anuv Jain",credits:"Single by Anuv Jain (2020).",year:"2020"},
  {title:"Alag Aasmaan",artist:"Anuv Jain",credits:"Single by Anuv Jain (2020).",year:"2020"},
  {title:"Mishri",artist:"Anuv Jain",credits:"Single by Anuv Jain (2020).",year:"2020"},
  {title:"Gul",artist:"Anuv Jain",credits:"Single by Anuv Jain (2021).",year:"2021"},
  {title:"Alag Aasmaan (Acoustic)",artist:"Anuv Jain",credits:"Acoustic single/version by Anuv Jain (2021).",year:"2021"},
  {title:"Meri Baaton Mein Tu",artist:"Anuv Jain",credits:"Single by Anuv Jain (2022).",year:"2022"},
  {title:"Mazaak",artist:"Anuv Jain",credits:"Single by Anuv Jain (2022).",year:"2022"},
  {title:"Antariksh",artist:"Anuv Jain",credits:"Single by Anuv Jain (2023).",year:"2023"},
  {title:"Husn",artist:"Anuv Jain",credits:"Single by Anuv Jain (2023).",year:"2023"},
  {title:"Baarishein (Acoustic)",artist:"Anuv Jain",credits:"Acoustic single/version by Anuv Jain (2023).",year:"2023"},
  {title:"Jo Tum Mere Ho",artist:"Anuv Jain",credits:"Written, sung and composed by Anuv Jain; music production by Angad Bahra.",year:"2024",url:"https://www.youtube.com/watch?v=ilNt2bikxDI"},
  {title:"Afsos",artist:"Anuv Jain & AP Dhillon",credits:"Performed by Anuv Jain and AP Dhillon. Production credits include Anuv Jain, AP Dhillon, Luke Maurizio Mauti, Brendan Rogers and Angad Bahra.",year:"2025"},
  {title:"Arz Kiya Hai (Coke Studio Bharat)",artist:"Anuv Jain",credits:"Coke Studio Bharat single/performance by Anuv Jain (2025).",year:"2025"},
  {title:"Inaam",artist:"Anuv Jain",credits:"Written, sung and composed by Anuv Jain; produced by Lost Stories.",year:"2025",url:"https://www.youtube.com/watch?v=9fKQJcbd-jY"},
  {title:"Tu Keh De Toh",artist:"Anuv Jain",credits:"Written, sung and composed by Anuv Jain; produced by Rishab Joshi.",year:"2026",url:"https://www.youtube.com/watch?v=tOkYukXiG9Q"}
 ]},
];

function phonkSearchUrl(track){return "https://music.youtube.com/search?q="+encodeURIComponent(track.title+" "+track.artist);}
function youtubeEmbedFromUrl(url){try{const u=new URL(url);let id=null;if(u.hostname==="youtu.be"||u.hostname.endsWith(".youtu.be"))id=u.pathname.split("/").filter(Boolean).pop();else if(u.pathname.startsWith("/embed/")||u.pathname.startsWith("/shorts/"))id=u.pathname.split("/").filter(Boolean)[1]||null;else id=u.searchParams.get("v");return id&&/^[A-Za-z0-9_-]{11}$/.test(id)?"https://www.youtube.com/embed/"+id+"?autoplay=0&rel=0&playsinline=1":null;}catch{return null;}}
function ensureMusicDetailsDialog(){let d=document.getElementById("phonk-details-dialog");if(!d){d=document.createElement("dialog");d.id="phonk-details-dialog";d.className="modal";d.innerHTML="<form method='dialog'><button class='modal-close' aria-label='Close'>×</button><span class='modal-kicker'>NOW PLAYING</span><h2 id='phonk-detail-title'></h2><p id='phonk-detail-artist'></p><p id='phonk-detail-credits'></p><p id='phonk-detail-note'></p><div class='phonk-player-wrap'><p class='eyebrow'>LISTEN HERE</p><iframe id='phonk-detail-player' title='Music player' width='100%' height='352' style='border:0;border-radius:12px' loading='lazy' allow='autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture' allowfullscreen></iframe></div><a id='phonk-detail-link' class='modal-submit' target='_blank' rel='noopener noreferrer'></a></form>";document.body.append(d);}return d;}
function externalEmbedFromUrl(value){try{const u=new URL(value);const host=u.hostname.toLowerCase();if(host==='open.spotify.com'&&/^\/track\/[A-Za-z0-9]+/.test(u.pathname))return 'https://open.spotify.com/embed/track/'+u.pathname.split('/')[2]+'?utm_source=generator&theme=0';if(host==='youtube.com'||host.endsWith('.youtube.com')||host==='youtu.be')return youtubeEmbedFromUrl(value);return null;}catch{return null;}}
function showEmbeddedTrack(track,embed){const d=ensureMusicDetailsDialog();d.querySelector("#phonk-detail-title").textContent=track.title;d.querySelector("#phonk-detail-artist").textContent=track.artist+(track.album?" · "+track.album:"")+(track.year?" · "+track.year:"");d.querySelector("#phonk-detail-credits").textContent="Credits: "+(track.credits||"Artist credits from the release listing.");const f=d.querySelector("#phonk-detail-player"),playable=embed||youtubeEmbedFromUrl(track.url||track.externalUrl);f.hidden=!playable;if(playable)f.src=playable;else f.removeAttribute("src");d.querySelector("#phonk-detail-note").textContent=playable?"Playback is provided by the official streaming/video service; some services may require their own account or subscription.":"This release does not have an embeddable player here yet. Use the official listening link below.";const a=d.querySelector("#phonk-detail-link");a.href=track.url||track.externalUrl||("https://music.youtube.com/search?q="+encodeURIComponent(track.title+" "+track.artist));a.textContent="Open official listening page ↗";d.showModal();}
function openPhonkDetails(index){const track=viralPhonkTracks[index];if(!track)return;const embed=track.title==="MONTAGEM ALQUIMIA"?"https://www.youtube-nocookie.com/embed/w9diSR548YQ?autoplay=0&rel=0":"https://open.spotify.com/embed/playlist/4MWpwjbZ4i1giVF5l75bqv?utm_source=generator&theme=0";showEmbeddedTrack(track,embed);}
function openCuratedDetails(collectionId,index){const col=curatedPlaylists.find(x=>x.id===collectionId),track=col?.tracks[index];if(!track)return;let embed=youtubeEmbedFromUrl(track.url);if(!embed&&col.id==="yabesh-ghaamchhaya")embed="https://www.youtube.com/embed/videoseries?list=OLAK5uy_np4irQUhmYgBbrQCMjvPbDpbxzdb3_DiM&index="+(index+1);else if(!embed&&col.id==="yabesh-singles")embed="https://www.youtube.com/embed/videoseries?list=UUXR00_5QcEleXwXloTNTv5A";else if(!embed&&col.id==="anuv-singles")embed="https://www.youtube.com/embed/videoseries?list=UUAfUh796DToiY2U3s7X_WTw";showEmbeddedTrack(track,embed);}

// Imported audio is stored in IndexedDB so the library survives page reloads.
const importedTracks = [];
try{localStorage.removeItem('maviyo-external-tracks');}catch{}
const cloudTracks = [];
const cloudArtists = [];
const cloudAlbums = [];
const artistFollows = new Set();
const artistFollowerCounts = new Map();
const DB_NAME='maviyo-audio-library';
function openAudioDB(){return new Promise((resolve,reject)=>{const request=indexedDB.open(DB_NAME,2);request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains('tracks'))db.createObjectStore('tracks',{keyPath:'id'});if(!db.objectStoreNames.contains('downloads'))db.createObjectStore('downloads',{keyPath:'id'});};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});}
const offlineTracks=[];
async function saveOfflineDownload(track,file){if(!(file instanceof Blob)||!file.size)throw new Error('The audio file is empty or invalid.');const db=await openAudioDB();return new Promise((resolve,reject)=>{const tx=db.transaction('downloads','readwrite');tx.objectStore('downloads').put({id:track.id,title:track.title,artist:track.artist,album:track.album,duration:track.duration,image:track.image,audio_path:track.audio_path,rightsConfirmed:true,file,fileSize:file.size,downloadedAt:new Date().toISOString(),downloadStatus:'complete',metadataVersion:2});tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error||new Error('Could not save the download.'));};tx.onabort=()=>{db.close();reject(tx.error||new Error('Download storage transaction was cancelled.'));};});}
async function loadOfflineDownloads(){try{const db=await openAudioDB();const rows=await new Promise((resolve,reject)=>{const req=db.transaction('downloads').objectStore('downloads').getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});db.close();for(const row of rows){if(!row?.id||!(row.file instanceof Blob)||!row.file.size)continue;const existing=offlineTracks.findIndex(item=>item.id===row.id);if(existing>=0&&offlineTracks[existing].audio)URL.revokeObjectURL(offlineTracks[existing].audio);const u=URL.createObjectURL(row.file);const restored={...row,audio:u,offlineAudio:u,offline:true,downloadAllowed:row.rightsConfirmed===true};if(existing>=0)offlineTracks.splice(existing,1,restored);else offlineTracks.push(restored);}}catch(error){console.warn('Could not restore offline downloads:',error);}}
function readMediaDuration(file){return new Promise(resolve=>{const isVideo=file.type==='video/mp4'||/\.mp4$/i.test(file.name||'');const probe=document.createElement(isVideo?'video':'audio'),url=URL.createObjectURL(file);let finished=false;const done=value=>{if(finished)return;finished=true;probe.removeAttribute('src');probe.load?.();URL.revokeObjectURL(url);resolve(Number.isFinite(value)&&value>0?formatTime(value):'0:00');};probe.preload='metadata';probe.onloadedmetadata=()=>done(probe.duration);probe.onerror=()=>done(0);probe.src=url;setTimeout(()=>done(0),7000);});}
async function saveImportedTrack(track,file){const db=await openAudioDB();return new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').put({id:track.id,title:track.title,artist:track.artist,album:track.album,duration:track.duration,file});tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error);};});}
async function loadImportedTracks(){try{const db=await openAudioDB();const rows=await new Promise((resolve,reject)=>{const req=db.transaction('tracks').objectStore('tracks').getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});db.close();for(const row of rows){const duration=row.duration||await readMediaDuration(row.file);importedTracks.push({...row,isVideo:row.file?.type?.startsWith('video/')||/\.mp4$/i.test(row.file?.name||''),duration,audio:URL.createObjectURL(row.file),image:'local-art'});}}catch(error){console.warn('Could not restore local music library',error);}}
async function deleteImportedTrack(id){const track=importedTracks.find(item=>item.id===id);if(!track)return;if(!await confirmInApp('Remove from your library?',`“${track.title}” will be removed from this browser and its saved playlists.`,'Remove track'))return;try{const db=await openAudioDB();await new Promise((resolve,reject)=>{const tx=db.transaction('tracks','readwrite');tx.objectStore('tracks').delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}catch(error){toast('Could not remove this local track.');return;}if(track.audio)URL.revokeObjectURL(track.audio);importedTracks.splice(importedTracks.findIndex(item=>item.id===id),1);liked.delete(id);playlists.forEach(p=>p.tracks=p.tracks.filter(trackId=>trackId!==id));if(currentTrack?.id===id){audio.pause();audio.controls=false;audio.classList.remove('video-active');document.body.classList.remove('video-playing');audio.removeAttribute('src');audio.load();currentTrack=null;document.getElementById('now-title').textContent='Choose a track';document.getElementById('now-artist').textContent='Your next favorite is waiting';document.getElementById('now-cover').innerHTML=icon('music');}queue=allTracks();save();renderView();updateLikeButton();toast('Track removed from your local library.');}
const CATALOG_CACHE_KEY='maviyo-public-catalog-v2';
function restoreCachedCatalog(){try{const cached=JSON.parse(localStorage.getItem(CATALOG_CACHE_KEY)||'[]');if(!Array.isArray(cached)||!cached.length)return;cloudTracks.splice(0,cloudTracks.length,...cached.filter(item=>item&&item.id&&item.title&&item.audio).map(item=>{const saved=offlineTracks.find(row=>row.id===item.id);return {...item,offlineAudio:saved?.offlineAudio||null};}));}catch(error){console.warn('Could not restore cached catalog metadata:',error);}}
function cachePublicCatalog(){try{localStorage.setItem(CATALOG_CACHE_KEY,JSON.stringify(cloudTracks.map(({id,title,artist,artistId,album,albumId,trackNumber,genre,duration,credits,audio_path,cover_path,downloadAllowed,audio,isVideo,image})=>({id,title,artist,artistId,album,albumId,trackNumber,genre,duration,credits,audio_path,cover_path,downloadAllowed,audio,isVideo,image}))));}catch(error){console.warn('Catalog cache could not be updated:',error);}}
const allTracks = () => [...cloudTracks, ...importedTracks, ...offlineTracks.filter(saved=>!cloudTracks.some(track=>track.id===saved.id))];
function makeMoodCover(seed) {
  const key=String(seed||"music").toLowerCase();
  const hash=[...key].reduce((n,ch)=>n+ch.charCodeAt(0),0);
  let bg1="#15232c",bg2="#354f5b",accent="#d6c4a1",glow="#86b9bd",motif="waves";
  if(/yabesh|ghaamchhaya/.test(key)){bg1="#28372a";bg2="#b47d4c";accent="#f4e0b4";glow="#d8a66b";motif="sunset";}
  else if(/phonk|montagem|funk|tiki|yala|batida|slick/.test(key)){bg1="#090914";bg2="#29133d";accent="#f3a0ff";glow="#7629a8";motif="sound";}
  else if(/anuv|baarishein|ocean|riha|maula|alag|mishri|gul|husn|mazaak|antariksh|afsos|inaam|jo tum|tu keh/.test(key)){bg1="#142c3b";bg2="#526f82";accent="#f1d4b1";glow="#9db8c7";motif="moon";}
  else if(/dilruba|dilnasheen|rito|romance|love|single/.test(key)){bg1="#351d35";bg2="#8d405f";accent="#ffe0b5";glow="#d77e9c";motif="bloom";}
  else if(/popular|7 years|nights|see you again|kasari|nostalgia|sunset/.test(key)){bg1="#24201e";bg2="#754b39";accent="#ffe0a0";glow="#d58c4e";motif="sunset";}
  else if(/liked|heart/.test(key)){bg1="#351d35";bg2="#8d405f";accent="#ffe0b5";glow="#d77e9c";motif="heart";}
  const shift=hash%48;
  let art="";
  if(motif==="sound")art=`<g fill="none" stroke="${accent}" stroke-linecap="round"><path d="M45 250h45l20-75 28 150 34-220 35 290 33-245 31 170 28-100 28 30h128" stroke-width="9" opacity=".88"/><circle cx="250" cy="250" r="190" stroke-width="2" opacity=".22"/><circle cx="250" cy="250" r="145" stroke-width="2" opacity=".16"/></g><path d="M0 390 500 90" stroke="${glow}" stroke-width="34" opacity=".28"/>`;
  else if(motif==="moon")art=`<circle cx="${335-shift/3}" cy="155" r="86" fill="${accent}" opacity=".94"/><path d="M0 340Q105 230 210 340T500 300V500H0Z" fill="${glow}" opacity=".58"/><path d="M0 395Q120 300 245 390T500 360V500H0Z" fill="${accent}" opacity=".25"/><g fill="${accent}" opacity=".75"><circle cx="90" cy="105" r="3"/><circle cx="155" cy="70" r="4"/><circle cx="425" cy="245" r="3"/><circle cx="250" cy="105" r="2"/></g>`;
  else if(motif==="bloom"||motif==="heart")art=`<circle cx="250" cy="250" r="155" fill="none" stroke="${accent}" stroke-width="2" opacity=".38"/><circle cx="250" cy="250" r="112" fill="none" stroke="${accent}" stroke-width="1.5" opacity=".3"/><g transform="translate(250 245)" fill="${accent}" opacity=".85"><ellipse cy="-62" rx="33" ry="72"/><ellipse cy="-62" rx="33" ry="72" transform="rotate(60)"/><ellipse cy="-62" rx="33" ry="72" transform="rotate(120)"/><ellipse cy="-62" rx="33" ry="72" transform="rotate(180)"/><ellipse cy="-62" rx="33" ry="72" transform="rotate(240)"/><ellipse cy="-62" rx="33" ry="72" transform="rotate(300)"/><circle r="34" fill="${glow}"/></g><path d="M0 420Q120 330 250 420T500 390" fill="none" stroke="${accent}" stroke-width="3" opacity=".35"/>`;
  else art=`<circle cx="250" cy="260" r="185" fill="${glow}" opacity=".22"/><circle cx="250" cy="260" r="135" fill="none" stroke="${accent}" stroke-width="2" opacity=".42"/><path d="M0 335Q125 230 250 335T500 300V500H0Z" fill="${glow}" opacity=".48"/><circle cx="250" cy="250" r="62" fill="${accent}" opacity=".28"/><path d="M70 420Q250 300 430 420" fill="none" stroke="${accent}" stroke-width="3" opacity=".7"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient><radialGradient id="light"><stop stop-color="${glow}" stop-opacity=".42"/><stop offset="1" stop-color="${glow}" stop-opacity="0"/></radialGradient></defs><rect width="500" height="500" fill="url(#bg)"/><circle cx="${250+shift}" cy="220" r="255" fill="url(#light)"/><g opacity=".94">${art}</g><path d="M22 22h456v456H22z" fill="none" stroke="${accent}" stroke-opacity=".2" stroke-width="2"/><path d="M36 36h428v428H36z" fill="none" stroke="${accent}" stroke-opacity=".09"/></svg>`;
}
const imageUrl = (id) => {
  if(typeof id==='string' && (id.startsWith('http://')||id.startsWith('https://'))) return id;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(makeMoodCover(id))}`;
};const initialPlaylists = [{id:'liked',name:'Liked Songs',tracks:[],cover:'cover-liked'}];
const stored = (key, fallback) => { try { const value=localStorage.getItem(key);return value?JSON.parse(value):fallback; } catch { return fallback; } };
let playlists = stored('maviyo-playlists', initialPlaylists);
let liked = new Set(stored('maviyo-liked', []));
let currentTrack = null, currentView = 'home', queue = allTracks(), queueIndex = 0, shuffled = false, repeatMode = 0, toastTimer, lastVolume = 1;
let recentlyPlayed=(()=>{try{return JSON.parse(localStorage.getItem('maviyo-recently-played')||'[]').filter(id=>typeof id==='string').slice(0,20)}catch{return []}})();
let searchType='All';
let searchGenre='All';
let searchReleaseType='All';
let publishTrackItems=[];
let trackOrderAvailable=false;
let trackOrderChecked=false;
const audio = document.getElementById('audio');
const viewContainer = document.getElementById('view-container');
const toastEl = document.getElementById('toast');

function save() {
  localStorage.setItem('maviyo-playlists', JSON.stringify(playlists));
  localStorage.setItem('maviyo-liked', JSON.stringify([...liked]));
}
function toast(message) {
  toastEl.textContent=message;toastEl.classList.add('show');clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toastEl.classList.remove('show'),2300);
}
let confirmResolver=null;
function confirmInApp(title,message,confirmLabel='Confirm'){
 const dialog=document.getElementById('confirm-dialog');
 if(!dialog)return Promise.resolve(false);
 document.getElementById('confirm-title').textContent=title;
 document.getElementById('confirm-message').textContent=message;
 document.getElementById('confirm-accept').textContent=confirmLabel;
 dialog.showModal();
 return new Promise(resolve=>{confirmResolver=resolve;});
}
function finishConfirm(value){
 const dialog=document.getElementById('confirm-dialog');
 if(dialog?.open)dialog.close();
 if(confirmResolver){const resolve=confirmResolver;confirmResolver=null;resolve(value);}
}
document.getElementById('confirm-cancel')?.addEventListener('click',()=>finishConfirm(false));
document.getElementById('confirm-accept')?.addEventListener('click',()=>finishConfirm(true));
document.getElementById('confirm-dialog')?.addEventListener('cancel',event=>{event.preventDefault();finishConfirm(false);});

const icon = (name) => `<span data-icon="${name}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${iconPaths[name]}</svg></span>`;
function renderPlaylistNav() {
  const count=liked.size;
  document.getElementById('playlist-nav').innerHTML=`<button class="playlist-item liked-playlist-item ${currentView==='playlist:liked'?'active':''}" data-playlist="liked" aria-label="Open Liked Songs, ${count} saved tracks"><span class="liked-playlist-icon">${icon('heart')}</span><span class="liked-playlist-name">Liked Songs</span><span class="liked-playlist-count">${count}</span></button>`;
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g,(char)=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char])); }
function trackCard(track, index) {
  return `<article class="album-card" data-play="${track.id}"><div class="cover-wrap"><img src="${imageUrl(track.image,420)}" alt="" loading="lazy"><button class="cover-play" data-play="${track.id}" aria-label="Play ${escapeHtml(track.title)}">${icon('play')}</button></div><h3>${escapeHtml(track.title)}</h3><p>${escapeHtml(track.artist)} · ${escapeHtml(track.album)}</p>${isMaviyoAdmin()&&cloudTracks.some(item=>item.id===track.id)?`<button class="admin-delete-track" data-admin-delete="${track.id}" type="button">${icon('close')} Remove release</button>`:''}${track.id.startsWith('local-')?`<button class="local-delete-track" data-local-delete="${track.id}" type="button">Remove from library</button>`:''}</article>`;
}
function quickCard(track) {return `<div class="quick-card-wrap"><button class="quick-card" data-play="${track.id}"><img src="${imageUrl(track.image,160)}" alt="" loading="lazy"><span class="quick-title">${escapeHtml(track.title)}</span><span class="quick-play">${icon('play')}</span></button>${isMaviyoAdmin()&&cloudTracks.some(item=>item.id===track.id)?`<button class="admin-delete-track compact" data-admin-delete="${track.id}" type="button">Remove</button>`:''}${track.id.startsWith('local-')?`<button class="local-delete-track compact" data-local-delete="${track.id}" type="button">Remove</button>`:''}</div>`}
function trackRow(track,index,album=true) {
  return `<div class="track-row ${currentTrack?.id===track.id&& !audio.paused?'is-playing':''}" data-play="${track.id}"><span class="row-number">${String(index+1).padStart(2,'0')}</span><img class="row-cover" src="${imageUrl(track.image,120)}" alt="" loading="lazy"><span><span class="row-title">${escapeHtml(track.title)}</span><span class="row-artist">${escapeHtml(track.artist)}</span></span>${album?`<span class="row-album">${escapeHtml(track.album)}</span>`:''}<span class="row-duration">${track.duration}</span>${track.downloadAllowed?(track.offlineAudio?'<button class="row-download is-downloaded" data-download-remove="'+track.id+'" type="button" title="Remove offline download">'+icon('download')+'</button>':'<button class="row-download" data-download="'+track.id+'" type="button" title="Download for offline listening">'+icon('download')+'</button>'):''}<button class="row-like ${liked.has(track.id)?'liked':''}" data-like="${track.id}" aria-label="${liked.has(track.id)?'Unlike':'Like'} ${escapeHtml(track.title)}">${icon('heart')}</button>${track.credits?`<button class="row-report" data-credits="${track.id}" type="button" title="View song credits">Credits</button>`:''}${cloudTracks.some(item=>item.id===track.id)?`<button class="row-report" data-report="${track.id}" aria-label="Report ${escapeHtml(track.title)}" title="Report track">${icon('flag')}</button>`:''}${isMaviyoAdmin()&&cloudTracks.some(item=>item.id===track.id)?`<button class="admin-delete-track" data-admin-delete="${track.id}" type="button" title="Remove this release">${icon('close')}<span>Remove</span></button>`:''}${track.id.startsWith('local-')?`<button class="local-delete-track" data-local-delete="${track.id}" type="button" title="Remove from this library">${icon('close')}<span>Remove</span></button>`:''}<button class="row-more" data-queue-menu="${track.id}" type="button" aria-label="Queue actions for ${escapeHtml(track.title)}" aria-expanded="false" title="Queue actions">${icon('more-horizontal')}</button><div class="track-queue-menu" hidden><button type="button" data-play-next="${track.id}">Play next</button><button type="button" data-queue-add="${track.id}">Add to queue</button></div></div>`;
}
function section(title, content, action='') {return `<section class="section"><div class="section-heading"><div><h2>${title}</h2></div>${action?`<button class="text-link" data-action="${action}">See all <span>→</span></button>`:''}</div>${content}</section>`}
function homeView() {
  const catalog=allTracks();
  const recent=catalog.slice(0,6);
  const featured=catalog.slice(0,5);
  const history=recentlyPlayed.map(id=>catalog.find(track=>track.id===id)).filter(Boolean).slice(0,6);
  const historySection=history.length?section('Recently played',`<div class="section-action-row"><span>Your listening history on this device</span><button type="button" class="text-link" data-clear-recent>Clear history</button></div><div class="quick-grid">${history.map(quickCard).join('')}</div>`,''):'';
  const musicContent=catalog.length
    ? `${historySection}${section('Recently added',`<div class="quick-grid">${recent.map(quickCard).join('')}</div>`,'library')}
       ${section('Explore the catalog',`<div class="album-grid">${featured.map(trackCard).join('')}</div>`,'library')}`
    : `<section class="empty-library-home"><div class="empty-note-icon">${icon('headphones')}</div><p class="eyebrow">YOUR MUSIC STARTS HERE</p><h2>A home for every sound.</h2><p>There are no public releases yet. Upload music you own or have permission to share, and it can appear here for everyone.</p><button class="hero-cta" id="empty-upload">${icon('plus')} Add your first track</button><button class="text-link" id="empty-signin">Sign in to publish music</button></section>`;
  return `<div class="greeting-row"><div><p class="eyebrow">YOUR SOUND, YOUR SPACE</p><h1 class="page-title">Welcome to Maviyo</h1></div><span class="date-label">Music made personal</span></div>
  <section class="hero"><div class="hero-copy"><div class="hero-kicker"><span class="live-dot"></span> YOUR MUSIC, YOUR WAY</div><h2>Find your <em>frequency.</em></h2><p>Discover independent releases and build a collection that feels like yours.</p><button class="hero-cta" data-view="search">Explore music ${icon('arrow')}</button></div><div class="hero-art"><img src="${imageUrl('photo-1493225457124-a3eb161ffa5f',500)}" alt="Music listening artwork"><div class="orbit-card"><img src="${imageUrl('photo-1470225620780-dba8ba36b745',200)}" alt=""><span>your sound, your way</span></div></div></section>
  ${musicContent}
  ${section('Your playlists',`<div class="album-grid library-grid">${[playlists.find(p=>p.id==='liked')||initialPlaylists[0]].map(p=>`<article class="album-card" data-playlist="${p.id}"><div class="cover-wrap"><div class="liked-cover-art library-liked-cover">${icon('heart')}<span class="liked-cover-spark spark-one">♥</span><span class="liked-cover-spark spark-two">✦</span></div><button class="cover-play" data-playlist="${p.id}" aria-label="Open ${escapeHtml(p.name)}">${icon('play')}</button></div><h3>${escapeHtml(p.name)}</h3><p>${liked.size} songs</p></article>`).join('')}</div>`,'library')}`;
}
function searchView(query='') {
  const q=query.trim().toLowerCase();
  const catalog=allTracks();
  const matches=catalog.filter(t=>(!q||`${t.title} ${t.artist} ${t.album} ${t.genre||''} ${t.credits||''}`.toLowerCase().includes(q))&&(searchGenre==='All'||String(t.genre||'').toLowerCase()===searchGenre.toLowerCase())&&(searchReleaseType==='All'||(searchReleaseType==='Albums'?!!t.albumId:!t.albumId)));
  const artists=[...new Map(matches.map(track=>[track.artist.toLowerCase(),track])).values()];
  const albums=[...new Map(matches.map(track=>[`${track.artist.toLowerCase()}::${track.album.toLowerCase()}`,track])).values()];
  const filters=['All','Songs','Artists','Albums'];
  let results='';
  let count=0;
  if(searchType==='Artists'){
    count=artists.length;
    results=artists.length?`<div class="album-grid library-grid">${artists.map(track=>`<article class="album-card" data-artist="${escapeHtml(track.artist)}"><div class="cover-wrap"><img src="${imageUrl(track.image,420)}" alt="" loading="lazy"><button class="cover-play" data-artist="${escapeHtml(track.artist)}" aria-label="Open ${escapeHtml(track.artist)}">${icon('music')}</button></div><h3>${escapeHtml(track.artist)}</h3><p>Artist · ${catalog.filter(t=>t.artist===track.artist).length} tracks</p></article>`).join('')}</div>`:'';
  }else if(searchType==='Albums'){
    const albumRows=cloudAlbums.filter(album=>!q||`${album.title} ${album.artist}`.toLowerCase().includes(q));
    count=albumRows.length;
    results=albumRows.length?`<div class="album-grid library-grid">${albumRows.map(album=>`<article class="album-card" data-album-open="${album.id}"><div class="cover-wrap"><img src="${imageUrl(album.image,420)}" alt="" loading="lazy"><button class="cover-play" data-album-open="${album.id}" aria-label="Open album ${escapeHtml(album.title)}">${icon('play')}</button></div><h3>${escapeHtml(album.title)}</h3><p>${escapeHtml(album.artist)} · ${album.trackCount} tracks</p></article>`).join('')}</div>`:'';
  }else{
    const songs=searchType==='Songs'?matches:matches;
    count=songs.length;
    results=songs.length?`<div class="track-list">${songs.map((t,i)=>trackRow(t,i)).join('')}</div>`:'';
  }
  return `<div class="page-head"><div><p class="eyebrow">${q?'SEARCH RESULTS':'EXPLORE'}</p><h1 class="page-title">${q?`Results for “${escapeHtml(query)}”`:'Find your sound'}</h1></div></div>
  <div class="filter-pills">${filters.map(f=>`<button class="filter-pill ${searchType===f?'active':''}" data-search-type="${f}">${f}</button>`).join('')}</div>
  <div class="search-refiners ${searchType==='Artists'||searchType==='Albums'?'search-refiners-hidden':''}" aria-label="Filter music"><label>GENRE<select data-search-genre aria-label="Filter by genre"><option value="All">All genres</option>${[...new Set(catalog.map(t=>String(t.genre||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b)).map(genre=>`<option value="${escapeHtml(genre)}" ${searchGenre.toLowerCase()===genre.toLowerCase()?'selected':''}>${escapeHtml(genre)}</option>`).join('')}</select></label><label>RELEASE TYPE<select data-search-release-type aria-label="Filter by release type"><option value="All" ${searchReleaseType==='All'?'selected':''}>All releases</option><option value="Singles" ${searchReleaseType==='Singles'?'selected':''}>Singles</option><option value="Albums" ${searchReleaseType==='Albums'?'selected':''}>Album tracks</option></select></label><button type="button" class="search-filter-reset" data-search-filter-reset>Reset</button></div>
  ${!q&&searchType==='All'?`<div class="mix-grid browse-categories"><button class="mix-card" data-search="indie"><span class="mix-art purple">${icon('music')}</span><span class="mix-info"><strong>Indie & alternative</strong><span>Find a new favorite</span></span></button><button class="mix-card" data-search="folk"><span class="mix-art blue">${icon('radio')}</span><span class="mix-info"><strong>Folk & acoustic</strong><span>Explore independent sounds</span></span></button><button class="mix-card" data-search="ambient"><span class="mix-art">${icon('headphones')}</span><span class="mix-info"><strong>Chill & ambient</strong><span>Take it slow</span></span></button></div>`:''}
  <section class="section" style="margin-top:25px"><div class="section-heading"><h2>${count} ${searchType==='Artists'?(count===1?'artist':'artists'):searchType==='Albums'?(count===1?'album':'albums'):(count===1?'track':'tracks')}</h2></div>${results||`<div class="content-empty">${icon('search')}<h3>No ${searchType.toLowerCase()} found</h3><p>Try another name, artist, song, or album.</p></div>`}</section>`;
}
function libraryView(filter='All') {
  const likedTracks=allTracks().filter(t=>liked.has(t.id));
  const offlineList=[...offlineTracks].sort((a,b)=>a.title.localeCompare(b.title));
  if(filter==='Downloads')return '<div class="page-head"><div><p class="eyebrow">LISTEN ANYWHERE</p><h1 class="page-title">Offline downloads</h1><p>'+offlineList.length+' songs saved on this device</p></div></div>'+(offlineList.length?'<div class="track-list">'+offlineList.map((track,index)=>trackRow(track,index)).join('')+'</div>':'<div class="content-empty"><h3>No offline songs yet</h3><p>Use the download icon beside eligible Maviyo releases to save music on this device.</p><button data-view="search">Explore music</button></div>');
  const likedPlaylist=playlists.find(p=>p.id==='liked')||initialPlaylists[0];
  const recentTracks=recentlyPlayed.map(id=>allTracks().find(track=>track.id===id)).filter(Boolean);
  const userId=window.maviyoCurrentUser?.id||'';
  const followedArtists=cloudArtists.filter(artist=>!!userId&&artistFollows.has(artist.id+':'+userId)).sort((a,b)=>a.artist_name.localeCompare(b.artist_name));
  const visible=filter==='Artists'?[]:[likedPlaylist];
  const contents=filter==='Artists'
    ?(followedArtists.length?`<div class="album-grid library-grid">${followedArtists.map(artist=>`<article class="album-card followed-artist-card" data-artist="${escapeHtml(artist.artist_name)}" role="button" tabindex="0" aria-label="Open ${escapeHtml(artist.artist_name)} artist page"><div class="cover-wrap">${artist.avatar_url?`<img src="${imageUrl(artist.avatar_url,420)}" alt="" loading="lazy">`:`<div class="liked-cover-art library-liked-cover">${icon('music')}</div>`}</div><h3>${escapeHtml(artist.artist_name)}</h3><p>${artistFollowerCounts.get(artist.id)||0} followers</p></article>`).join('')}</div>`:`<div class="content-empty">${icon('music')}<h3>${userId?'You haven’t followed any artists yet':'Sign in to see your followed artists'}</h3><p>${userId?'Follow an artist from their profile and they will appear here.':'Sign in, then follow artists to build your own music library.'}</p>${userId?'<button data-view="search">Explore music</button>':'<button type="button" id="open-auth-following">Sign in</button>'}</div>`)
    :filter==='Recent'?(recentTracks.length?section('Recently played',`<div class="track-list">${recentTracks.map((track,index)=>trackRow(track,index)).join('')}</div>`,''):`<div class="content-empty">${icon('clock')}<h3>No recent listening yet</h3><p>Tracks you play will appear here for quick access on this device.</p><button data-view="search">Explore music</button></div>`)
    :`<div class="album-grid library-grid">${visible.map((p)=>`<article class="album-card" data-playlist="${p.id}"><div class="cover-wrap">${p.id==='liked'?'<div class="liked-cover-art library-liked-cover">'+icon('heart')+'</div>':`<img src="${imageUrl(p.cover||'playlist-'+p.name,420)}" alt="" loading="lazy">`}<button class="cover-play" data-playlist="${p.id}" aria-label="Open ${escapeHtml(p.name)}">${icon('play')}</button></div><h3>${escapeHtml(p.name)}</h3><p>${p.id==='liked'?'Playlist':`${p.id==='viral-phonk'?viralPhonkTracks.length:(curatedPlaylists.find(c=>c.id===p.id)?.tracks.length??p.tracks.length)} songs`}</p></article>`).join('')}</div>${likedTracks.length?section('Liked tracks',`<div class="track-list">${likedTracks.slice(0,5).map((t,i)=>trackRow(t,i)).join('')}</div>`,''):`<div class="content-empty" style="margin-top:26px">${icon('heart')}<h3>Your next favorite is out there</h3><p>Tap the heart on any track to save it to your Liked Songs.</p><button data-view="search">Find something to love</button></div>`}`;
  const localAndLinked=[...importedTracks];
  const importedSection=filter==='Artists'||filter==='Recent'?'':section('Your uploaded music',localAndLinked.length?`<div class="track-list">${localAndLinked.map((track,index)=>trackRow(track,index)).join('')}</div>`:`<div class="content-empty"><h3>No uploaded tracks yet</h3><p>Use Add music to upload audio or MP4 files from this device.</p></div>`);
  return `<div class="page-head"><div><p class="eyebrow">YOUR COLLECTION</p><h1 class="page-title">Your Library</h1></div><button class="hero-cta" id="new-playlist-library">${icon('plus')} Create playlist</button></div><div class="filter-pills">${['All','Playlists','Artists','Recent','Downloads'].map(f=>`<button class="filter-pill ${filter===f?'active':''}" data-filter="${f}">${f}</button>`).join('')}</div>${contents}${importedSection}`;
}
function artistView(name){
  const artist=cloudArtists.find(item=>item.artist_name.toLowerCase()===name.toLowerCase());
  const songs=allTracks().filter(track=>track.artist.toLowerCase()===name.toLowerCase());
  const followerCount=artist?artistFollowerCounts.get(artist.id)||0:0;
  const userId=window.maviyoCurrentUser?.id||'';
  const following=!!artist&&!!userId&&artistFollows.has(artist.id+':'+userId);
  const owner=!!artist&&!!userId&&artist.owner_id===userId;
  const avatar=artist?.avatar_url?`<img class="artist-profile-avatar" src="${escapeHtml(artist.avatar_url)}" alt="${escapeHtml(name)} profile image">`:`<div class="playlist-cover artist-avatar-art">${icon('music')}</div>`;
  return `<section class="playlist-hero artist-hero">${avatar}<div class="playlist-hero-copy"><p class="eyebrow">MAVIYO ARTIST</p><h1>${escapeHtml(artist?.artist_name||name)}</h1><p>${songs.length} ${songs.length===1?'release':'releases'} · ${followerCount} ${followerCount===1?'follower':'followers'}</p>${artist?.bio?`<p>${escapeHtml(artist.bio)}</p>`:''}<div class="artist-profile-actions">${artist&&!owner?`<button type="button" class="hero-cta" data-artist-follow="${artist.id}" aria-pressed="${following}">${following?'Following':'Follow artist'}</button>`:''}${owner?`<button type="button" class="text-link" data-artist-edit="${artist.id}">Edit profile</button>`:''}</div></div></section><div class="section-heading"><h2>Music by ${escapeHtml(artist?.artist_name||name)}</h2></div>${songs.length?`<div class="track-list">${songs.map((track,index)=>trackRow(track,index)).join('')}</div>`:`<div class="content-empty"><h3>No releases yet</h3></div>`}`;
}

function openArtistEditor(artistId){
  const artist=cloudArtists.find(item=>item.id===artistId);
  if(!artist||artist.owner_id!==window.maviyoCurrentUser?.id){toast('Only the artist profile owner can edit this profile.');return;}
  document.getElementById('artist-profile-form').dataset.artistId=artist.id;
  document.getElementById('artist-profile-name').value=artist.artist_name||'';
  document.getElementById('artist-profile-bio').value=artist.bio||'';
  document.getElementById('artist-profile-avatar').value='';
  document.getElementById('artist-profile-avatar-name').textContent='Optional · JPG, PNG or WebP · max 5 MB';
  document.getElementById('artist-profile-dialog').showModal();
}
async function saveArtistProfile(event){
  event.preventDefault();
  const form=document.getElementById('artist-profile-form');
  const artist=cloudArtists.find(item=>item.id===form.dataset.artistId);
  if(!artist)return;
  const {data:{session}}=await maviyoSupabase.auth.getSession();
  if(!session||artist.owner_id!==session.user.id){toast('Sign in with the artist account to edit this profile.');return;}
  const artistName=document.getElementById('artist-profile-name').value.trim();
  const bio=document.getElementById('artist-profile-bio').value.trim();
  const file=document.getElementById('artist-profile-avatar').files?.[0]||null;
  if(!artistName){toast('Enter an artist name.');return;}
  if(file&&(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)){toast('Choose a JPG, PNG or WebP image up to 5 MB.');return;}
  const button=document.getElementById('artist-profile-save');
  button.disabled=true;button.textContent='Saving…';
  let uploadedPath=null;
  try{
    let avatarUrl=artist.avatar_url||null;
    if(file){
      const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
      uploadedPath=session.user.id+'/artist-'+artist.id+'-'+crypto.randomUUID()+'-'+safeName;
      const upload=await maviyoSupabase.storage.from('maviyo-covers').upload(uploadedPath,file,{contentType:file.type});
      if(upload.error)throw upload.error;
      avatarUrl=maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(uploadedPath).data.publicUrl;
    }
    const result=await maviyoSupabase.from('artists').update({artist_name:artistName,bio,avatar_url:avatarUrl}).eq('id',artist.id).eq('owner_id',session.user.id).select('id').single();
    if(result.error)throw result.error;
    artist.artist_name=artistName;artist.bio=bio;artist.avatar_url=avatarUrl;
    document.getElementById('artist-profile-dialog').close();
    await loadPublicCatalog();
    navigate('artist:'+encodeURIComponent(artistName));
    toast('Artist profile updated.');
  }catch(error){
    if(uploadedPath)await maviyoSupabase.storage.from('maviyo-covers').remove([uploadedPath]);
    console.warn('Artist profile update failed:',error);
    toast('Could not save artist profile: '+(error.message||'check the Supabase migration and permissions.'));
  }finally{
    button.disabled=false;button.textContent='Save profile';
  }
}
async function toggleArtistFollow(artistId){
  const artist=cloudArtists.find(item=>item.id===artistId);
  if(!artist)return;
  if(!maviyoSupabase){toast('Connect to Maviyo to follow artists.');return;}
  const {data:{session}}=await maviyoSupabase.auth.getSession();
  if(!session){toast('Sign in to follow artists.');openAuthDialog();return;}
  if(artist.owner_id===session.user.id){toast('You already own this artist profile.');return;}
  const key=artist.id+':'+session.user.id;
  const following=artistFollows.has(key);
  const result=following
    ? await maviyoSupabase.from('artist_follows').delete().eq('artist_id',artist.id).eq('follower_id',session.user.id)
    : await maviyoSupabase.from('artist_follows').insert({artist_id:artist.id,follower_id:session.user.id});
  if(result.error){toast('Could not update follow: run supabase/artist-profiles.sql and try again.');return;}
  if(following){artistFollows.delete(key);artistFollowerCounts.set(artist.id,Math.max(0,(artistFollowerCounts.get(artist.id)||1)-1));}
  else{artistFollows.add(key);artistFollowerCounts.set(artist.id,(artistFollowerCounts.get(artist.id)||0)+1);}
  renderView();
}


async function uploadAlbumCover(albumId,file){
 const album=cloudAlbums.find(item=>item.id===albumId);
 if(!album||!maviyoSupabase)return;
 if(!['image/jpeg','image/png','image/webp'].includes(file?.type)||file.size>5*1024*1024){toast('Choose a JPG, PNG or WebP cover up to 5 MB.');return;}
 const {data:{session}}=await maviyoSupabase.auth.getSession();
 if(!session||album.ownerId!==session.user.id){toast('Only the album owner can update its artwork.');return;}
 const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
 const path=session.user.id+'/album-'+album.id+'-'+crypto.randomUUID()+'-'+safeName;
 const upload=await maviyoSupabase.storage.from('maviyo-covers').upload(path,file,{contentType:file.type});
 if(upload.error){toast('Album cover upload failed: '+upload.error.message);return;}
 const update=await maviyoSupabase.from('albums').update({cover_path:path}).eq('id',album.id).eq('artist_id',album.artistId).select('id').maybeSingle();
 if(update.error||!update.data){await maviyoSupabase.storage.from('maviyo-covers').remove([path]);toast('Could not save album artwork.');return;}
 const oldPath=album.coverPath;album.coverPath=path;album.image=maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(path).data.publicUrl;
 if(oldPath&&oldPath.startsWith(session.user.id+'/'))await maviyoSupabase.storage.from('maviyo-covers').remove([oldPath]);
 renderView();toast('Album artwork updated.');
}
function albumView(id){
  const album=cloudAlbums.find(item=>item.id===id);if(!album)return searchView('');
  const songs=allTracks().filter(track=>track.albumId===id).sort((a,b)=>(a.trackNumber||Number.MAX_SAFE_INTEGER)-(b.trackNumber||Number.MAX_SAFE_INTEGER));
  return `<section class="playlist-hero"><img class="playlist-cover" src="${imageUrl(album.image,380)}" alt=""><div class="playlist-hero-copy"><p class="eyebrow">MAVIYO ${escapeHtml(String(album.releaseType||'album').toUpperCase())}</p><h1>${escapeHtml(album.title)}</h1><p>${escapeHtml(album.artist)} · ${songs.length} tracks</p>${album.description?`<p>${escapeHtml(album.description)}</p>`:''}${album.ownerId&&album.ownerId===window.maviyoCurrentUser?.id?'<button type="button" class="text-link" id="edit-album-cover">Edit artwork</button>':''}<button class="playlist-play" id="play-album" aria-label="Play album">${icon('play')}</button></div></section><div class="section-heading"><h2>Tracks</h2></div>${songs.length?`<div class="track-list">${songs.map((track,index)=>trackRow(track,index)).join('')}</div>`:`<div class="content-empty"><h3>No tracks in this album yet</h3></div>`}`;
}
function playlistView(id) {
  const curated=curatedPlaylists.find(item=>item.id===id);
  if(curated){
    const rows=curated.tracks.map((t,i)=>'<div class="track-row curated-track-row" data-curated-details="'+id+'" data-curated-index="'+i+'" role="button" tabindex="0"><span class="row-number">'+String(i+1).padStart(2,"0")+'</span><img class="row-cover" src="'+imageUrl('track-'+t.title,120)+'" alt="" loading="lazy"><span class="row-title">'+escapeHtml(t.title)+'</span><span class="row-artist">'+escapeHtml(t.artist)+'</span><span class="row-duration">Details ↗</span></div>').join("");
    const player=curated.albumEmbed?'<div class="embedded-album-player"><p class="eyebrow">PLAY MUSIC HERE</p><iframe src="'+curated.albumEmbed+'" title="'+escapeHtml(curated.name)+' player" width="100%" height="352" style="border:0;border-radius:12px" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe>'+(curated.officialAlbum?'<p><a class="text-link" href="'+curated.officialAlbum+'" target="_blank" rel="noopener noreferrer">Official album page ↗</a></p>':'')+(curated.spotifyAlbum?'<p><a class="text-link" href="'+curated.spotifyAlbum+'" target="_blank" rel="noopener noreferrer">Open album on Spotify ↗</a></p>':'')+'</div>':'';return '<section class="playlist-hero"><img class="playlist-cover" src="'+imageUrl(curated.cover,380)+'" alt=""><div class="playlist-hero-copy"><p class="eyebrow">CURATED LISTENING</p><h1>'+escapeHtml(curated.name)+'</h1><p>'+curated.tracks.length+' tracks · Play directly below</p></div></section>'+player+'<div class="section-heading"><h2>All tracks</h2></div><div class="track-list">'+rows+'</div>';
  }
  if(id==="viral-phonk"){
    const rows=viralPhonkTracks.map((t,i)=>'<div class="track-row curated-track-row" data-phonk-details="'+i+'" role="button" tabindex="0"><span class="row-number">'+String(i+1).padStart(2,"0")+'</span><img class="row-cover" src="'+imageUrl('phonk-'+t.title,120)+'" alt="" loading="lazy"><span class="row-title">'+escapeHtml(t.title)+'</span><span class="row-album">'+escapeHtml(t.artist)+'</span><span class="row-duration">Details ↗</span></div>').join("");
    return '<section class="playlist-hero"><img class="playlist-cover" src="'+imageUrl(viralPhonkPlaylist.cover,380)+'" alt=""><div class="playlist-hero-copy"><p class="eyebrow">CURATED LISTENING</p><h1>Viral Phonk</h1><p>'+viralPhonkTracks.length+' tracks · Listen here</p></div></section><div class="embedded-album-player"><p class="eyebrow">PLAY PHONK HERE</p><iframe src="https://open.spotify.com/embed/playlist/4MWpwjbZ4i1giVF5l75bqv?utm_source=generator&theme=0" title="Viral Phonk player" width="100%" height="352" style="border:0;border-radius:12px" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" allowfullscreen></iframe></div><div class="section-heading"><h2>All tracks</h2></div><div class="track-list">'+rows+'</div>';
  }
  const playlist=playlists.find(p=>p.id===id);if(!playlist)return homeView();
  const items=allTracks().filter(t=>playlist.tracks.includes(t.id));
  return `<section class="playlist-hero">${id==='liked'?'<div class="playlist-cover liked-cover-art">'+icon('heart')+'</div>':`<img class="playlist-cover" src="${imageUrl(playlist.cover||'playlist-'+playlist.name,380)}" alt="">`}<div class="playlist-hero-copy"><p class="eyebrow">${id==='liked'?'YOUR COLLECTION':'PLAYLIST'}</p><h1>${escapeHtml(playlist.name)}</h1><p>${items.length} songs · Curated for you</p>${id==='liked'?'':`${playlist.ownerId&&playlist.ownerId===window.maviyoCurrentUser?.id?'<button class="text-link" id="edit-playlist-cover">Change cover</button>':''}<button class="text-link" id="share-playlist">${playlist.isPublic?'Copy public link':'Make playlist public'}</button>`}<button class="playlist-play" id="play-playlist" aria-label="Play playlist">${icon('play')}</button></div></section>
  <div class="section-heading"><h2>All tracks</h2><button class="text-link" id="add-tracks">+ Add tracks</button></div>${items.length?`<div class="track-list">${items.map((t,i)=>trackRow(t,i)).join('')}</div>`:`<div class="content-empty">${icon('music')}<h3>This playlist is ready for a soundtrack</h3><p>Add a few tracks to get started.</p><button id="add-tracks-empty">Explore tracks</button></div>`}`;
}
const maviyoSettings=(()=>{try{return {...{autoplay:true,reduceMotion:false,playbackSpeed:1},...JSON.parse(localStorage.getItem('maviyo-settings')||'{}')}}catch{return {autoplay:true,reduceMotion:false,playbackSpeed:1}}})();
function saveMaviyoSettings(){try{localStorage.setItem('maviyo-settings',JSON.stringify(maviyoSettings))}catch{}}
function applyMaviyoSettings(){audio.playbackRate=Number(maviyoSettings.playbackSpeed)||1;document.documentElement.classList.toggle('maviyo-reduce-motion',!!maviyoSettings.reduceMotion)}
let sleepTimerTimeout=null;
let sleepTimerEndsAt=(()=>{try{return Number(localStorage.getItem('maviyo-sleep-timer'))||0}catch{return 0}})();
function clearSleepTimer(showMessage=false){if(sleepTimerTimeout)clearTimeout(sleepTimerTimeout);sleepTimerTimeout=null;sleepTimerEndsAt=0;try{localStorage.removeItem('maviyo-sleep-timer')}catch{}if(showMessage)toast('Sleep timer cancelled.');}
function startSleepTimer(value){clearSleepTimer(false);if(value==='end'){sleepTimerEndsAt=-1;try{localStorage.setItem('maviyo-sleep-timer','-1')}catch{}toast(currentTrack?'Timer set to stop after this track.':'Play a track first, then set the end-of-track timer.');return;}const minutes=Number(value);if(![15,30,45,60,90].includes(minutes)){toast('Choose a valid timer duration.');return;}sleepTimerEndsAt=Date.now()+minutes*60000;try{localStorage.setItem('maviyo-sleep-timer',String(sleepTimerEndsAt))}catch{}scheduleSleepTimer();toast('Sleep timer set for '+minutes+' minutes.');}
function scheduleSleepTimer(){if(sleepTimerTimeout)clearTimeout(sleepTimerTimeout);if(!sleepTimerEndsAt||sleepTimerEndsAt<0)return;const remaining=sleepTimerEndsAt-Date.now();if(remaining<=0){clearSleepTimer(false);audio.pause();toast('Sleep timer finished. Playback paused.');return;}sleepTimerTimeout=setTimeout(()=>{clearSleepTimer(false);audio.pause();toast('Sleep timer finished. Playback paused.');},remaining);}
if(sleepTimerEndsAt>0)scheduleSleepTimer();
function settingsView(){const speeds=[0.75,0.9,1,1.1,1.25,1.5,1.75,2];return `<div class="page-head settings-page-head"><div><p class="eyebrow">MAKE IT YOURS</p><h1 class="page-title">Settings</h1><p>Fine-tune how Maviyo Music looks and plays.</p></div></div><section class="settings-section"><div class="settings-section-title"><span class="settings-icon">♫</span><div><h2>Playback</h2><p>Control your listening experience.</p></div></div><label class="setting-row"><span><strong>Autoplay</strong><small>Continue with the next track when your queue ends.</small></span><input type="checkbox" data-setting="autoplay" ${maviyoSettings.autoplay?'checked':''}></label><label class="setting-row"><span><strong>Playback speed</strong><small>Change the speed of audio and video playback.</small></span><select data-setting="playbackSpeed">${speeds.map(v=>'<option value="'+v+'" '+(Number(maviyoSettings.playbackSpeed)===v?'selected':'')+'>'+(v===1?'Normal (1×)':v+'×')+'</option>').join('')}</select></label><label class="setting-row"><span><strong>Volume memory</strong><small>Your player volume is saved automatically on this device.</small></span><span class="setting-status">Always on</span></label></section><section class="settings-section"><div class="settings-section-title"><span class="settings-icon">◐</span><div><h2>Display</h2><p>Adjust the interface to your device.</p></div></div><label class="setting-row"><span><strong>Reduce motion</strong><small>Minimize animations and transitions.</small></span><input type="checkbox" data-setting="reduceMotion" ${maviyoSettings.reduceMotion?'checked':''}></label></section><section class="settings-section"><div class="settings-section-title"><span class="settings-icon">☾</span><div><h2>Sleep timer</h2><p>Let your music wind down automatically.</p></div></div><div class="sleep-timer-controls"><label for="sleep-timer-choice">STOP PLAYBACK IN</label><div class="sleep-timer-actions"><select id="sleep-timer-choice"><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option><option value="60">1 hour</option><option value="90">1 hour 30 minutes</option><option value="end">At the end of this track</option></select><button type="button" id="sleep-timer-start">Start timer</button><button type="button" id="sleep-timer-cancel" class="sleep-timer-cancel">Cancel</button></div><p class="sleep-timer-note" id="sleep-timer-note">${sleepTimerEndsAt===-1?"Will stop after the current track.":sleepTimerEndsAt>0?"A sleep timer is active on this device.":"Timer runs on this device while Maviyo is open."}</p></div><section class="settings-section"><div class="settings-section-title"><span class="settings-icon">⌘</span><div><h2>Keyboard shortcuts</h2><p>Control playback without leaving your keyboard.</p></div></div><div class="shortcut-grid"><div><span>Play / pause</span><kbd>Space</kbd></div><div><span>Next track</span><kbd>N</kbd></div><div><span>Previous track</span><kbd>P</kbd></div><div><span>Seek 5 seconds</span><kbd>← / →</kbd></div><div><span>Like current track</span><kbd>L</kbd></div><div><span>Search</span><kbd>Ctrl / ⌘ K</kbd></div></div></section></section><section class="settings-section"><div class="settings-section-title"><span class="settings-icon">☁</span><div><h2>Playlist sync</h2><p>Move playlists created while signed out into your cloud library.</p></div></div><div class="setting-row"><span><strong>Sync local playlists</strong><small>Only tracks already published to Maviyo are synced. Private audio files stay on this device.</small></span><button type="button" id="migrate-local-playlists" class="settings-reset">Review and sync</button></div></section><section class="settings-section settings-about"><div><h2>About Maviyo Music</h2><p>Independent music, personal playlists, and a player that keeps your listening simple.</p><small>Some tracks use official third-party embedded players. Their playback and quality controls are managed by those services.</small></div><button class="settings-reset" type="button" data-reset-settings>Reset settings</button></section>`}
function renderView() {
  if(currentView==='home')viewContainer.innerHTML=homeView();
  else if(currentView==='search')viewContainer.innerHTML=searchView(document.getElementById('search-input').value);
  else if(currentView==='library')viewContainer.innerHTML=libraryView();
  else if(currentView==='settings')viewContainer.innerHTML=settingsView();
  else if(currentView==='made')viewContainer.innerHTML=searchView('dream');
  else if(currentView.startsWith('playlist:'))viewContainer.innerHTML=playlistView(currentView.split(':')[1]);
  else if(currentView.startsWith('artist:'))viewContainer.innerHTML=artistView(decodeURIComponent(currentView.slice(7)));
  else if(currentView.startsWith('album:'))viewContainer.innerHTML=albumView(currentView.slice(6));
  renderPlaylistNav();bindViewEvents();
}
function navigate(view) {
  currentView=view;
  document.querySelectorAll('.nav-link').forEach(el=>el.classList.toggle('active',el.dataset.view===view));
  if(view==='search')document.getElementById('search-input').focus();
  renderView();document.querySelector('.main-panel').scrollTop=0;
}
function setQueue(list,startTrack) {
  queue=list.length?[...list]:[];
  queueIndex=Math.max(0,queue.findIndex(t=>t.id===startTrack.id));
}
function updateMediaSession(){
  if(!currentTrack||!('mediaSession' in navigator)||typeof MediaMetadata==='undefined')return;
  try{
    const artwork=imageUrl(currentTrack.image,512);
    navigator.mediaSession.metadata=new MediaMetadata({
      title:currentTrack.title||'Maviyo Music',
      artist:currentTrack.artist||'',
      album:currentTrack.album||'Maviyo Music',
      artwork:artwork?[{src:artwork,sizes:'512x512'}]:[]
    });
    navigator.mediaSession.playbackState=audio.paused?'paused':'playing';
    if(Number.isFinite(audio.duration)&&audio.duration>0&&typeof navigator.mediaSession.setPositionState==='function'){
      navigator.mediaSession.setPositionState({duration:audio.duration,playbackRate:audio.playbackRate||1,position:Math.min(audio.currentTime,audio.duration)});
    }
  }catch(error){console.debug('Media Session update skipped:',error);}
}
let lastNativeProgressSync=0,lastNativeTrackId=null,lastNativePlayingState=null;
function syncNativePlayback(playing,force=false){
  const plugin=window.Capacitor?.Plugins?.MaviyoPlayback;
  if(!plugin||!currentTrack)return;
  const now=Date.now(),trackChanged=currentTrack.id!==lastNativeTrackId,stateChanged=!!playing!==lastNativePlayingState;
  if(playing&&!force&&!trackChanged&&!stateChanged&&now-lastNativeProgressSync<5000)return;
  lastNativeProgressSync=now;lastNativeTrackId=currentTrack.id;lastNativePlayingState=!!playing;
  plugin.update({title:currentTrack.title||'Maviyo Music',artist:currentTrack.artist||'',playing:!!playing,position:Math.round((audio.currentTime||0)*1000),duration:Number.isFinite(audio.duration)?Math.round(audio.duration*1000):0}).catch(error=>console.debug('Native playback notification unavailable:',error));
}
function connectMediaControls(){
  if('mediaSession' in navigator){
    const actions={
      play:()=>{if(audio.paused)togglePlay();},
      pause:()=>{if(!audio.paused)togglePlay();},
      previoustrack:()=>previousTrack(),
      nexttrack:()=>nextTrack(),
      seekbackward:details=>{audio.currentTime=Math.max(0,audio.currentTime-(details.seekOffset||10));updateMediaSession();},
      seekforward:details=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.min(audio.duration,audio.currentTime+(details.seekOffset||10));updateMediaSession();},
      seekto:details=>{if(Number.isFinite(audio.duration)&&Number.isFinite(details.seekTime))audio.currentTime=Math.max(0,Math.min(audio.duration,details.seekTime));updateMediaSession();}
    };
    Object.entries(actions).forEach(([name,handler])=>{try{navigator.mediaSession.setActionHandler(name,handler);}catch{}});
  }
  const plugin=window.Capacitor?.Plugins?.MaviyoPlayback;
  if(plugin?.addListener){
    plugin.addListener('mediaAction',event=>{
      if(event.action==='play'&&audio.paused)togglePlay();
      else if(event.action==='pause'&&!audio.paused)togglePlay();
      else if(event.action==='next')nextTrack();
      else if(event.action==='previous')previousTrack();
      else if(event.action==='seek'&&Number.isFinite(event.position)){audio.currentTime=Math.max(0,Math.min(Number.isFinite(audio.duration)?audio.duration:event.position/1000,event.position/1000));updateMediaSession();syncNativePlayback(!audio.paused,true);}
    }).catch(error=>console.debug('Native media controls not connected:',error));
  }
}
let deferredMaviyoInstall=null;
function setInstallButtonsVisible(visible){
  document.querySelectorAll('[data-install-app]').forEach(button=>{button.hidden=!visible;});
}
window.addEventListener('beforeinstallprompt',event=>{
  if(window.Capacitor?.isNativePlatform?.())return;
  event.preventDefault();
  deferredMaviyoInstall=event;
  setInstallButtonsVisible(true);
});
window.addEventListener('appinstalled',()=>{
  deferredMaviyoInstall=null;
  setInstallButtonsVisible(false);
  toast('Maviyo Music has been installed.');
});
document.addEventListener('click',async event=>{
  const button=event.target.closest('[data-install-app]');
  if(!button)return;
  if(!deferredMaviyoInstall){
    toast('Open your browser menu and choose Install app or Add to Home screen.');
    return;
  }
  deferredMaviyoInstall.prompt();
  await deferredMaviyoInstall.userChoice;
  deferredMaviyoInstall=null;
  setInstallButtonsVisible(false);
});
if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.Capacitor?.isNativePlatform?.()){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(error=>console.warn('Maviyo offline support could not be registered:',error)));
}
function playTrack(track, options={}) {
  if(!track)return;
  recentlyPlayed=[track.id,...recentlyPlayed.filter(id=>id!==track.id)].slice(0,20);
  try{localStorage.setItem('maviyo-recently-played',JSON.stringify(recentlyPlayed));}catch{}
  if(!options.keepQueue)setQueue(allTracks(),track);
  currentTrack=track;audio.controls=!!track.isVideo;audio.classList.toggle('video-active',!!track.isVideo);document.body.classList.toggle('video-playing',!!track.isVideo);audio.src=track.offlineAudio||track.audio;audio.load();audio.play().then(()=>updatePlayer()).catch(()=>{updatePlayer();toast('Unable to play this track right now.');});
  document.getElementById('now-title').textContent=track.title;document.getElementById('now-artist').textContent=track.artist;
  document.getElementById('now-cover').innerHTML=`<img src="${imageUrl(track.image,120)}" alt="">`;
  updateLikeButton();updatePlayer();updateMediaSession();renderView();
}
function togglePlay() {
  if(!currentTrack){const first=allTracks()[0];if(first)playTrack(first);else toast('Add music to start listening.');return}
  if(audio.paused)audio.play().then(updatePlayer).catch(()=>toast('Unable to resume playback.'));else audio.pause();
}
function nextTrack(fromEnded=false) {
  if(!queue.length)return;
  if(fromEnded && repeatMode===2){audio.currentTime=0;audio.play().catch(()=>{});return;}
  if(shuffled && queue.length>1){let next=queueIndex;while(next===queueIndex)next=Math.floor(Math.random()*queue.length);queueIndex=next;}
  else if(queueIndex<queue.length-1)queueIndex++;
  else if(repeatMode===1)queueIndex=0;
  else if(fromEnded && maviyoSettings.autoplay){
    // Autoplay may only recommend tracks that actually exist in the listener's catalogue.
    // Prefer another track by the current artist, then fall back to the remaining catalogue.
    const queuedIds=new Set(queue.map(track=>track.id));
    const candidates=allTracks().filter(track=>track&&track.id&&!queuedIds.has(track.id));
    if(candidates.length){
      const related=currentTrack?.artist?candidates.filter(track=>track.artist===currentTrack.artist):[];
      const pool=related.length?related:candidates;
      const recommendation=pool[Math.floor(Math.random()*pool.length)];
      queue.push(recommendation);
      queueIndex=queue.length-1;
    }else{
      audio.pause();audio.currentTime=0;updatePlayer();return;
    }
  }
  else{audio.pause();audio.currentTime=0;updatePlayer();return;}
  playTrack(queue[queueIndex],{keepQueue:true});
}
function previousTrack() {
  if(audio.currentTime>3){audio.currentTime=0;return}
  queueIndex=Math.max(0,queueIndex-1);if(queue[queueIndex])playTrack(queue[queueIndex],{keepQueue:true});else if(currentTrack)audio.currentTime=0;
}
function updatePlayer() {
  const playing=!audio.paused&&!audio.ended;
  document.getElementById('play-button').innerHTML=icon(playing?'pause':'play');
  document.getElementById('play-button').setAttribute('aria-label',playing?'Pause':'Play');
  if(audio.duration){const progress=audio.currentTime/audio.duration*100;const seek=document.getElementById('seek-bar');seek.value=progress;seek.style.setProperty('--progress',`${progress}%`);document.getElementById('current-time').textContent=formatTime(audio.currentTime);document.getElementById('duration').textContent=formatTime(audio.duration)}
  else{document.getElementById('seek-bar').value=0;document.getElementById('seek-bar').style.setProperty('--progress','0%')}
  document.querySelectorAll('.track-row[data-play]').forEach(row=>row.classList.toggle('is-playing',playing&&row.dataset.play===currentTrack?.id));
}
function formatTime(seconds) {if(!Number.isFinite(seconds))return'0:00';return `${Math.floor(seconds/60)}:${String(Math.floor(seconds%60)).padStart(2,'0')}`}
function updateLikeButton() {document.getElementById('like-current').classList.toggle('liked',!!currentTrack&&liked.has(currentTrack.id));document.getElementById('like-current').innerHTML=icon('heart')}
async function toggleLike(id) {
  const wasLiked=liked.has(id);
  if(wasLiked)liked.delete(id);else liked.add(id);
  const likedPlaylist=playlists.find(p=>p.id==='liked');likedPlaylist.tracks=[...liked];
  save();updateLikeButton();renderView();
  if(maviyoSupabase && cloudTracks.some(track=>track.id===id)){
    const {data:{session}}=await maviyoSupabase.auth.getSession();
    if(!session){toast('Sign in to sync liked songs across devices.');return;}
    const result=wasLiked
      ? await maviyoSupabase.from('liked_songs').delete().eq('user_id',session.user.id).eq('song_id',id)
      : await maviyoSupabase.from('liked_songs').upsert({user_id:session.user.id,song_id:id},{onConflict:'user_id,song_id'});
    if(result.error)toast('Could not sync this like: '+result.error.message);
  }
}
function playPlaylist(id) {
  const playlist=playlists.find(p=>p.id===id);if(!playlist)return;
  const items=allTracks().filter(t=>playlist.tracks.includes(t.id));if(!items.length){navigate('search');toast('Add some tracks to your playlist first.');return}
  setQueue(items,items[0]);playTrack(items[0],{keepQueue:true});
}
function openAddTracks(id) {
  const playlist=playlists.find(p=>p.id===id);if(!playlist)return;
  const options=allTracks().filter(t=>!playlist.tracks.includes(t.id));
  if(!options.length){toast('Every track is already in this playlist.');return}
  document.getElementById('add-track-description').textContent=`Choose songs to add to ${playlist.name}.`;
  document.getElementById('add-track-options').innerHTML=options.map(t=>`<label class="add-track-option"><input type="checkbox" value="${t.id}"><img src="${imageUrl(t.image,120)}" alt=""><span><strong>${escapeHtml(t.title)}</strong><small>${escapeHtml(t.artist)}</small></span></label>`).join('');
  const form=document.getElementById('add-track-form');form.dataset.playlist=id;
  document.getElementById('add-track-dialog').showModal();
}
async function createPlaylist(name,isPublic=false,coverFile=null) {
  const clean=name.trim();if(!clean)return;
  if(playlists.some(p=>p.name.toLowerCase()===clean.toLowerCase())){toast('A playlist with that name already exists.');return}
  if(coverFile&&(!['image/jpeg','image/png','image/webp'].includes(coverFile.type)||coverFile.size>5*1024*1024)){toast('Playlist covers must be JPG, PNG or WebP and 5 MB or smaller.');return;}
  if(!maviyoSupabase&&(isPublic||coverFile)){toast('Connect to Maviyo and sign in to use public sharing or cover uploads.');return;}
  let session=null;
  if(maviyoSupabase){const result=await maviyoSupabase.auth.getSession();session=result.data.session;if((isPublic||coverFile)&&!session){toast('Sign in to create a playlist with cloud sharing or cover art.');openAuthDialog();return;}}
  const id=crypto.randomUUID();
  const playlist={id,name:clean,tracks:[],cover:'photo-1493225457124-a3eb161ffa5f',coverPath:null,isPublic,cloudSynced:!!session,ownerId:session?.user.id||null};
  if(session){const result=await maviyoSupabase.from('playlists').insert({id,owner_id:session.user.id,name:clean,is_public:isPublic});if(result.error){toast('Could not create playlist: '+result.error.message);return;}}
  playlists.push(playlist);
  if(session&&coverFile){const uploaded=await uploadPlaylistCover(id,coverFile,{quiet:true});if(!uploaded)toast('Playlist created, but its cover could not be uploaded.');}
  save();navigate(`playlist:${id}`);
  if(isPublic){const link=location.origin+location.pathname+'?playlist='+encodeURIComponent(id);try{await navigator.clipboard.writeText(link);toast('Public playlist created. Link copied!');}catch{toast('Public playlist created. Use Share playlist to copy its link.');}}
  else toast(`Created ${clean}`);
}
async function uploadPlaylistCover(playlistId,file,{quiet=false}={}){
  const playlist=playlists.find(item=>item.id===playlistId);
  if(!playlist||!maviyoSupabase){if(!quiet)toast('Connect to Maviyo to upload playlist artwork.');return false;}
  if(!['image/jpeg','image/png','image/webp'].includes(file?.type)||file.size>5*1024*1024){if(!quiet)toast('Choose a JPG, PNG or WebP cover up to 5 MB.');return false;}
  const {data:{session}}=await maviyoSupabase.auth.getSession();
  if(!session){if(!quiet)toast('Sign in to upload playlist artwork.');return false;}
  const safeName=file.name.replace(/[^a-zA-Z0-9._-]/g,'_');
  const path=session.user.id+'/playlist-'+playlist.id+'-'+crypto.randomUUID()+'-'+safeName;
  const upload=await maviyoSupabase.storage.from('maviyo-covers').upload(path,file,{contentType:file.type});
  if(upload.error){if(!quiet)toast('Cover upload failed: '+upload.error.message);return false;}
  const update=await maviyoSupabase.from('playlists').update({cover_path:path}).eq('id',playlist.id).eq('owner_id',session.user.id).select('id').maybeSingle();
  if(update.error||!update.data){await maviyoSupabase.storage.from('maviyo-covers').remove([path]);if(!quiet)toast('Could not save playlist cover. Check playlist ownership and Supabase permissions.');return false;}
  const oldPath=playlist.coverPath;
  playlist.coverPath=path;playlist.cover=maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(path).data.publicUrl;playlist.cloudSynced=true;
  if(oldPath&&oldPath.startsWith(session.user.id+'/'))await maviyoSupabase.storage.from('maviyo-covers').remove([oldPath]);
  save();if(!quiet){renderView();toast('Playlist cover updated.');}
  return true;
}
async function migrateLocalPlaylistsToCloud(){
  if(!maviyoSupabase){toast('Connect to Maviyo before syncing playlists.');return;}
  const {data:{session}}=await maviyoSupabase.auth.getSession();
  if(!session){toast('Sign in to sync your playlists.');openAuthDialog();return;}
  const pending=playlists.filter(item=>item.id!=='liked'&&!item.cloudSynced&&!item.shared);
  if(!pending.length){toast('All eligible playlists are already synced.');return;}
  const confirmed=await confirmInApp('Sync local playlists?',pending.length+' playlists will be copied to your Maviyo cloud library. Only tracks already published to Maviyo are synced; private audio files stay on this device.','Sync playlists');
  if(!confirmed)return;
  const ids=pending.map(item=>item.id).filter(id=>/^[0-9a-f-]{36}$/i.test(id));
  const existing=await maviyoSupabase.from('playlists').select('id').eq('owner_id',session.user.id).in('id',ids);
  if(existing.error){toast('Could not check existing cloud playlists: '+existing.error.message);return;}
  const existingIds=new Set((existing.data||[]).map(row=>row.id));
  let synced=0,failed=0;
  for(const playlist of pending){
    try{
      if(!existingIds.has(playlist.id)){
        const created=await maviyoSupabase.from('playlists').insert({id:playlist.id,owner_id:session.user.id,name:playlist.name,is_public:false,cover_path:null});
        if(created.error)throw created.error;
      }
      const cloudIds=playlist.tracks.filter(id=>cloudTracks.some(track=>track.id===id));
      if(cloudIds.length){
        const rows=cloudIds.map(song_id=>({playlist_id:playlist.id,song_id,position:playlist.tracks.indexOf(song_id)}));
        const saved=await maviyoSupabase.from('playlist_songs').upsert(rows,{onConflict:'playlist_id,song_id'});
        if(saved.error)throw saved.error;
      }
      playlist.cloudSynced=true;playlist.ownerId=session.user.id;playlist.isPublic=false;synced++;
    }catch(error){failed++;console.warn('Playlist sync failed for '+playlist.name,error);}
  }
  save();await loadCloudPlaylists();renderView();
  toast(failed?'Synced '+synced+' playlists; '+failed+' need another try.':'Synced '+synced+' playlists to your cloud library.');
}
function showQueue() {
  document.querySelector('.queue-popover')?.remove();
  const el=document.createElement('section');el.className='queue-popover';el.setAttribute('aria-label','Playback queue');
  const current=currentTrack?`<div class="queue-current"><span class="queue-current-label">NOW PLAYING</span><strong>${escapeHtml(currentTrack.title)}</strong><small>${escapeHtml(currentTrack.artist)}</small></div>`:'<p class="queue-empty">Nothing is playing yet.</p>';
  const firstUpcoming=currentTrack?queueIndex+1:Math.max(0,queueIndex);
  const upcoming=queue.slice(firstUpcoming).map((track,offset)=>{
    const index=firstUpcoming+offset;
    return `<div class="queue-entry">
      <button class="queue-item" type="button" data-queue-track="${index}" aria-label="Play ${escapeHtml(track.title)}">
        <img src="${imageUrl(track.image,90)}" alt="">
        <span><strong>${escapeHtml(track.title)}</strong><small>${escapeHtml(track.artist)}</small></span>
        <span class="queue-item-number">${offset+1}</span>
      </button>
      <div class="queue-item-actions">
        <button type="button" data-queue-move="${index}" data-direction="-1" aria-label="Move ${escapeHtml(track.title)} up" title="Move up" ${index===firstUpcoming?'disabled':''}>↑</button>
        <button type="button" data-queue-move="${index}" data-direction="1" aria-label="Move ${escapeHtml(track.title)} down" title="Move down" ${index===queue.length-1?'disabled':''}>↓</button>
        <button type="button" data-queue-remove="${index}" aria-label="Remove ${escapeHtml(track.title)} from queue" title="Remove">×</button>
      </div>
    </div>`;
  }).join('');
  el.innerHTML=`<div class="queue-heading"><div><span class="modal-kicker">YOUR SESSION</span><h3>Playback queue</h3></div><button type="button" class="queue-close" aria-label="Close queue">×</button></div>${current}<div class="queue-subhead"><strong>Up next</strong><button type="button" class="queue-clear" data-clear-queue>Clear queue</button></div><div class="queue-items">${upcoming||'<p class="queue-empty">You’re all caught up.</p>'}</div>`;
  el.querySelector('.queue-close').addEventListener('click',()=>el.remove());
  el.querySelector('[data-clear-queue]').addEventListener('click',()=>{queue=currentTrack?[currentTrack]:[];queueIndex=0;el.remove();toast('Up next has been cleared.');});
  el.querySelectorAll('[data-queue-track]').forEach(row=>row.addEventListener('click',()=>{
    const index=Number(row.dataset.queueTrack);
    if(Number.isInteger(index)&&index>=firstUpcoming&&queue[index]){queueIndex=index;playTrack(queue[index],{keepQueue:true});el.remove();}
  }));
  el.querySelectorAll('[data-queue-move]').forEach(button=>button.addEventListener('click',()=>{
    const from=Number(button.dataset.queueMove),to=from+Number(button.dataset.direction);
    if(!Number.isInteger(from)||from<firstUpcoming||to<firstUpcoming||to<0||to>=queue.length)return;
    [queue[from],queue[to]]=[queue[to],queue[from]];
    showQueue();
  }));
  el.querySelectorAll('[data-queue-remove]').forEach(button=>button.addEventListener('click',()=>{
    const index=Number(button.dataset.queueRemove);
    if(!Number.isInteger(index)||index<firstUpcoming||index>=queue.length)return;
    queue.splice(index,1);
    showQueue();
    toast('Track removed from queue.');
  }));
  document.body.append(el);
}
function queueTrackAction(id,playNext=false) {
  const track=allTracks().find(item=>item.id===id);
  if(!track){toast('This track is no longer available.');return;}
  if(currentTrack?.id===id){toast('This track is already playing.');return;}
  const firstUpcoming=currentTrack?queueIndex+1:Math.max(0,queueIndex);
  const existingIndex=queue.findIndex(item=>item.id===id);
  if(existingIndex>=firstUpcoming){
    if(!playNext){toast('This track is already in your queue.');return;}
    if(existingIndex===firstUpcoming){toast('This track is already next.');return;}
    queue.splice(existingIndex,1);
  }
  if(playNext){queue.splice(currentTrack?queueIndex+1:Math.max(0,queueIndex),0,track);toast('Added to play next.');}
  else{queue.push(track);toast('Added to your queue.');}
}
function bindViewEvents() {
  viewContainer.querySelectorAll('[data-setting]').forEach(control=>control.addEventListener('change',()=>{const key=control.dataset.setting;maviyoSettings[key]=control.type==='checkbox'?control.checked:Number(control.value);saveMaviyoSettings();applyMaviyoSettings();toast('Settings saved.');}));
  viewContainer.querySelector('#sleep-timer-start')?.addEventListener('click',()=>{startSleepTimer(viewContainer.querySelector('#sleep-timer-choice')?.value||'30');const note=viewContainer.querySelector('#sleep-timer-note');if(note)note.textContent=sleepTimerEndsAt===-1?'Will stop after the current track.':'A sleep timer is active on this device.';});
  viewContainer.querySelector('#sleep-timer-cancel')?.addEventListener('click',()=>{clearSleepTimer(true);const note=viewContainer.querySelector('#sleep-timer-note');if(note)note.textContent='No sleep timer is active.';});
  viewContainer.querySelector('[data-reset-settings]')?.addEventListener('click',()=>{Object.assign(maviyoSettings,{autoplay:true,reduceMotion:false,playbackSpeed:1});saveMaviyoSettings();applyMaviyoSettings();renderView();toast('Settings restored to default.');});
  viewContainer.querySelectorAll('[data-clear-recent]').forEach(button=>button.addEventListener('click',()=>{recentlyPlayed=[];try{localStorage.removeItem('maviyo-recently-played')}catch{}renderView();toast('Listening history cleared.');}));
  viewContainer.querySelectorAll('[data-curated-details]').forEach(el=>{const open=()=>openCuratedDetails(el.dataset.curatedDetails,Number(el.dataset.curatedIndex));el.addEventListener('click',open);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});});
  viewContainer.querySelectorAll('[data-phonk-details]').forEach(el=>{const open=()=>openPhonkDetails(Number(el.dataset.phonkDetails));el.addEventListener('click',open);el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();open();}});});
  viewContainer.querySelectorAll('[data-admin-delete]').forEach(el=>el.addEventListener('click',async event=>{event.preventDefault();event.stopPropagation();await deleteCloudTrack(el.dataset.adminDelete);}));
  viewContainer.querySelectorAll('[data-local-delete]').forEach(el=>el.addEventListener('click',async event=>{event.preventDefault();event.stopPropagation();await deleteImportedTrack(el.dataset.localDelete);}));
   viewContainer.querySelectorAll('[data-download]').forEach(el=>el.addEventListener('click',async event=>{event.preventDefault();event.stopPropagation();await downloadTrackForOffline(el.dataset.download,el);}));
   viewContainer.querySelectorAll('[data-download-remove]').forEach(el=>el.addEventListener('click',async event=>{event.preventDefault();event.stopPropagation();await removeOfflineDownload(el.dataset.downloadRemove);}));
  viewContainer.querySelectorAll('[data-play]').forEach(el=>el.addEventListener('click',(event)=>{if(event.target.closest('[data-like],[data-queue-menu],[data-play-next],[data-queue-add]'))return;event.stopPropagation();const item=allTracks().find(t=>t.id===el.dataset.play);if(!item)return;const list=currentView.startsWith('playlist:')?allTracks().filter(t=>playlists.find(p=>p.id===currentView.split(':')[1])?.tracks.includes(t.id)):allTracks();setQueue(list,item);playTrack(item,{keepQueue:true})}));
  viewContainer.querySelectorAll('[data-queue-menu]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();event.stopPropagation();
    const menu=button.parentElement.querySelector('.track-queue-menu');
    const open=!!menu&&menu.hidden;
    viewContainer.querySelectorAll('.track-queue-menu').forEach(item=>item.hidden=true);
    viewContainer.querySelectorAll('[data-queue-menu]').forEach(item=>item.setAttribute('aria-expanded','false'));
    if(menu){menu.hidden=!open;button.setAttribute('aria-expanded',String(open));}
  }));
  viewContainer.querySelectorAll('[data-play-next]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();event.stopPropagation();queueTrackAction(button.dataset.playNext,true);
    button.closest('.track-queue-menu').hidden=true;
    button.closest('.track-row').querySelector('[data-queue-menu]')?.setAttribute('aria-expanded','false');
  }));
  viewContainer.querySelectorAll('[data-queue-add]').forEach(button=>button.addEventListener('click',event=>{
    event.preventDefault();event.stopPropagation();queueTrackAction(button.dataset.queueAdd,false);
    button.closest('.track-queue-menu').hidden=true;
    button.closest('.track-row').querySelector('[data-queue-menu]')?.setAttribute('aria-expanded','false');
  }));
  viewContainer.querySelectorAll('[data-like]').forEach(el=>el.addEventListener('click',(event)=>{event.stopPropagation();toggleLike(el.dataset.like)}));
  viewContainer.querySelectorAll('[data-credits]').forEach(el=>el.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const track=allTracks().find(item=>item.id===el.dataset.credits);if(track)openTrackCredits(track);}));
  viewContainer.querySelectorAll('[data-report]').forEach(el=>el.addEventListener('click',async(event)=>{
    event.preventDefault();event.stopPropagation();
    if(!maviyoSupabase){toast('Reporting is unavailable right now.');return;}
    const {data:{session}}=await maviyoSupabase.auth.getSession();
    if(!session){toast('Sign in to report a release.');document.querySelector('.account-chip')?.click();return;}
    document.getElementById('report-form').reset();
    document.getElementById('report-song-id').value=el.dataset.report;
    document.getElementById('report-dialog').showModal();
  }));
  viewContainer.querySelectorAll('[data-playlist]').forEach(el=>el.addEventListener('click',(event)=>{event.stopPropagation();navigate(`playlist:${el.dataset.playlist}`)}));
  viewContainer.querySelectorAll('[data-album-open]').forEach(el=>el.addEventListener('click',(event)=>{event.stopPropagation();navigate(`album:${el.dataset.albumOpen}`)}));
  viewContainer.querySelector('#play-album')?.addEventListener('click',()=>{const album=cloudAlbums.find(item=>item.id===currentView.slice(6));const list=allTracks().filter(track=>track.albumId===album?.id);if(list.length){setQueue(list,list[0]);playTrack(list[0],{keepQueue:true});}});
  viewContainer.querySelector('#edit-album-cover')?.addEventListener('click',()=>{const input=document.getElementById('album-cover-input');input.dataset.albumId=currentView.slice(6);input.click();});
  viewContainer.querySelectorAll('[data-view]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.view)));
  viewContainer.querySelectorAll('[data-filter]').forEach(el=>el.addEventListener('click',()=>{viewContainer.innerHTML=libraryView(el.dataset.filter);bindViewEvents()}));
  viewContainer.querySelectorAll('[data-search]').forEach(el=>el.addEventListener('click',()=>{searchType='All';document.getElementById('search-input').value=el.dataset.search;navigate('search')}));
  viewContainer.querySelectorAll('[data-search-type]').forEach(el=>el.addEventListener('click',()=>{searchType=el.dataset.searchType;renderView()}));
  viewContainer.querySelector('[data-search-genre]')?.addEventListener('change',el=>{searchGenre=el.target.value;renderView()});
  viewContainer.querySelector('[data-search-release-type]')?.addEventListener('change',el=>{searchReleaseType=el.target.value;renderView()});
  viewContainer.querySelector('[data-search-filter-reset]')?.addEventListener('click',()=>{searchGenre='All';searchReleaseType='All';renderView()});
  viewContainer.querySelector('#open-auth-following')?.addEventListener('click',openAuthDialog);
  viewContainer.querySelectorAll('[data-artist]').forEach(el=>el.addEventListener('click',()=>navigate(`artist:${encodeURIComponent(el.dataset.artist)}`)));
  viewContainer.querySelectorAll('[data-artist][role="button"]').forEach(el=>el.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();navigate(`artist:${encodeURIComponent(el.dataset.artist)}`);}}));
  viewContainer.querySelectorAll('[data-artist-follow]').forEach(el=>el.addEventListener('click',event=>{event.stopPropagation();toggleArtistFollow(el.dataset.artistFollow)}));
  viewContainer.querySelectorAll('[data-artist-edit]').forEach(el=>el.addEventListener('click',event=>{event.stopPropagation();openArtistEditor(el.dataset.artistEdit)}));
  viewContainer.querySelectorAll('[data-action]').forEach(el=>el.addEventListener('click',()=>navigate(el.dataset.action==='library'?'library':'search')));
  viewContainer.querySelector('#play-playlist')?.addEventListener('click',()=>playPlaylist(currentView.split(':')[1]));
  viewContainer.querySelector('#share-playlist')?.addEventListener('click',async()=>{
    const playlist=playlists.find(p=>p.id===currentView.split(':')[1]);if(!playlist)return;
    if(!maviyoSupabase){toast('Supabase is not connected.');return;}
    const {data:{session}}=await maviyoSupabase.auth.getSession();
    if(!session){toast('Sign in to share playlists.');return;}
    const nextPublic=!playlist.isPublic;
    const result=await maviyoSupabase.from('playlists').update({is_public:nextPublic}).eq('id',playlist.id).eq('owner_id',session.user.id);
    if(result.error){toast('Could not update sharing: '+result.error.message);return;}
    playlist.isPublic=nextPublic;save();
    if(nextPublic){const link=location.origin+location.pathname+'?playlist='+encodeURIComponent(playlist.id);try{await navigator.clipboard.writeText(link);toast('Public playlist link copied!');}catch{prompt('Copy your public playlist link:',link);}}
    else toast('Playlist is private again.');
    renderView();
  });
  viewContainer.querySelector('#add-tracks')?.addEventListener('click',()=>openAddTracks(currentView.split(':')[1]));
  viewContainer.querySelector('#add-tracks-empty')?.addEventListener('click',()=>navigate('search'));
  viewContainer.querySelector('#edit-playlist-cover')?.addEventListener('click',()=>{const input=document.getElementById('playlist-cover-input');input.dataset.playlistId=currentView.split(':')[1];input.click();});
  viewContainer.querySelector('#migrate-local-playlists')?.addEventListener('click',migrateLocalPlaylistsToCloud);
  viewContainer.querySelector('#new-playlist-library')?.addEventListener('click',()=>openPlaylistDialog());
  viewContainer.querySelector('#empty-upload')?.addEventListener('click',()=>uploadInput.click());
  viewContainer.querySelector('#empty-signin')?.addEventListener('click',()=>document.querySelector('.account-chip')?.click());
}
function openPlaylistDialog() {const dialog=document.getElementById('playlist-dialog');dialog.showModal();document.getElementById('playlist-name').focus()}
document.querySelectorAll('.nav-link,.brand').forEach(el=>el.addEventListener('click',(event)=>{event.preventDefault();navigate(el.dataset.view)}));
document.getElementById('playlist-nav').addEventListener('click',event=>{const button=event.target.closest('[data-playlist]');if(button)navigate(`playlist:${button.dataset.playlist}`)});
// The old sidebar Create playlist control was removed; the Library button opens this dialog instead.
document.getElementById('playlist-form').addEventListener('submit',async(event)=>{event.preventDefault();const input=document.getElementById('playlist-name'),isPublic=document.getElementById('playlist-public').checked,cover=document.getElementById('playlist-cover-file').files?.[0]||null;const before=playlists.length;await createPlaylist(input.value,isPublic,cover);if(playlists.length>before){input.value='';document.getElementById('playlist-public').checked=false;document.getElementById('playlist-cover-file').value='';document.getElementById('playlist-cover-file-name').textContent='Optional · JPG, PNG or WebP · max 5 MB';document.getElementById('playlist-dialog').close();}});
document.getElementById('add-track-form').addEventListener('submit',async(event)=>{
  event.preventDefault();
  const playlist=playlists.find(p=>p.id===event.currentTarget.dataset.playlist);
  const selected=[...event.currentTarget.querySelectorAll('input[type="checkbox"]:checked')].map(input=>input.value);
  if(!playlist||!selected.length){toast('Select at least one track.');return}
  playlist.tracks.push(...selected);save();
  if(maviyoSupabase && /^[0-9a-f-]{36}$/i.test(playlist.id)){
    const {data:{session}}=await maviyoSupabase.auth.getSession();
    if(session){const cloudIds=selected.filter(id=>cloudTracks.some(track=>track.id===id));if(cloudIds.length){const rows=cloudIds.map((song_id,index)=>({playlist_id:playlist.id,song_id,position:playlist.tracks.indexOf(song_id)+index}));const result=await maviyoSupabase.from('playlist_songs').upsert(rows,{onConflict:'playlist_id,song_id'});if(result.error)toast('Saved locally, but cloud playlist sync failed: '+result.error.message);}}
  }
  document.getElementById('add-track-dialog').close();renderView();
  toast(`Added ${selected.length} ${selected.length===1?'track':'tracks'} to ${playlist.name}`);
});
document.getElementById('playlist-cover-file')?.addEventListener('change',event=>{const file=event.target.files?.[0];document.getElementById('playlist-cover-file-name').textContent=file?file.name:'Optional · JPG, PNG or WebP · max 5 MB';});
document.getElementById('playlist-cover-input')?.addEventListener('change',async event=>{const file=event.target.files?.[0],id=event.target.dataset.playlistId;if(file&&id)await uploadPlaylistCover(id,file);event.target.value='';});
document.getElementById('album-cover-input')?.addEventListener('change',async event=>{const file=event.target.files?.[0],id=event.target.dataset.albumId;if(file&&id)await uploadAlbumCover(id,file);event.target.value='';});
document.getElementById('search-input').addEventListener('input',()=>{if(currentView!=='search')navigate('search');else renderView()});
document.getElementById('search-input').addEventListener('keydown',(event)=>{if(event.key==='Escape'){event.target.value='';navigate('home')}});
document.addEventListener('keydown',(event)=>{const tag=document.activeElement?.tagName||'';const typing=['INPUT','TEXTAREA','SELECT'].includes(tag)||document.activeElement?.isContentEditable;if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k'){event.preventDefault();navigate('search');return;}if(typing)return;if(event.code==='Space'&&tag!=='BUTTON'){event.preventDefault();togglePlay();return;}if(event.key==='ArrowRight'&&currentTrack&&audio.duration){audio.currentTime=Math.min(audio.duration,audio.currentTime+5);return;}if(event.key==='ArrowLeft'&&currentTrack){audio.currentTime=Math.max(0,audio.currentTime-5);return;}if(event.key.toLowerCase()==='n'){nextTrack();return;}if(event.key.toLowerCase()==='p'){previousTrack();return;}if(event.key.toLowerCase()==='l'&&currentTrack){toggleLike(currentTrack.id);return;}if(event.key==='?'){toast('Shortcuts: Space play/pause · N next · P previous · ←/→ seek 5s · L like · Ctrl/⌘ K search');}});
document.getElementById('play-button').addEventListener('click',togglePlay);
document.getElementById('next-button').addEventListener('click',nextTrack);
document.getElementById('previous-button').addEventListener('click',previousTrack);
document.getElementById('shuffle-button').addEventListener('click',event=>{shuffled=!shuffled;event.currentTarget.classList.toggle('selected',shuffled);toast(shuffled?'Shuffle on':'Shuffle off')});
function updateRepeatControl(){
 const button=document.getElementById('repeat-button');
 if(!button)return;
 const labels=['Repeat off','Repeat all','Repeat one'];
 button.classList.toggle('selected',repeatMode!==0);
 button.classList.toggle('repeat-one',repeatMode===2);
 button.setAttribute('aria-label',labels[repeatMode]);
 button.setAttribute('aria-pressed',String(repeatMode!==0));
 button.title=labels[repeatMode];
 button.dataset.repeatMode=String(repeatMode);
}
document.getElementById('repeat-button').addEventListener('click',()=>{
 repeatMode=(repeatMode+1)%3;
 updateRepeatControl();
 toast(['Repeat off','Repeat all','Repeat one'][repeatMode]);
});
updateRepeatControl();
document.getElementById('like-current').addEventListener('click',()=>currentTrack&&toggleLike(currentTrack.id));
document.getElementById('seek-bar').addEventListener('input',event=>{if(audio.duration){audio.currentTime=audio.duration*event.target.value/100;event.target.style.setProperty('--progress',`${event.target.value}%`)}});
document.getElementById('seek-bar').addEventListener('change',updatePlayer);
document.getElementById('volume-bar').addEventListener('input',event=>{const level=Math.max(0,Math.min(100,Number(event.target.value)));audio.volume=level/100;localStorage.setItem('maviyo-volume',String(level));event.target.style.setProperty('--progress',`${level}%`);event.target.title=`Player volume: ${level}%`;});
document.getElementById('queue-button').addEventListener('click',showQueue);
document.getElementById('go-back').addEventListener('click',()=>navigate('home'));
document.getElementById('go-forward').addEventListener('click',()=>navigate('library'));
const savedVolume=Math.max(0,Math.min(100,Number(localStorage.getItem('maviyo-volume')??100)));audio.volume=savedVolume/100;applyMaviyoSettings();document.getElementById('volume-bar').value=savedVolume;document.getElementById('volume-bar').style.setProperty('--progress',`${savedVolume}%`);audio.addEventListener('timeupdate',updatePlayer);
audio.addEventListener('timeupdate',()=>{if(!audio.paused)syncNativePlayback(true);});
audio.addEventListener('seeked',()=>syncNativePlayback(!audio.paused,true));audio.addEventListener('loadedmetadata',()=>{updatePlayer();updateMediaSession()});audio.addEventListener('durationchange',updateMediaSession);audio.addEventListener('seeked',updateMediaSession);audio.addEventListener('play',()=>{updatePlayer();updateMediaSession();syncNativePlayback(true)});audio.addEventListener('pause',()=>{updatePlayer();updateMediaSession();if(currentTrack)syncNativePlayback(false)});audio.addEventListener('ended',()=>{if(sleepTimerEndsAt===-1){clearSleepTimer(false);audio.pause();toast('Sleep timer finished. Good night.');return;}nextTrack(true)});
audio.addEventListener('error',()=>{if(currentTrack)toast('This audio file could not be loaded. Try another release.');});

const uploadInput=document.getElementById('audio-upload');
document.getElementById('upload-trigger')?.addEventListener('click',()=>uploadInput.click());
document.getElementById('publish-trigger')?.addEventListener('click',publishRelease);
uploadInput?.addEventListener('change',async event=>{
  const files=[...event.target.files].filter(file=>file.type.startsWith('audio/')||file.type==='video/mp4'||/\.(mp3|m4a|wav|ogg|flac|aac|mp4)$/i.test(file.name));
  if(!files.length){toast('Choose a folder containing audio files.');return;}
  let added=0;
  for(const file of files){
    const id=`local-${crypto.randomUUID?crypto.randomUUID():Date.now()+'-'+Math.random().toString(36).slice(2)}`;
    const cleanName=file.name.split(/[\\/]/).pop();
    const title=cleanName.replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim()||'Untitled track';
    const duration=await readMediaDuration(file);
    const track={id,title,artist:'Your uploads',album:file.webkitRelativePath?.split('/').slice(-2,-1)[0]||'Local music',duration,isVideo:file.type==='video/mp4'||/\.mp4$/i.test(file.name),audio:URL.createObjectURL(file),image:'local-art'};
    try{await saveImportedTrack(track,file);importedTracks.push(track);added++;}catch(error){console.error(error);}
  }
  queue=allTracks();renderView();toast(`Imported ${added} of ${files.length} tracks. Your library is saved in this browser.`);event.target.value='';
});
document.querySelector('.profile-button')?.addEventListener('click',()=>document.querySelector('.account-chip')?.click());
let maviyoAuthMode='signin';
function setAuthMode(mode){
 maviyoAuthMode=mode;
 const signup=mode==='signup',recovery=mode==='recovery',username=document.getElementById('auth-username-wrap'),password=document.getElementById('auth-password'),forgot=document.getElementById('auth-forgot'),magicLink=document.getElementById('auth-magic-link');
 document.querySelectorAll('[data-auth-mode]').forEach(button=>button.classList.toggle('active',button.dataset.authMode===mode));
 username.hidden=!signup;document.getElementById('auth-username').required=signup;
 document.getElementById('auth-email-wrap').hidden=recovery;document.getElementById('auth-email').required=!recovery;
 document.getElementById('auth-tabs').hidden=recovery;password.autocomplete=signup||recovery?'new-password':'current-password';
 password.placeholder=recovery?'Enter your new password':'At least 8 characters';forgot.hidden=signup||recovery;magicLink.hidden=signup||recovery;
 const message=document.getElementById('auth-form-message');message.hidden=true;message.textContent='';
 document.getElementById('auth-submit').innerHTML=(signup?'Create account':recovery?'Update password':'Sign in')+' '+icon('arrow');
 document.getElementById('auth-dialog-title').textContent=recovery?'Choose a new password':signup?'Join Maviyo':'Welcome back';
 document.getElementById('auth-dialog-copy').textContent=recovery?'Choose a strong password for your Maviyo account.':signup?'Create your account and keep your music close.':'Sign in to your music, playlists and releases.';
}
function showAuthMessage(message,kind='error'){
 const box=document.getElementById('auth-form-message');
 if(!box)return;
 box.textContent=message;
 box.dataset.kind=kind;
 box.hidden=false;
}
function openAuthDialog(){
 const dialog=document.getElementById('auth-dialog'),user=window.maviyoCurrentUser,signedIn=!!user;
 const form=document.getElementById('auth-form'),tabs=document.getElementById('auth-tabs');
 document.getElementById('auth-dialog-title').textContent=signedIn?'Your Maviyo account':'Welcome to Maviyo';
 document.getElementById('auth-dialog-copy').textContent=signedIn?'You are signed in and your library is syncing.':'Sign in or create an account to sync your music.';
 form.hidden=signedIn;tabs.hidden=signedIn;
 document.getElementById('account-summary').hidden=!signedIn;
 document.getElementById('account-summary-email').textContent=user?.email||'';
 document.getElementById('account-summary-role').textContent=isMaviyoAdmin(user)?'Administrator':'Listener account';
 document.getElementById('admin-access-note').hidden=!isMaviyoAdmin(user);
 document.getElementById('auth-signout').hidden=!signedIn;
 document.getElementById('auth-success').hidden=true;
 document.getElementById('auth-email').value='';document.getElementById('auth-password').value='';document.getElementById('auth-username').value='';
 setAuthMode('signin');
 if(signedIn){form.hidden=true;tabs.hidden=true;}
 dialog.showModal();
}
document.querySelectorAll('[data-auth-mode]').forEach(button=>button.addEventListener('click',()=>setAuthMode(button.dataset.authMode)));
document.querySelector('.account-chip')?.addEventListener('click',async()=>{
 if(!maviyoSupabase){toast('Supabase is not connected.');return;}
 const {data:{session}}=await maviyoSupabase.auth.getSession();window.maviyoCurrentUser=session?.user||null;openAuthDialog();
});
document.getElementById('auth-password-toggle')?.addEventListener('click',()=>{
 const input=document.getElementById('auth-password'),button=document.getElementById('auth-password-toggle');
 input.type=input.type==='password'?'text':'password';button.textContent=input.type==='password'?'Show':'Hide';
 button.setAttribute('aria-label',input.type==='password'?'Show password':'Hide password');
});
document.getElementById('auth-forgot')?.addEventListener('click',async()=>{
 const email=document.getElementById('auth-email').value.trim();
 if(!email){toast('Enter your email address first.');document.getElementById('auth-email').focus();return;}
 const button=document.getElementById('auth-forgot');button.disabled=true;button.textContent='Sending reset email…';
 const {error}=await maviyoSupabase.auth.resetPasswordForEmail(email,{redirectTo:'https://rijullabs.github.io/Maviyo-music/'});
 button.disabled=false;button.textContent='Forgot password?';
 if(error){toast(error.message);return;}
 document.getElementById('auth-form').hidden=true;document.getElementById('auth-success').hidden=false;
 document.getElementById('auth-success-title').textContent='Check your email';
 document.getElementById('auth-success-copy').textContent='If an account exists for '+email+', you will receive a password reset link.';
});
document.getElementById('auth-form')?.addEventListener('submit',async event=>{
 event.preventDefault();
 if(!maviyoSupabase){showAuthMessage('Maviyo could not connect to its account service. Check your internet connection and reload the app.');return;}
 const email=document.getElementById('auth-email').value.trim(),password=document.getElementById('auth-password').value,submit=document.getElementById('auth-submit'),signup=maviyoAuthMode==='signup',recovery=maviyoAuthMode==='recovery',username=document.getElementById('auth-username').value.trim();
 if(signup&&!/^[a-zA-Z0-9_]{3,24}$/.test(username)){showAuthMessage('Username must be 3–24 characters using letters, numbers or _.');return;}
 if(!email){showAuthMessage('Enter your email address.');document.getElementById('auth-email').focus();return;}
 if(password.length<8){showAuthMessage('Your password must contain at least 8 characters.');document.getElementById('auth-password').focus();return;}
 const message=document.getElementById('auth-form-message');message.hidden=true;message.textContent='';
 submit.disabled=true;submit.textContent=recovery?'Updating password…':signup?'Creating account…':'Signing in…';
 let result;
 try{
  result=recovery
   ?await maviyoSupabase.auth.updateUser({password})
   :signup
    ?await maviyoSupabase.auth.signUp({email,password,options:{data:{username,name:username},emailRedirectTo:'https://rijullabs.github.io/Maviyo-music/'}})
    :await maviyoSupabase.auth.signInWithPassword({email,password});
 }catch(error){result={error};}
 submit.disabled=false;submit.innerHTML=(recovery?'Update password':signup?'Create account':'Sign in')+' '+icon('arrow');
 if(result.error){
  const raw=result.error.message||'Unknown account error.';
  const lower=raw.toLowerCase();
  const friendly=lower.includes('invalid login credentials')
   ?'Email or password did not match. Check both, or use “Email me a sign-in link” if your account was created for passwordless email sign-in.'
   :lower.includes('email not confirmed')
    ?'Your email address is not verified yet. Open the confirmation email sent by Maviyo, then sign in again.'
    :lower.includes('fetch')||lower.includes('network')
     ?'Maviyo could not reach Supabase. Check your internet connection and try again.'
     :raw;
  showAuthMessage(friendly+' ('+raw+')');
  return;
 }
 if(recovery){document.getElementById('auth-dialog').close();toast('Your password has been updated.');return;}
 if(signup&&!result.data.session){
  document.getElementById('auth-form').hidden=true;document.getElementById('auth-success').hidden=false;
  document.getElementById('auth-success-title').textContent='Verify your email';
  document.getElementById('auth-success-copy').textContent='A confirmation email should arrive at '+email+'. Open it to activate your account, then return and sign in. Check spam if it does not appear; email delivery must be enabled in Supabase.';
 }else if(!result.data.session){
  showAuthMessage('Supabase did not return an active session. Your email may need verification first. Check your inbox and then try again.');
 }else{
  window.maviyoCurrentUser=result.data.session.user;updateAccountLabel(window.maviyoCurrentUser);
  document.getElementById('auth-dialog').close();renderView();toast(signup?'Welcome to Maviyo!':'Welcome back!');
 }
});
document.getElementById('auth-magic-link')?.addEventListener('click',async()=>{
 if(!maviyoSupabase){showAuthMessage('Maviyo could not connect to its account service. Check your internet connection and reload the app.');return;}
 const email=document.getElementById('auth-email').value.trim(),button=document.getElementById('auth-magic-link');
 if(!email){showAuthMessage('Enter your email address first.');document.getElementById('auth-email').focus();return;}
 button.disabled=true;button.textContent='Sending sign-in link…';
 const message=document.getElementById('auth-form-message');message.hidden=true;message.textContent='';
 let result;
 try{
  result=await maviyoSupabase.auth.signInWithOtp({email,options:{shouldCreateUser:false,emailRedirectTo:'https://rijullabs.github.io/Maviyo-music/'}});
 }catch(error){result={error};}
 button.disabled=false;button.textContent='Email me a sign-in link';
 if(result.error){showAuthMessage(result.error.message||'Could not send a sign-in link.');return;}
 document.getElementById('auth-form').hidden=true;document.getElementById('auth-success').hidden=false;
 document.getElementById('auth-success-title').textContent='Check your email';
 document.getElementById('auth-success-copy').textContent='A secure sign-in link was requested for '+email+'. Open it in your browser to sign in to Maviyo. In the installed Android app, password sign-in is still the direct method.';
});
document.getElementById('report-form')?.addEventListener('submit',async event=>{
 event.preventDefault();if(!maviyoSupabase)return;
 const {data:{session}}=await maviyoSupabase.auth.getSession();if(!session){document.getElementById('report-dialog').close();openAuthDialog();toast('Please sign in again to submit your report.');return;}
 const form=event.currentTarget,button=document.getElementById('report-submit'),songId=document.getElementById('report-song-id').value,reason=document.getElementById('report-reason').value,details=document.getElementById('report-details').value.trim();
 if(!songId||!reason){toast('Choose a reason for the report.');return;}
 button.disabled=true;button.textContent='Sending report…';
 const result=await maviyoSupabase.from('content_reports').insert({reporter_id:session.user.id,song_id:songId,reason,details:details||null});
 button.disabled=false;button.textContent='Submit report';
 if(result.error){toast('Could not submit report: '+result.error.message);return;}
 document.getElementById('report-dialog').close();form.reset();toast('Report sent to the Maviyo moderation team.');
});
document.getElementById('auth-signout')?.addEventListener('click',async()=>{
 const result=await maviyoSupabase.auth.signOut();if(result.error){toast(result.error.message);return;}
 window.maviyoCurrentUser=null;updateAccountLabel(null);document.getElementById('auth-dialog').close();renderView();toast('You have logged out.');
});
document.getElementById('auth-close')?.addEventListener('click',()=>document.getElementById('auth-dialog').close());
document.getElementById('auth-success-close')?.addEventListener('click',()=>document.getElementById('auth-dialog').close());
document.querySelector('.expand-button')?.addEventListener('click',()=>{
  if(!currentTrack){toast('Play a track to open the player.');return;}
  const overlay=document.createElement('div');
  overlay.className='now-playing-overlay';
  overlay.innerHTML=`<button class="overlay-close" aria-label="Close">×</button><img src="${imageUrl(currentTrack.image,500)}" alt=""><p>NOW PLAYING</p><h2>${escapeHtml(currentTrack.title)}</h2><span>${escapeHtml(currentTrack.artist)}</span>`;
  overlay.querySelector('button').addEventListener('click',()=>overlay.remove());
  overlay.addEventListener('click',e=>{if(e.target===overlay)overlay.remove()});
  document.body.append(overlay);
});


function renderPublishTrackList(files){
  if(Array.isArray(files))publishTrackItems=files.map(file=>({file,title:file.name.split(/[\\/]/).pop().replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim()}));
  const list=document.getElementById('publish-track-list');if(!list)return;
  list.hidden=!publishTrackItems.length;
  list.innerHTML=publishTrackItems.map((item,index)=>'<div class="publish-track-item"><span class="publish-track-number">'+String(index+1).padStart(2,'0')+'</span><input type="text" maxlength="120" data-publish-track-title="'+index+'" value="'+escapeHtml(item.title)+'" aria-label="Track '+(index+1)+' title"><div class="publish-track-order"><button type="button" data-track-up="'+index+'" '+(index===0?'disabled':'')+' aria-label="Move track up">↑</button><button type="button" data-track-down="'+index+'" '+(index===publishTrackItems.length-1?'disabled':'')+' aria-label="Move track down">↓</button></div></div>').join('');
  list.querySelectorAll('[data-publish-track-title]').forEach(input=>input.addEventListener('input',()=>{publishTrackItems[Number(input.dataset.publishTrackTitle)].title=input.value;}));
  list.querySelectorAll('[data-track-up]').forEach(button=>button.addEventListener('click',()=>{const index=Number(button.dataset.trackUp);if(index<1)return;[publishTrackItems[index-1],publishTrackItems[index]]=[publishTrackItems[index],publishTrackItems[index-1]];renderPublishTrackList();}));
  list.querySelectorAll('[data-track-down]').forEach(button=>button.addEventListener('click',()=>{const index=Number(button.dataset.trackDown);if(index>=publishTrackItems.length-1)return;[publishTrackItems[index+1],publishTrackItems[index]]=[publishTrackItems[index],publishTrackItems[index+1]];renderPublishTrackList();}));
}

function publishRelease(){
 if(!maviyoSupabase){toast('Supabase is not connected.');return;}
 maviyoSupabase.auth.getSession().then(({data:{session}})=>{
  if(!session){toast('Sign in to publish your music.');openAuthDialog();return;}
  const form=document.getElementById('publish-form');if(!form){toast('Publishing form is missing. Please refresh the page.');return;}form.reset();
  publishTrackItems=[];renderPublishTrackList([]);
  document.getElementById('cover-preview').innerHTML='<span>♪</span>';
  document.getElementById('audio-file-name').textContent='Select one track or multiple tracks for an album · max 50 MB each';
  document.getElementById('cover-file-name').textContent='Optional · JPG, PNG or WebP';
  document.getElementById('publish-dialog').showModal();
 });
}
document.getElementById('publish-close')?.addEventListener('click',()=>document.getElementById('publish-dialog').close());
document.getElementById('publish-audio')?.addEventListener('change',event=>{
 const files=[...event.target.files||[]];
 renderPublishTrackList(files);
 document.getElementById('audio-file-name').textContent=files.length?files.map(file=>file.name).join(' · ')+` · ${files.length} ${files.length===1?'track':'tracks'} selected`:'Select one track or multiple tracks for an album · max 50 MB each';
 const album=document.getElementById('release-album-title');
 if(files.length>1&&!album.value)album.focus();
});
document.getElementById('publish-cover')?.addEventListener('change',event=>{
 const file=event.target.files?.[0];if(!file)return;
 if(!file.type.startsWith('image/')){toast('Choose an image file.');event.target.value='';return;}
 const reader=new FileReader();reader.onload=()=>{document.getElementById('cover-preview').innerHTML='<img alt="Cover preview" src="'+reader.result+'">';};reader.readAsDataURL(file);
 document.getElementById('cover-file-name').textContent=file.name;
});
document.getElementById('publish-form')?.addEventListener('submit',async event=>{
 event.preventDefault();
 const publishForm=event.currentTarget;
 if(!publishForm){toast('Publish form is unavailable. Please refresh and try again.');return;}
 if(!maviyoSupabase){toast('Supabase is not connected.');return;}
 const {data:{session}}=await maviyoSupabase.auth.getSession();if(!session){toast('Your session expired. Sign in again.');document.getElementById('publish-dialog').close();openAuthDialog();return;}
 const val=id=>document.getElementById(id).value.trim();
 const singleTitle=val('release-title'),albumTitle=val('release-album-title'),artist=val('release-artist'),genre=val('release-genre'),description=val('release-description'),releaseType=val('release-type')||'single';
 const credits=[['General credits',val('release-credits')],['Songwriters / composers',val('release-writers')],['Producers',val('release-producers')],['Vocalists / instrumentalists',val('release-performers')],['Mixer / engineer',val('release-engineer')],['Uploaded by / contributor',val('release-contributor')],['Rights / credit notes',val('release-rights-notes')]].filter(([,value])=>value).map(([label,value])=>label+': '+value).join('\n');
 const files=publishTrackItems.length?publishTrackItems.map(item=>item.file):[...document.getElementById('publish-audio').files],coverFile=document.getElementById('publish-cover').files?.[0]||null;
 if(!files.length){toast('Choose at least one audio file or MP4 video.');return;}
 if(releaseType==='single'&&files.length!==1){toast('A single release must contain exactly one track.');return;}
 if(releaseType==='ep'&&(files.length<2||files.length>6)){toast('An EP must contain 2 to 6 tracks.');return;}
 if(releaseType==='album'&&files.length<2){toast('An album must contain at least 2 tracks.');return;}
 if(releaseType!=='single'&&!trackOrderChecked){toast('Maviyo is still checking the publishing database. Try again in a moment.');return;}
 if(releaseType!=='single'&&!trackOrderAvailable){toast('Run supabase/track-order.sql first to publish an EP or album with saved track order.');return;}
 if(releaseType!=='single'&&!albumTitle){toast('Enter an album title for an EP or album.');return;}
 if(releaseType==='single'&&!singleTitle&&!publishTrackItems[0]?.title&&!albumTitle){toast('Enter a track title.');return;}
 for(const file of files){const video=file.type==='video/mp4'||/\.mp4$/i.test(file.name);if(!video&&!file.type.startsWith('audio/')){toast('One of the selected files is not a supported audio or MP4 file.');return;}if(file.size>50*1024*1024){toast('Each media file must be 50 MB or smaller.');return;}}
 if(coverFile&&(!coverFile.type.startsWith('image/')||coverFile.size>5*1024*1024)){toast('Cover images must be JPG, PNG or WebP and 5 MB or smaller.');return;}
 if(!document.getElementById('release-rights').checked){toast('Confirm you have permission to publish these recordings.');return;}
 const submit=document.getElementById('publish-submit');submit.disabled=true;submit.textContent='Publishing…';
 const uploadedAudio=[],uploadedCovers=[],createdSongIds=[],verifiedPublishedTracks=[];let createdAlbumId=null;
 try{
  let publishStage='checking artist profile';
  let found=await maviyoSupabase.from('artists').select('id').eq('owner_id',session.user.id).eq('artist_name',artist).maybeSingle();
  if(found.error)throw found.error;
  let artistId=found.data?.id||null;
  if(!artistId){
   publishStage='creating artist profile';
   const created=await maviyoSupabase.from('artists').insert({owner_id:session.user.id,artist_name:artist,bio:''}).select('id').single();
   if(created.error)throw created.error;
   if(!created.data?.id)throw new Error('Artist profile was not returned by Supabase. Check the artists table permissions and required columns.');
   artistId=created.data.id;
  }
  const safeName=name=>name.replace(/[^a-zA-Z0-9._-]/g,'_');
  let albumId=null;
  if(albumTitle){
   publishStage='creating album';
   albumId=crypto.randomUUID();createdAlbumId=albumId;
   const albumRow=await maviyoSupabase.from('albums').insert({id:albumId,artist_id:artistId,title:albumTitle,description,release_type:releaseType,published:true}).select('id').single();
   if(albumRow.error)throw albumRow.error;
   if(!albumRow.data?.id)throw new Error('Album was not returned by Supabase after insertion.');
  }
  let albumCoverPath=null;
  if(coverFile&&albumId){
   publishStage='uploading album cover';
   albumCoverPath=session.user.id+'/'+albumId+'-'+safeName(coverFile.name);
   const coverUpload=await maviyoSupabase.storage.from('maviyo-covers').upload(albumCoverPath,coverFile,{contentType:coverFile.type});
   if(coverUpload.error)throw coverUpload.error;uploadedCovers.push(albumCoverPath);
   const coverUpdate=await maviyoSupabase.from('albums').update({cover_path:albumCoverPath}).eq('id',albumId);if(coverUpdate.error)throw coverUpdate.error;
  }
  for(let index=0;index<files.length;index++){
   publishStage='uploading track '+(index+1)+' of '+files.length;
   const file=files[index],isVideo=file.type==='video/mp4'||/\.mp4$/i.test(file.name),songId=crypto.randomUUID();
   const audioPath=session.user.id+'/'+songId+'-'+safeName(file.name);
   const audioUpload=await maviyoSupabase.storage.from('maviyo-audio').upload(audioPath,file,{contentType:isVideo?'video/mp4':(file.type||'audio/mpeg')});
   if(audioUpload.error)throw audioUpload.error;uploadedAudio.push(audioPath);
   let coverPath=albumCoverPath;
   if(coverFile&&!albumId){coverPath=session.user.id+'/'+songId+'-'+safeName(coverFile.name);const coverUpload=await maviyoSupabase.storage.from('maviyo-covers').upload(coverPath,coverFile,{contentType:coverFile.type});if(coverUpload.error)throw coverUpload.error;uploadedCovers.push(coverPath);}
   let durationSeconds=null;
   try{const url=URL.createObjectURL(file),probe=document.createElement(isVideo?'video':'audio');probe.preload='metadata';probe.src=url;await Promise.race([new Promise(resolve=>{probe.onloadedmetadata=resolve;probe.onerror=resolve;}),new Promise(resolve=>setTimeout(resolve,10000))]);if(Number.isFinite(probe.duration))durationSeconds=Math.round(probe.duration);probe.removeAttribute('src');URL.revokeObjectURL(url);}catch{}
   const inferredTitle=file.name.split(/[\\/]/).pop().replace(/\.[^.]+$/,'').replace(/[_-]+/g,' ').trim();
   const customTrackTitle=publishTrackItems[index]?.title?.trim();
   const title=files.length===1?(singleTitle||customTrackTitle||inferredTitle):(customTrackTitle||inferredTitle);
   publishStage='saving track '+(index+1)+' of '+files.length;
    const songSelect='id,title,artist_name,description,genre,album_id'+(trackOrderAvailable?',track_number':'')+',audio_path,cover_path,duration_seconds,credits,rights_confirmed,created_at';
    const inserted=await maviyoSupabase.from('songs').insert({id:songId,uploader_id:session.user.id,artist_id:artistId,album_id:albumId,track_number:trackOrderAvailable?index+1:undefined,title,artist_name:artist,description,genre,audio_path:audioPath,cover_path:coverPath,duration_seconds:durationSeconds,credits,rights_confirmed:true,published:true}).select(songSelect).single();
    if(inserted.error)throw inserted.error;if(!inserted.data?.id)throw new Error('Supabase did not confirm the new song record.');createdSongIds.push(songId);
    const publicAudio=maviyoSupabase.storage.from('maviyo-audio').getPublicUrl(audioPath).data.publicUrl;
    const publicCover=coverPath?maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(coverPath).data.publicUrl:(albumCoverPath?maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(albumCoverPath).data.publicUrl:(cloudAlbums.find(item=>item.id===albumId)?.image||'cloud-art'));
    const verifiedTrack={id:songId,title,artist,album:albumTitle||genre||'Single',albumId:albumId||null,trackNumber:index+1,duration:formatTime(durationSeconds||0),credits,audio_path:audioPath,cover_path:coverPath,downloadAllowed:true,audio:publicAudio,isVideo,image:publicCover};
    verifiedPublishedTracks.push(verifiedTrack);const existingIndex=cloudTracks.findIndex(item=>item.id===songId);if(existingIndex>=0)cloudTracks.splice(existingIndex,1,verifiedTrack);else cloudTracks.unshift(verifiedTrack);
  }
  document.getElementById('publish-dialog').close();publishForm?.reset();publishTrackItems=[];renderPublishTrackList([]);document.getElementById('cover-preview').innerHTML='<span>♪</span>';
   publishStage='verifying published releases';
   await loadPublicCatalog();
   // Supabase confirmed these inserts; retain them even if a catalog refresh is stale or temporarily filtered.
   for(const saved of verifiedPublishedTracks){const idx=cloudTracks.findIndex(item=>item.id===saved.id);if(idx>=0)cloudTracks.splice(idx,1);cloudTracks.unshift(saved);}
   cachePublicCatalog();queue=allTracks();renderView();
   toast(albumTitle?`“${albumTitle}” published and added to the catalog (${files.length} ${files.length===1?'track':'tracks'}).`:`“${singleTitle||files[0].name}” published and added to the catalog.`);
 }catch(error){
  console.error(error);
  if(createdSongIds.length)await maviyoSupabase.from('songs').delete().in('id',createdSongIds);
  if(createdAlbumId)await maviyoSupabase.from('albums').delete().eq('id',createdAlbumId);
  if(uploadedAudio.length)await maviyoSupabase.storage.from('maviyo-audio').remove(uploadedAudio);
  if(uploadedCovers.length)await maviyoSupabase.storage.from('maviyo-covers').remove(uploadedCovers);
  toast('Could not publish ('+(publishStage||'unknown step')+'): '+(error?.message||String(error)||'Please try again.'));
 }finally{submit.disabled=false;submit.textContent='Publish music';}
});

const activeOfflineDownloads=new Set();
async function downloadTrackForOffline(id,button){
 const track=cloudTracks.find(item=>item.id===id)||offlineTracks.find(item=>item.id===id);
 if(!track||track.downloadAllowed!==true){toast('This recording is not marked as approved for offline distribution.');return;}
 if(track.offlineAudio||offlineTracks.some(item=>item.id===id)){toast('This song is already saved for offline listening.');return;}
 if(activeOfflineDownloads.has(id))return;
 if(!navigator.onLine){toast('Connect to the internet to download this song first.');return;}
 activeOfflineDownloads.add(id);if(button){button.disabled=true;button.title='Downloading…';button.textContent='0%';}
 try{
  const response=await fetch(track.audio,{mode:'cors',cache:'no-store'});if(!response.ok)throw new Error('Download request failed ('+response.status+').');
  let file;if(response.body?.getReader){const reader=response.body.getReader(),chunks=[];let received=0;const total=Number(response.headers.get('content-length'))||0;while(true){const part=await reader.read();if(part.done)break;chunks.push(part.value);received+=part.value.byteLength;if(button&&total)button.textContent=Math.min(99,Math.floor(received/total*100))+'%';}file=new Blob(chunks,{type:response.headers.get('content-type')||'audio/mpeg'});}else file=await response.blob();
  if(!file.size)throw new Error('The downloaded audio file was empty.');
  await saveOfflineDownload(track,file);
  const db=await openAudioDB();const verified=await new Promise((resolve,reject)=>{const req=db.transaction('downloads').objectStore('downloads').get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});db.close();if(!verified?.file||verified.file.size!==file.size)throw new Error('Saved audio verification failed.');
  const u=URL.createObjectURL(file);const saved={...track,rightsConfirmed:true,file,fileSize:file.size,downloadedAt:new Date().toISOString(),audio:u,offlineAudio:u,offline:true,downloadAllowed:true};offlineTracks.push(saved);track.offlineAudio=u;toast('Saved “'+track.title+'” for offline listening.');renderView();
 }catch(error){console.warn('Offline download failed:',error);toast('Could not save this song: '+(error.message||'check connection and storage permissions.'));if(button){button.disabled=false;button.title='Download for offline listening';button.innerHTML=icon('download');}}
 finally{activeOfflineDownloads.delete(id);}
}
async function removeOfflineDownload(id){
 const index=offlineTracks.findIndex(item=>item.id===id),saved=offlineTracks[index],cloud=cloudTracks.find(item=>item.id===id);if(!saved){toast('Offline copy not found on this device.');return;}
 if(currentTrack?.id===id&&audio.src===saved.offlineAudio){audio.pause();audio.removeAttribute('src');audio.load();currentTrack=null;document.getElementById('now-title').textContent='Choose a track';document.getElementById('now-artist').textContent='Your next favorite is waiting';document.getElementById('now-cover').innerHTML=icon('music');}
 try{const db=await openAudioDB();await new Promise((resolve,reject)=>{const tx=db.transaction('downloads','readwrite');tx.objectStore('downloads').delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);});db.close();}catch(error){toast('Could not remove offline copy.');return;}
 if(cloud)cloud.offlineAudio=null;if(saved.audio)URL.revokeObjectURL(saved.audio);offlineTracks.splice(index,1);queue=allTracks();renderView();updateLikeButton();toast('Offline copy removed from this device.');
}
async function fetchPublishedSongs(){
  const fields='id,title,artist_id,artist_name,description,genre,album_id,track_number,audio_path,cover_path,duration_seconds,credits,rights_confirmed,created_at';
  let result=await maviyoSupabase.from('songs').select(fields).eq('published',true).order('created_at',{ascending:false});
  if(result.error&&/track_number|column/i.test(result.error.message||'')){
    trackOrderAvailable=false;
    result=await maviyoSupabase.from('songs').select('id,title,artist_id,artist_name,description,genre,album_id,audio_path,cover_path,duration_seconds,credits,rights_confirmed,created_at').eq('published',true).order('created_at',{ascending:false});
    trackOrderChecked=!result.error;
  }else{trackOrderAvailable=!result.error;trackOrderChecked=!result.error;}
  return result;
}
let publicCatalogRequest=0;
async function loadPublicCatalog(){
  if(!maviyoSupabase)return;
  const requestId=++publicCatalogRequest;
  const [{data,error},{data:artistRows,error:artistError},{data:albumRows,error:albumError},{data:followRows,error:followError},{data:followCountRows,error:followCountError}]=await Promise.all([
    fetchPublishedSongs(),
    maviyoSupabase.from('artists').select('id,owner_id,artist_name,bio,avatar_url').order('created_at',{ascending:false}),
    maviyoSupabase.from('albums').select('id,title,description,cover_path,artist_id,release_type,created_at').eq('published',true).order('created_at',{ascending:false}),
    maviyoSupabase.from('artist_follows').select('artist_id,follower_id'),
    maviyoSupabase.from('artist_follow_counts').select('artist_id,follower_count')
  ]);
  if(requestId!==publicCatalogRequest)return;
  if(error){console.warn('Public catalog unavailable; keeping the last successful catalog:',error.message);return;}
  if(!Array.isArray(data)){console.warn('Public catalog returned an invalid response; keeping the previous catalog.');return;}
  if(data.length===0&&cloudTracks.length){console.warn('Public catalog returned zero songs; preserving the last known catalog instead of clearing it.');return;}
  if(!artistError&&Array.isArray(artistRows))cloudArtists.splice(0,cloudArtists.length,...artistRows);
  else if(artistError)console.warn('Artist profiles unavailable; keeping previous artist data:',artistError.message);
  if(!followError&&Array.isArray(followRows)){artistFollows.clear();for(const row of followRows)artistFollows.add(row.artist_id+':'+row.follower_id);}
  else if(followError)console.warn('Your artist follows could not be loaded:',followError.message);
  if(!followCountError&&Array.isArray(followCountRows)){artistFollowerCounts.clear();for(const row of followCountRows)artistFollowerCounts.set(row.artist_id,Number(row.follower_count)||0);}
  else if(followCountError)console.warn('Public artist follower counts unavailable:',followCountError.message);
  if(!albumError&&Array.isArray(albumRows))cloudAlbums.splice(0,cloudAlbums.length,...albumRows.map(album=>{
    const artist=cloudArtists.find(item=>item.id===album.artist_id);
    const cover=album.cover_path?maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(album.cover_path).data.publicUrl:'cloud-art';
    return {id:album.id,title:album.title,description:album.description,artist:artist?.artist_name||'Unknown artist',releaseType:album.release_type||'album',image:cover,coverPath:album.cover_path||null,artistId:album.artist_id,ownerId:artist?.owner_id,trackCount:data.filter(song=>song.album_id===album.id).length};
  }));
  else if(albumError)console.warn('Album catalog unavailable; keeping previous album data:',albumError.message);
  const nextTracks=data.map(song=>{
    const album=cloudAlbums.find(item=>item.id===song.album_id);
    const artistProfile=cloudArtists.find(item=>item.id===song.artist_id);
    const saved=offlineTracks.find(item=>item.id===song.id);
    return {id:song.id,title:song.title,artist:artistProfile?.artist_name||song.artist_name,artistId:song.artist_id||null,album:album?.title||song.genre||'Single',genre:song.genre||'',albumId:song.album_id||null,trackNumber:song.track_number||null,duration:formatTime(song.duration_seconds||0),credits:song.credits||'',audio_path:song.audio_path,cover_path:song.cover_path,downloadAllowed:song.rights_confirmed===true,offlineAudio:saved?.offlineAudio||null,audio:maviyoSupabase.storage.from('maviyo-audio').getPublicUrl(song.audio_path).data.publicUrl,isVideo:/\.mp4$/i.test(song.audio_path||''),image:song.cover_path?maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(song.cover_path).data.publicUrl:(album?.image||'cloud-art')};
  });
  const unique=new Map(nextTracks.filter(track=>track.id&&track.audio).map(track=>[track.id,track]));
  if(unique.size||!cloudTracks.length){cloudTracks.splice(0,cloudTracks.length,...unique.values());cachePublicCatalog();}
}
function isMaviyoAdmin(user=window.maviyoCurrentUser){return (user?.email||'').toLowerCase()==='bimalirijul@gmail.com';}
async function deleteCloudTrack(id){
 if(!isMaviyoAdmin()){toast('Admin access required.');return;}
 const track=cloudTracks.find(item=>item.id===id);if(!track)return;
 if(!await confirmInApp('Remove this release?',`“${track.title}” by ${track.artist} will be removed from Maviyo Music. This cannot be undone.`,'Remove release'))return;
 const {data:{session}}=await maviyoSupabase.auth.getSession();if(!session||!isMaviyoAdmin(session.user)){toast('Please sign in with the RijulLabs admin account.');return;}
 const result=await maviyoSupabase.from('songs').delete().eq('id',id).select('id');
 if(result.error){toast('Could not remove release: '+result.error.message);return;}
 if(!result.data?.length){toast('Admin delete permission is not enabled yet. Run supabase/admin-permissions.sql in the Supabase SQL Editor, then try again.');return;}
 const playlistCleanup=await maviyoSupabase.from('playlist_songs').delete().eq('song_id',id);
 const removals=[];if(track.audio_path)removals.push(maviyoSupabase.storage.from('maviyo-audio').remove([track.audio_path]));if(track.cover_path)removals.push(maviyoSupabase.storage.from('maviyo-covers').remove([track.cover_path]));
 const cleanup=await Promise.all(removals);const cleanupError=cleanup.find(item=>item.error)?.error;
 cloudTracks.splice(cloudTracks.findIndex(item=>item.id===id),1);liked.delete(id);playlists.forEach(p=>p.tracks=p.tracks.filter(trackId=>trackId!==id));
 if(currentTrack?.id===id){audio.pause();audio.controls=false;audio.classList.remove('video-active');document.body.classList.remove('video-playing');audio.removeAttribute('src');audio.load();currentTrack=null;document.getElementById('now-title').textContent='Choose a track';document.getElementById('now-artist').textContent='Your next favorite is waiting';document.getElementById('now-cover').innerHTML=icon('music');}
 queue=allTracks();save();renderView();updateLikeButton();toast(cleanupError?'Release removed; media cleanup needs checking.':'Release permanently removed.');
}
async function logModerationAction({adminId,reportId=null,songId=null,action,fromStatus=null,toStatus=null,notes=null}){const result=await maviyoSupabase.from('moderation_actions').insert({admin_id:adminId,report_id:reportId,song_id:songId,action,from_status:fromStatus,to_status:toStatus,notes});if(result.error){console.warn('Moderation action audit failed:',result.error.message);return false;}return true;}
async function unpublishReportedRelease(songId,reportId){
 if(!isMaviyoAdmin()){toast('Admin access required.');return;}
 const song=cloudTracks.find(item=>item.id===songId);
 if(!await confirmInApp('Unpublish this release?','The release will disappear from the public catalog, but its media and report will be kept for review.','Unpublish release'))return;
 const {data:{session}}=await maviyoSupabase.auth.getSession();
 if(!session||!isMaviyoAdmin(session.user)){toast('Sign in with the RijulLabs admin account.');return;}
 const result=await maviyoSupabase.from('songs').update({published:false}).eq('id',songId).select('id').maybeSingle();
 if(result.error||!result.data){toast('Could not unpublish this release. Run the updated supabase/admin-permissions.sql migration and retry.');return;}
 const reportUpdate=await maviyoSupabase.from('content_reports').update({status:'resolved'}).eq('id',reportId);
 if(reportUpdate.error)toast('Release unpublished, but the report status still needs updating: '+reportUpdate.error.message);
 const auditSaved=await logModerationAction({adminId:session.user.id,reportId,songId,action:'unpublished',toStatus:reportUpdate.error?null:'resolved',notes:'Release hidden from public catalog; media retained.'});
 if(!auditSaved)toast('Release unpublished, but its audit entry could not be saved.');
 if(song){const index=cloudTracks.findIndex(item=>item.id===songId);if(index>=0)cloudTracks.splice(index,1);cachePublicCatalog();}
 queue=allTracks();renderView();await loadPublicCatalog();loadAdminReports();
 toast('Release unpublished. Its audio and cover were kept for review.');
}
async function loadAdminReports(){
 if(!maviyoSupabase||!isMaviyoAdmin())return;
 const list=document.getElementById('admin-report-list');if(!list)return;
 list.innerHTML='<p class="report-loading">Loading reports…</p>';
 const {data,error}=await maviyoSupabase.from('content_reports').select('id,reason,details,status,created_at,song_id,reporter_id,songs(id,title,artist_name,published),moderation_actions(id,action,from_status,to_status,created_at)').order('created_at',{ascending:false}).limit(100);
 if(error){list.textContent='Could not load reports: '+error.message;return;}
 const rows=data||[],pending=rows.filter(r=>r.status==='pending').length;document.getElementById('admin-report-count').textContent=String(pending);
 if(!rows.length){list.innerHTML='<div class="report-empty">No reports yet. New reports will appear here.</div>';return;}
 list.innerHTML=rows.map(r=>{const song=Array.isArray(r.songs)?r.songs[0]:r.songs;const history=(r.moderation_actions||[]).sort((a,b)=>new Date(b.created_at)-new Date(a.created_at)).map(action=>'<p class="report-history-item">'+escapeHtml(action.action.replace(/_/g,' '))+' · '+new Date(action.created_at).toLocaleString()+'</p>').join('');return '<article class="admin-report-card"><div class="admin-report-top"><span class="report-reason">'+escapeHtml(r.reason)+'</span><span class="report-status status-'+escapeHtml(r.status)+'">'+escapeHtml(r.status)+'</span></div><h3>'+escapeHtml(song?.title||'Unavailable release')+'</h3><p class="report-meta">'+escapeHtml(song?.artist_name||'Unknown artist')+' · '+new Date(r.created_at).toLocaleString()+'</p><p class="report-details">'+escapeHtml(r.details||'No extra details provided.')+'</p>'+history+'<div class="report-actions">'+(song?.id?'<button type="button" data-report-unpublish="'+song.id+'" data-report-id="'+r.id+'" '+(song.published===false?'disabled':'')+'>'+(song.published===false?'Already unpublished':'Unpublish release')+'</button>':'')+'<button type="button" data-report-status="'+r.id+'" data-from-status="'+r.status+'" data-status="reviewing">Mark reviewing</button><button type="button" data-report-status="'+r.id+'" data-from-status="'+r.status+'" data-status="resolved">Resolve</button><button type="button" data-report-status="'+r.id+'" data-from-status="'+r.status+'" data-status="dismissed">Dismiss</button></div></article>';}).join('');
 list.querySelectorAll('[data-report-status]').forEach(button=>button.addEventListener('click',async()=>{const result=await maviyoSupabase.from('content_reports').update({status:button.dataset.status}).eq('id',button.dataset.reportStatus);if(result.error){toast('Could not update report: '+result.error.message);return;}const {data:{session}}=await maviyoSupabase.auth.getSession();const logged=await logModerationAction({adminId:session.user.id,reportId:button.dataset.reportStatus,action:'status_changed',fromStatus:button.dataset.fromStatus,toStatus:button.dataset.status});toast(logged?'Report status updated.':'Report status updated, but audit logging failed.');loadAdminReports();}));
 list.querySelectorAll('[data-report-unpublish]').forEach(button=>button.addEventListener('click',()=>unpublishReportedRelease(button.dataset.reportUnpublish,button.dataset.reportId)));
}
async function loadAdminReportCount(){if(!maviyoSupabase||!isMaviyoAdmin())return;const {count,error}=await maviyoSupabase.from('content_reports').select('id',{count:'exact',head:true}).eq('status','pending');if(!error)document.getElementById('admin-report-count').textContent=String(count||0);}
document.getElementById('open-admin-reports')?.addEventListener('click',()=>{if(!isMaviyoAdmin()){toast('Admin access required.');return;}const dialog=document.getElementById('admin-reports-dialog');if(dialog)dialog.showModal();loadAdminReports();});
function updateAccountLabel(user){window.maviyoCurrentUser=user||null;const admin=isMaviyoAdmin(user||null);const adminNote=document.getElementById('admin-access-note');if(adminNote){adminNote.hidden=!admin;adminNote.style.display=admin?'flex':'none';}const adminDialog=document.getElementById('admin-reports-dialog');if(!admin&&adminDialog?.open)adminDialog.close();const label=document.querySelector('.account-chip>span:nth-child(2)');if(label)label.textContent=user?.user_metadata?.username||user?.email?.split('@')[0]||(user?'Account':'Sign in');const side=document.querySelector('.profile-name');if(side)side.textContent=user?.user_metadata?.username||user?.email?.split('@')[0]||'Guest';const avatar=document.querySelector('.account-chip .avatar');if(avatar)avatar.textContent=(user?.user_metadata?.username?.[0]||user?.email?.[0]||'M').toUpperCase();const chip=document.querySelector('.account-chip');if(chip)chip.setAttribute('aria-label',user?'Open account':'Sign in to Maviyo');}

async function loadCloudPlaylists(){
  if(!maviyoSupabase)return;
  const {data:{session}}=await maviyoSupabase.auth.getSession();if(!session)return;
  const {data,error}=await maviyoSupabase.from('playlists').select('id,name,is_public,cover_path,owner_id,playlist_songs(song_id,position)').eq('owner_id',session.user.id).order('created_at',{ascending:false});
  if(error){console.warn('Could not load cloud playlists:',error.message);return;}
  const obsolete=(data||[]).filter(row=>['late night thoughts','soft morning','soft mornings','on repeat','repeat'].includes(row.name?.trim().toLowerCase()));
  if(obsolete.length){const removed=await maviyoSupabase.from('playlists').delete().eq('owner_id',session.user.id).in('id',obsolete.map(row=>row.id));if(removed.error)console.warn('Could not delete obsolete cloud playlist:',removed.error.message);}
  for(const row of (data||[]).filter(row=>!['late night thoughts','soft morning','soft mornings','on repeat','repeat'].includes(row.name?.trim().toLowerCase()))){
    const ids=(row.playlist_songs||[]).sort((a,b)=>a.position-b.position).map(item=>item.song_id);
    const cover=row.cover_path?maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(row.cover_path).data.publicUrl:'photo-1493225457124-a3eb161ffa5f';
    const existing=playlists.find(item=>item.id===row.id);
    if(existing){const localOnly=existing.tracks.filter(id=>!cloudTracks.some(track=>track.id===id));existing.name=row.name;existing.tracks=[...ids,...localOnly];existing.isPublic=row.is_public;existing.cover=cover;existing.coverPath=row.cover_path||null;existing.cloudSynced=true;existing.ownerId=row.owner_id;}
    else playlists.push({id:row.id,name:row.name,tracks:ids,isPublic:row.is_public,cover,coverPath:row.cover_path||null,cloudSynced:true,ownerId:row.owner_id});
  }
  save();renderPlaylistNav();if(currentView==='library')renderView();
}

async function removeLegacyPlaylist(){
  const legacyNames=['late night thoughts','soft morning','soft mornings','on repeat','repeat'];
  const matching=playlists.filter(item=>item.id!=='liked'&&legacyNames.includes(item.name?.trim().toLowerCase()));
  let cloudError=null;
  if(maviyoSupabase){
    const {data:{session}}=await maviyoSupabase.auth.getSession();
    if(session){
      const {data:cloudRows,error:readError}=await maviyoSupabase.from('playlists').select('id,name').eq('owner_id',session.user.id);
      if(readError)cloudError=readError;
      else{
        const stale=(cloudRows||[]).filter(row=>legacyNames.includes(row.name?.trim().toLowerCase()));
        if(stale.length){const result=await maviyoSupabase.from('playlists').delete().eq('owner_id',session.user.id).in('id',stale.map(row=>row.id));if(result.error)cloudError=result.error;}
      }
    }
  }
  matching.forEach(item=>{playlists=playlists.filter(p=>p.id!==item.id);});
  save();
  if(cloudError){console.warn('Could not delete the old playlist from Supabase:',cloudError.message);toast('Removed on this device, but cloud deletion failed: '+cloudError.message);}
}
async function loadSharedPlaylist(id){
  if(!maviyoSupabase||!id)return;
  const {data,error}=await maviyoSupabase.from('playlists').select('id,name,is_public,cover_path,playlist_songs(song_id,position)').eq('id',id).eq('is_public',true).maybeSingle();
  if(error||!data){toast('This shared playlist is unavailable or private.');return;}
  const ids=(data.playlist_songs||[]).sort((a,b)=>a.position-b.position).map(item=>item.song_id);
  const cover=data.cover_path?maviyoSupabase.storage.from('maviyo-covers').getPublicUrl(data.cover_path).data.publicUrl:'photo-1493225457124-a3eb161ffa5f';
  let playlist=playlists.find(item=>item.id===data.id);
  if(!playlist){playlist={id:data.id,name:data.name,tracks:ids,isPublic:true,cover,coverPath:data.cover_path||null,cloudSynced:true,ownerId:data.owner_id,shared:true};playlists.push(playlist);}
  else{playlist.name=data.name;playlist.tracks=ids;playlist.isPublic=true;playlist.cover=cover;playlist.coverPath=data.cover_path||null;playlist.cloudSynced=true;playlist.ownerId=data.owner_id;playlist.shared=true;}
  save();navigate('playlist:'+data.id);
}
async function refreshAccount(){if(!maviyoSupabase)return;const {data}=await maviyoSupabase.auth.getSession();updateAccountLabel(data.session?.user||null);}
if(maviyoSupabase)maviyoSupabase.auth.onAuthStateChange((event,session)=>{updateAccountLabel(session?.user||null);if(event==='PASSWORD_RECOVERY'){openAuthDialog();setAuthMode('recovery');}setTimeout(()=>{renderView();if(session){loadCloudLikes();loadCloudPlaylists();loadPublicCatalog();if(isMaviyoAdmin(session.user))loadAdminReportCount();}},0);});
async function loadCloudLikes(){
  if(!maviyoSupabase)return;
  const {data:{session}}=await maviyoSupabase.auth.getSession();if(!session)return;
  const {data,error}=await maviyoSupabase.from('liked_songs').select('song_id').eq('user_id',session.user.id);
  if(error){console.warn('Could not load cloud likes:',error.message);return;}
  (data||[]).forEach(row=>liked.add(row.song_id));
  const likedPlaylist=playlists.find(p=>p.id==='liked');if(likedPlaylist)likedPlaylist.tracks=[...new Set([...likedPlaylist.tracks,...liked])];
  save();updateLikeButton();if(currentView==='library'||currentView==='playlist:liked')renderView();
}
loadOfflineDownloads().then(()=>{restoreCachedCatalog();queue=allTracks();renderView();return Promise.allSettled([loadImportedTracks(),loadPublicCatalog(),loadCloudLikes(),loadCloudPlaylists()]);}).then(async()=>{await removeLegacyPlaylist();const likedPlaylist=playlists.find(item=>item.id==='liked');if(likedPlaylist)likedPlaylist.tracks=[...new Set([...likedPlaylist.tracks,...liked])];queue=allTracks();save();renderView();updateLikeButton();refreshAccount();const sharedId=new URLSearchParams(location.search).get('playlist');if(sharedId)loadSharedPlaylist(sharedId);});
function openTrackCredits(track){const dialog=document.getElementById('track-credits-dialog');if(!dialog)return;document.getElementById('track-credits-title').textContent=track.title+' · Credits';document.getElementById('track-credits-artist').textContent=track.artist+(track.album?' · '+track.album:'');document.getElementById('track-credits-body').textContent=track.credits||'No detailed credits were provided for this release.';dialog.showModal();}
document.getElementById('track-credits-close')?.addEventListener('click',()=>document.getElementById('track-credits-dialog').close());
document.getElementById('artist-profile-form')?.addEventListener('submit',saveArtistProfile);
document.getElementById('artist-profile-close')?.addEventListener('click',()=>document.getElementById('artist-profile-dialog').close());
document.getElementById('artist-profile-avatar')?.addEventListener('change',event=>{const file=event.target.files?.[0];document.getElementById('artist-profile-avatar-name').textContent=file?file.name:'Optional · JPG, PNG or WebP · max 5 MB';});

connectMediaControls();

function updatePlatformInstallControls() {
  const nativeApp = Boolean(window.Capacitor?.isNativePlatform?.()) || location.protocol === 'file:';
  if (!nativeApp) return;
  document.querySelectorAll('.app-choice-trigger, .install-app-top').forEach(button => {
    button.hidden = true;
    button.setAttribute('aria-hidden', 'true');
    button.style.display = 'none';
  });
  document.querySelectorAll('#download-center').forEach(section => {
    section.hidden = true;
    section.setAttribute('aria-hidden', 'true');
  });
}
updatePlatformInstallControls();

const MAVIYO_ENTRY_CHOICE_KEY = 'maviyo-entry-choice-v1';
function isInstalledMaviyoApp() {
  return Boolean(window.Capacitor?.isNativePlatform?.()) || location.protocol === 'file:';
}
function readEntryChoice() {
  try { return localStorage.getItem(MAVIYO_ENTRY_CHOICE_KEY); }
  catch { try { return sessionStorage.getItem(MAVIYO_ENTRY_CHOICE_KEY); } catch { return null; } }
}
function rememberEntryChoice(choice) {
  try { localStorage.setItem(MAVIYO_ENTRY_CHOICE_KEY, choice); }
  catch { try { sessionStorage.setItem(MAVIYO_ENTRY_CHOICE_KEY, choice); } catch {} }
}
function openEntryChoice(force = false) {
  const dialog = document.getElementById('entry-choice-dialog');
  if (!dialog) return;
  if (!force && (isInstalledMaviyoApp() || readEntryChoice())) return;
  if (!dialog.open) dialog.showModal();
}
document.getElementById('entry-choice-dialog')?.addEventListener('cancel', event => event.preventDefault());
document.getElementById('entry-continue-browser')?.addEventListener('click', () => {
  rememberEntryChoice('browser');
  document.getElementById('entry-choice-dialog')?.close();
});
document.getElementById('open-app-installation')?.addEventListener('click', () => openEntryChoice(true));
document.addEventListener('click', event => {
  const downloadLink = event.target.closest('[data-entry-download]');
  if (!downloadLink) return;
  rememberEntryChoice(downloadLink.dataset.entryDownload || 'download');
  const dialog = document.getElementById('entry-choice-dialog');
  if (dialog?.open) dialog.close();
});

