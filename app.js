/* TrottiNav v2 */
main:{
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const LS={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- language (English / French) ---------- */
const LANG=LS.get('tn_lang',null)||(String(navigator.language||'').toLowerCase().startsWith('fr')?'fr':'en');
const FRL=LANG==='fr',L=(en,fr)=>FRL?fr:en,LOC=FRL?'fr-BE':'en-GB';
document.documentElement.lang=LANG;
const FR={"Map": "Carte", "Ride-outs": "Sorties", "Videos": "Vidéos", "Profile": "Profil", "Where to?": "Où vas-tu ?", "Search a destination": "Chercher une destination", "Settings": "Réglages", "Switch 2D or 3D": "Passer en 2D ou 3D", "Follow my position": "Suivre ma position", "Follow the route": "Suis l’itinéraire", "Still there": "Toujours là", "Gone": "Plus là", "Speed limit": "Limite de vitesse", "Speed details": "Détails de la vitesse", "Report police here": "Signaler la police ici", "Report something": "Signaler", "Create": "Créer", "Search a city or place": "Chercher une ville ou un lieu", "Search ride-outs by place": "Chercher des sorties par lieu", "Near me": "Près de moi", "Everywhere": "Partout", "For you": "Pour toi", "Post a video": "Publier une vidéo", "Find riders by username": "Trouver des riders par pseudo", "Find riders": "Trouver des riders", "Main": "Principal", "Chat": "Discussion", "Rider profile": "Profil du rider", "Community not connected yet": "Communauté pas encore connectée", "Accounts, videos, messages and ride-outs need the shared server. Maps, speed and routes already work.": "Les comptes, vidéos, messages et sorties ont besoin du serveur partagé. La carte, la vitesse et les itinéraires marchent déjà.", "Join TrottiNav": "Rejoins TrottiNav", "Create a free account to follow riders and see their videos.": "Crée un compte gratuit pour suivre des riders et voir leurs vidéos.", "Create a free account to add friends and message them.": "Crée un compte gratuit pour ajouter des amis et leur écrire.", "Create a free account to get your own profile, post videos and chat.": "Crée un compte gratuit pour avoir ton profil, publier des vidéos et discuter.", "Sign in or create account": "Se connecter ou créer un compte", "The community server isn't connected yet.": "Le serveur de la communauté n’est pas encore connecté.", "Create your account": "Crée ton compte", "Welcome back": "Bon retour", "Post your rides, message friends and join ride-outs.": "Publie tes rides, écris à tes amis et rejoins des sorties.", "Sign in to TrottiNav.": "Connecte-toi à TrottiNav.", "Username": "Pseudo", "e.g. arthur.rides": "ex. arthur.rides", "Email": "E-mail", "Password": "Mot de passe", "At least 6 characters": "Au moins 6 caractères", "Create account": "Créer le compte", "Sign in": "Se connecter", "I already have an account": "J’ai déjà un compte", "Create a new account": "Créer un nouveau compte", "Not now": "Plus tard", "Enter a valid email.": "Entre un e-mail valide.", "Password needs at least 6 characters.": "Le mot de passe doit faire au moins 6 caractères.", "Username: 3 to 20 letters, numbers, dots or underscores.": "Pseudo : 3 à 20 lettres, chiffres, points ou tirets bas.", "That username is taken.": "Ce pseudo est déjà pris.", "Account created. Confirm it from the email we sent you, then sign in.": "Compte créé. Confirme-le avec l’e-mail reçu, puis connecte-toi.", "Wrong email or password.": "E-mail ou mot de passe incorrect.", "Something went wrong. Try again.": "Un problème est survenu. Réessaie.", "Map is not loading. Check your connection.": "La carte ne charge pas. Vérifie ta connexion.", "Map unavailable": "Carte indisponible", "Check your internet connection, then reopen TrottiNav.": "Vérifie ta connexion internet, puis rouvre TrottiNav.", "Location is not available on this device.": "La localisation n’est pas disponible sur cet appareil.", "Allow location access so TrottiNav can show your speed.": "Autorise la localisation pour que TrottiNav affiche ta vitesse.", "Waiting for GPS…": "En attente du GPS…", "Waiting for GPS": "En attente du GPS", "Speed": "Vitesse", "GPS updates": "Mises à jour GPS", "Accuracy": "Précision", "Last update": "Dernière mise à jour", "Satellite speed": "Vitesse satellite", "Calculated from position": "Calculée depuis la position", "Phones receive a new satellite reading about once per second. No phone can go faster, Waze included. For the most accurate speed, ride outside with a clear view of the sky and keep the screen on.": "Les téléphones reçoivent une nouvelle mesure satellite environ une fois par seconde. Aucun téléphone ne va plus vite, Waze compris. Pour la vitesse la plus précise, roule dehors avec le ciel bien dégagé et garde l’écran allumé.", "Searching…": "Recherche…", "Search isn't reachable right now. Check your connection.": "La recherche ne répond pas. Vérifie ta connexion.", "No places found": "Aucun lieu trouvé", "Report on the road": "Signaler sur la route", "The report is placed where you are now. Other riders see it on their map.": "Le signalement est placé là où tu es. Les autres riders le voient sur leur carte.", "Report not sent. Try again.": "Signalement non envoyé. Réessaie.", "Thanks, confirmed.": "Merci, confirmé.", "Removed. Thanks!": "Retiré. Merci !", "Finding a scooter route…": "Recherche d’un itinéraire trottinette…", "Couldn't find a route. Try again.": "Aucun itinéraire trouvé. Réessaie.", "Rerouting…": "Nouvel itinéraire…", "Search a destination first, then start the demo.": "Cherche d’abord une destination, puis lance la démo.", "Demo ride started (simulated GPS).": "Ride démo lancé (GPS simulé).", "Stop": "Arrêter", "Start": "Démarrer", "Close": "Fermer", "Loading ride-outs…": "Chargement des sorties…", "Couldn't load ride-outs": "Impossible de charger les sorties", "Check your connection and try again.": "Vérifie ta connexion et réessaie.", "No ride-outs here yet": "Pas encore de sortie ici", "Create one and invite your friends.": "Crées-en une et invite tes amis.", "Create a ride-out": "Créer une sortie", "Create ride-out": "Créer la sortie", "Join": "Rejoindre", "Going": "J’y vais", "Route there": "Y aller", "Cancel ride-out": "Annuler la sortie", "Title": "Titre", "Sunday city ride": "Ride du dimanche en ville", "Time": "Heure", "Address or place": "Adresse ou lieu", "Use my location": "Utiliser ma position", "Pace": "Rythme", "Chill": "Cool", "Fast": "Rapide", "Details": "Détails", "Route, stops, what to bring": "Parcours, pauses, quoi prendre", "Give your ride-out a title.": "Donne un titre à ta sortie.", "Add a meeting point.": "Ajoute un point de rendez-vous.", "Search isn't reachable right now. Try again.": "La recherche ne répond pas. Réessaie.", "Meeting point not found. Try another address.": "Point de rendez-vous introuvable. Essaie une autre adresse.", "Check the date and time.": "Vérifie la date et l’heure.", "Could not create the ride-out.": "Impossible de créer la sortie.", "Ride-out created": "Sortie créée", "Search isn't reachable right now.": "La recherche ne répond pas.", "Place not found.": "Lieu introuvable.", "You're going!": "Tu y vas !", "Meeting point": "Point de rendez-vous", "Cancel this ride-out?": "Annuler cette sortie ?", "It will be removed for everyone who joined.": "Elle sera supprimée pour tous les participants.", "Keep it": "La garder", "Couldn't cancel it.": "Impossible de l’annuler.", "Ride-out cancelled": "Sortie annulée", "Loading videos…": "Chargement des vidéos…", "You don't follow anyone yet": "Tu ne suis encore personne", "Follow riders from For you to see their videos here.": "Suis des riders depuis Pour toi pour voir leurs vidéos ici.", "Couldn't load videos": "Impossible de charger les vidéos", "No videos yet": "Pas encore de vidéo", "Be the first to post a ride.": "Sois le premier à publier un ride.", "Open profile": "Ouvrir le profil", "Like": "J’aime", "Follow": "Suivre", "Share": "Partager", "Choose a video": "Choisir une vidéo", "From your phone · up to 50 MB": "Depuis ton téléphone · 50 Mo max", "Caption": "Légende", "Where did you ride?": "Où as-tu roulé ?", "Post": "Publier", "Uploading…": "Envoi…", "Video posted": "Vidéo publiée", "That video is over 50 MB. Pick a shorter clip.": "Cette vidéo dépasse 50 Mo. Choisis un clip plus court.", "Link copied": "Lien copié", "Couldn't follow. Try again.": "Impossible de suivre. Réessaie.", "Loading…": "Chargement…", "Chats": "Discussions", "Search a username above to add friends.": "Cherche un pseudo au-dessus pour ajouter des amis.", "No chats yet. Tap a contact to start one.": "Pas encore de discussion. Touche un contact pour commencer.", "Add": "Ajouter", "No riders found with that name.": "Aucun rider trouvé avec ce nom.", "Back": "Retour", "Send": "Envoyer", "Say hi to start the chat.": "Dis bonjour pour lancer la discussion.", "Message not sent. Check your connection.": "Message non envoyé. Vérifie ta connexion.", "Followers": "Abonnés", "Edit profile": "Modifier le profil", "Video": "Vidéo", "Share TrottiNav": "Partager TrottiNav", "Your videos will show here.": "Tes vidéos apparaîtront ici.", "No videos yet.": "Pas encore de vidéo.", "Rider not found": "Rider introuvable", "This account may have been deleted.": "Ce compte a peut-être été supprimé.", "Play video": "Lire la vidéo", "Change photo": "Changer la photo", "Name": "Nom", "My scooter": "Ma trottinette", "e.g. Xiaomi 4 Pro": "ex. Xiaomi 4 Pro", "Profile wallpaper": "Fond du profil", "App color": "Couleur de l’app", "Wallpaper color": "Couleur du fond", "Upload a wallpaper photo": "Importer une photo de fond", "Save": "Enregistrer", "Saving…": "Enregistrement…", "Profile saved": "Profil enregistré", "Could not save.": "Impossible d’enregistrer.", "Routes": "Itinéraires", "Route style": "Type d’itinéraire", "Fastest": "Le plus rapide", "Balanced": "Équilibré", "Safest": "Le plus sûr", "Keep away from reports by": "Rester à distance des signalements de", "Avoid on my routes": "Éviter sur mes trajets", "Install on my home screen": "Installer sur mon écran d’accueil", "Share TrottiNav with friends": "Partager TrottiNav avec des amis", "Test with a demo ride": "Tester avec un ride démo", "Sign out": "Se déconnecter", "Signed out": "Déconnecté", "Language": "Langue", "TrottiNav 2.0 · Map data © OpenStreetMap contributors": "TrottiNav 2.0 · Données cartographiques © contributeurs OpenStreetMap"};
const tr=s=>{if(!FRL)return s;s=String(s);const k=s.trim();return FR[k]!=null?s.replace(k,FR[k]):s};
const SKIP='.bub,.vinfo,.rdesc,.pbio,.pname,.puser,.cwho,.crow,.rcard h3,#mcard h3,.row .t,#res,textarea';
function trText(n){const p=n.parentElement;if(!p||p.closest(SKIP))return;const v=n.nodeValue,k=v.trim();if(k&&FR[k]!=null)n.nodeValue=v.replace(k,FR[k])}
function trNode(r){
  if(!FRL||!r)return;
  if(r.nodeType===3){trText(r);return}
  if(r.nodeType!==1)return;
  const w=document.createTreeWalker(r,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))trText(n);
  [r,...r.querySelectorAll('[placeholder],[aria-label]')].forEach(el=>{if(!el.getAttribute)return;['placeholder','aria-label'].forEach(a=>{const v=el.getAttribute(a);if(v&&FR[v]!=null)el.setAttribute(a,FR[v])})});
}
if(FRL){trNode(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')trText(m.target);else m.addedNodes.forEach(trNode)}}).observe(document.body,{childList:true,subtree:true,characterData:true})}

/* ---------- always the latest version ---------- */
const APP_VERSION='17';
async function checkUpdate(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=String((await r.json()).version);if(v&&v!==APP_VERSION&&sessionStorage.getItem('tn_upd')!==v){sessionStorage.setItem('tn_upd',v);location.reload()}}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate()});
setInterval(checkUpdate,10*60*1000);setTimeout(checkUpdate,3000);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').then(r=>r.update()).catch(()=>{});

/* ---------- phones: install first, then use the app ---------- */
const UA=navigator.userAgent;
const IS_IOS=/iphone|ipad|ipod/i.test(UA)||(/macintosh/i.test(UA)&&navigator.maxTouchPoints>1);
const IS_MOBILE=IS_IOS||/android/i.test(UA);
const STANDALONE=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
const INAPP=/instagram|fban|fbav|tiktok|musical_ly|snapchat|line\/|twitter/i.test(UA);
let GATE_BIP=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();GATE_BIP=e;const b=document.getElementById('gbip');if(b)b.classList.remove('hide')});
if(IS_MOBILE&&!STANDALONE&&!/[?&]web=1/.test(location.search)){
  const steps=INAPP?[L('Tap the <b>⋯</b> menu of this app.','Touche le menu <b>⋯</b> de cette appli.'),IS_IOS?L('Choose <b>Open in Safari</b>.','Choisis <b>Ouvrir dans Safari</b>.'):L('Choose <b>Open in Chrome</b>.','Choisis <b>Ouvrir dans Chrome</b>.'),L('Then follow the steps shown there.','Suis ensuite les étapes affichées.')]
    :IS_IOS?[L('Tap the <b>Share</b> button <span class="gi">⬆</span> in the browser bar.','Touche le bouton <b>Partager</b> <span class="gi">⬆</span> dans la barre du navigateur.'),L('Scroll and tap <b>Add to Home Screen</b>.','Fais défiler et touche <b>Sur l’écran d’accueil</b>.'),L('Tap <b>Add</b>, then open TrottiNav from its new icon.','Touche <b>Ajouter</b>, puis ouvre TrottiNav depuis sa nouvelle icône.')]
    :[L('Tap the <b>⋮</b> menu at the top right.','Touche le menu <b>⋮</b> en haut à droite.'),L('Tap <b>Install app</b> or <b>Add to Home screen</b>.','Touche <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.'),L('Open TrottiNav from its new icon.','Ouvre TrottiNav depuis sa nouvelle icône.')];
  const g=document.createElement('div');g.id='gate';
  g.innerHTML=`<style>#gate{position:fixed;inset:0;z-index:999;background:#fff;overflow-y:auto;padding:calc(env(safe-area-inset-top) + 28px) 24px calc(env(safe-area-inset-bottom) + 30px);font:16px/1.45 Inter,system-ui,sans-serif;color:#101418}#gate .gw{max-width:440px;margin:0 auto}#gate .glang{display:flex;justify-content:flex-end;gap:6px}#gate .glang button{height:34px;padding:0 12px;border-radius:17px;background:#f2f4f6;font-weight:600;font-size:14px}#gate .glang button.on{background:#101418;color:#fff}#gate img{width:84px;height:84px;border-radius:20px;display:block;margin:18px 0 16px}#gate h1{margin:0;font-size:32px;font-weight:800;letter-spacing:-.6px;line-height:1.1}#gate p.s{margin:8px 0 22px;color:#5d6873}#gate ol{list-style:none;margin:0;padding:0;counter-reset:s}#gate li{counter-increment:s;display:flex;gap:14px;align-items:flex-start;padding:14px 0;border-top:1px solid #e4e7eb}#gate li::before{content:counter(s);flex:none;width:32px;height:32px;border-radius:50%;background:#1A73E8;color:#fff;font-weight:700;display:grid;place-items:center}#gate .gi{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;background:#e8f0fe;color:#1A73E8;font-size:15px;vertical-align:middle}#gate .gb{width:100%;height:52px;border-radius:14px;background:#1A73E8;color:#fff;font-weight:700;font-size:17px;margin:6px 0 18px}#gate .hide{display:none}#gate .note{color:#5d6873;font-size:14px;margin-top:18px}</style>
  <div class="gw"><div class="glang"><button data-l="en" class="${LANG==='en'?'on':''}">English</button><button data-l="fr" class="${LANG==='fr'?'on':''}">Français</button></div>
  <img src="icon-192.png" alt="">
  <h1>${L('Install TrottiNav','Installe TrottiNav')}</h1>
  <p class="s">${L('TrottiNav works as an app on your home screen. Add it once, then always open it from its icon.','TrottiNav marche comme une appli sur ton écran d’accueil. Ajoute-la une fois, puis ouvre-la toujours depuis son icône.')}</p>
  <button class="gb hide" id="gbip">${L('Install now','Installer maintenant')}</button>
  <ol>${steps.map(s=>`<li><span>${s}</span></li>`).join('')}</ol>
  <p class="note">${L('Free · No account needed to start','Gratuit · Pas besoin de compte pour commencer')}</p></div>`;
  document.body.appendChild(g);
  if(GATE_BIP)g.querySelector('#gbip').classList.remove('hide');
  g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.l){LS.set('tn_lang',b.dataset.l);location.reload()}else if(b.id==='gbip'&&GATE_BIP){GATE_BIP.prompt()}});
  break main;
}
const CFG=window.TN_CONFIG||{};
const sb=(CFG.supabaseUrl&&CFG.supabaseKey&&window.supabase&&window.supabase.createClient)?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey):null;
let ME=null,TAB='map',FOLLOWING=new Set();
const PC=new Map();

/* ---------- icons ---------- */
const IC={
  map:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
  flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  videos:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
  chat:'<path d="M20 12a8 8 0 0 1-11.6 7.1L4 20l1-4.2A8 8 0 1 1 20 12z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  back:'<path d="M15 5 8 12l7 7"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  send:'<path d="M5 12 20 4l-4 16-4-7z"/><path d="m12 13 8-9"/>',
  heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
  share:'<path d="M12 3v12M7 8l5-5 5 5M5 13v7h14v-7"/>',
  locate:'<circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="12" r="8"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  pin:'<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  people:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2.2.6 3.5 2.6 3.5 6"/>',
  alert:'<path d="M12 3 2.5 20h19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  sound:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  mute:'<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="m17 9 5 6M22 9l-5 6"/>',
  scooter:'<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17h9l2-12h3"/>'
};
const ico=k=>`<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]||''}</svg>`;
$$('[data-ic]').forEach(el=>el.insertAdjacentHTML('afterbegin',ico(el.dataset.ic)));

/* ---------- report types (ttl in minutes) ---------- */
const TYPES={
  police:{n:'Police',c:'#2f6bff',ttl:60,i:'M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9.5 11.5l1.8 1.8 3.4-3.6'},
  jam:{n:'Traffic',c:'#D93025',ttl:45,i:'M5 17v-5l2.2-5h9.6L19 12v5zM5 12h14M7.5 17v2.5M16.5 17v2.5'},
  works:{n:'Roadworks',c:'#E37400',ttl:720,i:'M9.5 4h5L19 20H5zM7.6 11h8.8M6.3 15.5h11.4M3 20h18'},
  hazard:{n:'Hazard',c:'#F29900',ttl:120,i:'M12 3l10 18H2zM12 10v5M12 18v.4'},
  crash:{n:'Accident',c:'#A142F4',ttl:90,i:'M13 2l-1.5 6.5L5 6l3 6-6 2 6 2-2 6 5-4 3 6 1-7 6 2-4-5 5-4-6 1z'},
  closed:{n:'Road closed',c:'#5f6368',ttl:480,i:'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7 12h10'}
};
const ricon=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${TYPES[t].i}"/></svg>`;
$('#polb').innerHTML=ricon('police');
const LEVELS={chill:'Chill pace',normal:'Normal pace',fast:'Fast pace'};
if(FRL){const n={jam:'Bouchon',works:'Travaux',hazard:'Danger',closed:'Route fermée'};for(const k in n)TYPES[k].n=n[k];Object.assign(LEVELS,{chill:'Rythme cool',normal:'Rythme normal',fast:'Rythme rapide'})}

/* ---------- settings ---------- */
const DEF={avoid:{police:true,jam:true,works:true,hazard:true,crash:true,closed:true},radius:80,profile:'fastbike'};
const set=Object.assign({},DEF,LS.get('tn_set3',{}));
set.avoid=Object.assign({},DEF.avoid,set.avoid||{});
const saveSet=()=>LS.set('tn_set3',set);

/* ---------- helpers ---------- */
const R=6371000,rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
function dist(a,b){const dLa=rad(b[1]-a[1]),dLo=rad(b[0]-a[0]);const h=Math.sin(dLa/2)**2+Math.cos(rad(a[1]))*Math.cos(rad(b[1]))*Math.sin(dLo/2)**2;return 2*R*Math.asin(Math.min(1,Math.sqrt(h)))}
function bearing(a,b){const y=Math.sin(rad(b[0]-a[0]))*Math.cos(rad(b[1]));const x=Math.cos(rad(a[1]))*Math.sin(rad(b[1]))-Math.sin(rad(a[1]))*Math.cos(rad(b[1]))*Math.cos(rad(b[0]-a[0]));return(deg(Math.atan2(y,x))+360)%360}
const angDiff=(a,b)=>((b-a+540)%360)-180;
const pad2=n=>String(n).padStart(2,'0');
const dec=x=>L(x,x.replace('.',','));
const fmtD=m=>m<1000?Math.max(0,Math.round(m/10)*10)+' m':dec((m/1000).toFixed(m<10000?1:0))+' km';
const fmtT=s=>{const m=Math.max(1,Math.round(s/60));return m<60?m+' min':Math.floor(m/60)+' h '+(m%60)+' min'};
const clock=sec=>{const d=new Date(Date.now()+sec*1000);return pad2(d.getHours())+':'+pad2(d.getMinutes())};
const fmtHM=d=>pad2(d.getHours())+':'+pad2(d.getMinutes());
const fmtDay=d=>d.toLocaleDateString(LOC,{weekday:'short',day:'numeric',month:'short'});
const ago=t=>{const s=(Date.now()-t)/1000;return s<60?L('now','à l’instant'):s<3600?Math.floor(s/60)+' min':s<86400?Math.floor(s/3600)+' h':Math.floor(s/86400)+L(' d',' j')};
const reported=t=>{const s=(Date.now()-t)/1000;return s<60?L('Reported just now','Signalé à l’instant'):L('Reported '+ago(t)+' ago','Signalé il y a '+ago(t))};
const safeColor=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#1A73E8';
const vibrate=p=>{try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}};
let tt;
function toast(m){const t=$('#toast');t.textContent=tr(m);t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2800)}
function av(p,size){const s=`width:${size}px;height:${size}px;font-size:${Math.round(size*.4)}px`;if(p&&p.avatar_url)return `<img class="av" src="${esc(p.avatar_url)}" alt="" style="${s}" loading="lazy">`;const n=((p&&(p.display_name||p.username))||'?').trim().charAt(0)||'?';return `<span class="av" style="${s}">${esc(n.toUpperCase())}</span>`}
const nameOf=p=>p?(p.display_name||p.username||'Rider'):'Rider';
function emptyHTML(t,p,btn){return `<div class="empty"><h3>${t}</h3><p>${p}</p>${btn||''}</div>`}
const NOSRV=()=>emptyHTML('Community not connected yet','Accounts, videos, messages and ride-outs need the shared server. Maps, speed and routes already work.');
const NEEDACC=what=>emptyHTML('Join TrottiNav',`Create a free account to ${what}.`,'<button class="btn pri" data-act="auth">Sign in or create account</button>');
function needAuth(){if(!sb){toast('The community server isn\'t connected yet.');return true}if(!ME){showAuth('signup');return true}return false}

/* ---------- sheet ---------- */
let EDIT=null;
function sheet(html){const s=$('#sheet');s.innerHTML=html;s.scrollTop=0;s.classList.add('on');$('#scrim').classList.add('on');return s}
function closeSheet(){$('#sheet').classList.remove('on');$('#scrim').classList.remove('on');$$('#sheet video').forEach(v=>v.pause());if(EDIT){EDIT=null;applyMe()}}

/* ---------- profiles ---------- */
async function getProfiles(ids){
  const miss=[...new Set(ids)].filter(id=>id&&!PC.has(id));
  if(miss.length&&sb){const {data}=await sb.from('profiles').select('*').in('id',miss);(data||[]).forEach(p=>PC.set(p.id,p))}
  return ids.map(id=>PC.get(id)).filter(Boolean);
}
async function getProfile(id){await getProfiles([id]);return PC.get(id)}
function applyMe(){document.documentElement.style.setProperty('--acc',safeColor(ME&&ME.accent))}

/* ---------- auth ---------- */
let authMode='signup';
async function initAuth(){
  if(!sb)return;
  try{const {data}=await sb.auth.getSession();await setSession(data&&data.session)}catch(e){}
  sb.auth.onAuthStateChange((ev,s)=>{if(ev==='SIGNED_IN'||ev==='SIGNED_OUT')setTimeout(()=>setSession(s),0)});
}
async function setSession(s){
  if(!s||!s.user){if(ME){ME=null;FOLLOWING=new Set();stopInbox();applyMe();refreshTab()}return}
  if(ME&&ME.id===s.user.id)return;
  let {data}=await sb.from('profiles').select('*').eq('id',s.user.id).maybeSingle();
  if(!data){
    const u=String((s.user.user_metadata||{}).username||'rider'+s.user.id.replace(/-/g,'').slice(0,8)).toLowerCase();
    const r=await sb.from('profiles').insert({id:s.user.id,username:u,display_name:u}).select().maybeSingle();
    data=r.data;
  }
  if(!data)return;
  ME=data;PC.set(ME.id,ME);
  const f=await sb.from('follows').select('followee').eq('follower',ME.id);
  FOLLOWING=new Set((f.data||[]).map(x=>x.followee));
  $('#auth').classList.add('hide');
  applyMe();startInbox();refreshTab();
}
function showAuth(mode){
  if(!sb){toast('The community server isn\'t connected yet.');return}
  if(mode)authMode=mode;const su=authMode==='signup';
  $('#auth').innerHTML=`<div class="aw">
    <img src="icon-192.png" alt="" class="alogo">
    <h1>${su?'Create your account':'Welcome back'}</h1>
    <p class="sub">${su?'Post your rides, message friends and join ride-outs.':'Sign in to TrottiNav.'}</p>
    <form id="aform" novalidate>
      ${su?'<label class="field"><span>Username</span><input class="inp" id="au" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="e.g. arthur.rides" maxlength="20"></label>':''}
      <label class="field"><span>Email</span><input class="inp" id="ae" type="email" autocomplete="email" autocapitalize="off"></label>
      <label class="field"><span>Password</span><input class="inp" id="ap" type="password" autocomplete="${su?'new-password':'current-password'}" placeholder="${su?'At least 6 characters':''}"></label>
      <p class="err" id="aerr"></p>
      <button class="btn pri full" id="ago">${su?'Create account':'Sign in'}</button>
    </form>
    <button class="link" data-act="authmode">${su?'I already have an account':'Create a new account'}</button>
    <button class="link mute" data-act="authclose">Not now</button></div>`;
  $('#auth').classList.remove('hide');
  $('#aform').addEventListener('submit',authSubmit);
}
async function authSubmit(e){
  e.preventDefault();const err=$('#aerr'),b=$('#ago');err.textContent='';b.disabled=true;
  const email=$('#ae').value.trim(),pw=$('#ap').value;
  try{
    if(!/^\S+@\S+\.\S+$/.test(email))throw new Error('Enter a valid email.');
    if(pw.length<6)throw new Error('Password needs at least 6 characters.');
    if(authMode==='signup'){
      const u=$('#au').value.trim().toLowerCase();
      if(!/^[a-z0-9_.]{3,20}$/.test(u))throw new Error('Username: 3 to 20 letters, numbers, dots or underscores.');
      const t=await sb.from('profiles').select('id').eq('username',u).maybeSingle();
      if(t.data)throw new Error('That username is taken.');
      const r=await sb.auth.signUp({email,password:pw,options:{data:{username:u}}});
      if(r.error)throw r.error;
      if(!r.data.session){const s=await sb.auth.signInWithPassword({email,password:pw});if(s.error)throw new Error('Account created. Confirm it from the email we sent you, then sign in.')}
    }else{
      const s=await sb.auth.signInWithPassword({email,password:pw});
      if(s.error)throw new Error(/invalid/i.test(s.error.message)?'Wrong email or password.':s.error.message);
    }
    const {data}=await sb.auth.getSession();await setSession(data.session);
    toast(L('Welcome, ','Bienvenue, ')+nameOf(ME));
  }catch(x){err.textContent=x.message||'Something went wrong. Try again.'}
  b.disabled=false;
}

/* ---------- tabs ---------- */
const HASH={map:'map',rides:'rides',videos:'videos',inbox:'messages',profile:'profile'};
const onTab={map:()=>{if(map)map.resize();kick()},rides:loadRides,videos:openVideos,inbox:loadInbox,profile:renderProfile};
function go(t){
  if(!onTab[t])t='map';
  if(TAB==='videos'&&t!=='videos')pauseVideos();
  TAB=t;
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-'+t));
  $$('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.tab===t));
  document.body.classList.toggle('dark',t==='videos');
  if(t==='inbox')$('#ibadge').classList.add('hide');
  try{history.replaceState(null,'','#'+HASH[t])}catch(e){}
  onTab[t]();
}
function refreshTab(){if(TAB!=='map')onTab[TAB]()}
function fromHash(){const h=location.hash.slice(1);const t=Object.keys(HASH).find(k=>HASH[k]===h);if(t&&t!==TAB)go(t)}

/* ================= MAP ================= */
const S={pos:null,shown:null,prev:null,acc:99,speed:0,head:0,mr:null,cz:null,cp:null,cb:null,pad:0,lastFix:0,lastFixAt:0,follow:true,p3d:LS.get('tn_3d',true),route:null,dest:null,nav:false,idx:0,off:0,lastReroute:0,trip:null,alerted:new Set(),alertId:null,lim:null,over:false,demo:null,wake:null,saved:0};
let map=null,mapReady=false,BLD=[];
const EMPTY={type:'FeatureCollection',features:[]};
const mapCenter=()=>{try{return map.getCenter().toArray()}catch(e){return LS.get('tn_last',[4.3528,50.8466])}};
if(window.maplibregl){
  map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:LS.get('tn_last',[4.3528,50.8466]),zoom:15.5,pitch:S.p3d?45:0,maxPitch:65,attributionControl:false,fadeDuration:0,antialias:false,pixelRatio:Math.min(window.devicePixelRatio||1,2)});
  map.addControl(new maplibregl.AttributionControl({compact:true}),'bottom-right');
  map.on('load',()=>{
    const lays=map.getStyle().layers;
    // street and city names in the app language (Bruxelles / Brussels)
    lays.filter(l=>l.type==='symbol').forEach(l=>{try{const tf=map.getLayoutProperty(l.id,'text-field');if(tf&&/name/.test(JSON.stringify(tf))&&!/ref|housenumber/.test(JSON.stringify(tf)))map.setLayoutProperty(l.id,'text-field',['coalesce',['get','name:'+LANG],['get','name:latin'],['get','name']])}catch(e){}});
    BLD=lays.filter(l=>l.type==='fill-extrusion').map(l=>l.id);
    if(!BLD.length){try{map.addLayer({id:'b3d',type:'fill-extrusion',source:'openmaptiles','source-layer':'building',minzoom:14.5,paint:{'fill-extrusion-color':'#dde1e6','fill-extrusion-height':['coalesce',['get','render_height'],8],'fill-extrusion-base':['coalesce',['get','render_min_height'],0],'fill-extrusion-opacity':.9}});BLD=['b3d']}catch(e){}}
    map.addSource('zones',{type:'geojson',data:EMPTY});
    map.addLayer({id:'zones',type:'fill',source:'zones',paint:{'fill-color':['get','c'],'fill-opacity':.14}});
    map.addSource('route',{type:'geojson',data:EMPTY});
    map.addLayer({id:'route-case',type:'line',source:'route',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#0d47a1','line-width':12}});
    map.addLayer({id:'route-line',type:'line',source:'route',layout:{'line-join':'round','line-cap':'round'},paint:{'line-color':'#4285F4','line-width':8}});
    // arrows along the route
    try{
      const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.translate(24,24);x.fillStyle='#fff';
      x.beginPath();x.moveTo(11,0);x.lineTo(-7,-10);x.lineTo(-2.5,0);x.lineTo(-7,10);x.closePath();x.fill();
      map.addImage('route-arrow',x.getImageData(0,0,48,48),{pixelRatio:2});
      map.addLayer({id:'route-arrows',type:'symbol',source:'route',layout:{'symbol-placement':'line','symbol-spacing':84,'icon-image':'route-arrow','icon-size':.62,'icon-allow-overlap':true,'icon-ignore-placement':true}});
    }catch(e){}
    // cycle paths in green, under the labels: where a scooter is safest
    try{
      const firstSym=(lays.find(l=>l.type==='symbol')||{}).id;
      if(map.getSource('openmaptiles')){
        const f=['all',['==',['get','class'],'path'],['==',['get','subclass'],'cycleway']];
        map.addLayer({id:'cyc-case',type:'line',source:'openmaptiles','source-layer':'transportation',minzoom:12.5,filter:f,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#ffffff','line-opacity':.9,'line-width':['interpolate',['exponential',1.4],['zoom'],12.5,1.8,18,8.5]}},firstSym);
        map.addLayer({id:'cyc-line',type:'line',source:'openmaptiles','source-layer':'transportation',minzoom:12.5,filter:f,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#1fa463','line-width':['interpolate',['exponential',1.4],['zoom'],12.5,.9,18,4.6]}},firstSym);
      }
    }catch(e){}
    // fewer shop icons when zoomed out, so streets and your route stay readable
    try{lays.forEach(l=>{if(l['source-layer']==='poi'&&l.type==='symbol'&&!/transit|rail|station|subway|bus/.test(l.id)){const mx=l.maxzoom||24;if(mx>16)map.setLayerZoomRange(l.id,Math.max(l.minzoom||0,16),mx)}})}catch(e){}
    // the 3D scooter
    try{
      if(window.TNScooter){
        sc3d=TNScooter.create(map);
        sc3d.onFade=a=>{if(meEl)meEl.style.opacity=String(Math.max(0,1-a))};
        map.addLayer(sc3d);
        if(S.shown)kick();
      }
    }catch(e){sc3d=null;if(meEl)meEl.style.opacity='1'}
    mapReady=true;apply3D();drawZones();drawRoute();
    // keep the number of map pins small: only what is near the screen
    let mvT=0;map.on('moveend',()=>{if(mvT)return;mvT=setTimeout(()=>{mvT=0;renderReports(true);renderMapData()},700)});
    // north button
    const nb=$('#north');
    if(nb){nb.setAttribute('aria-label',L('Face north','Nord en haut'));
      const upd=()=>{const b=map.getBearing();nb.classList.toggle('hide',Math.abs(b)<1.5||(S.follow&&(S.nav||S.speed>1.4)));$('#north svg').style.transform='rotate('+(-b)+'deg)'};
      map.on('rotate',upd);map.on('rotateend',upd);}
  });
  let errAt=0;map.on('error',e=>{const m=String((e&&e.error&&e.error.message)||'');if(/style|Failed to fetch/i.test(m)&&Date.now()-errAt>20000){errAt=Date.now();toast(L('Map is not loading. Check your connection.','La carte ne charge pas. Vérifie ta connexion.'))}});
  map.on('dragstart',()=>{S.follow=false;$('#recenter').classList.remove('hide')});
  // pinch-zoom while riding: keep your zoom instead of snapping back
  map.on('zoomstart',e=>{if(e.originalEvent&&S.follow)S.userZoom=true});
  map.on('zoomend',e=>{if(!S.userZoom)return;S.userZoom=false;if(S.cz!=null){S.cz=map.getZoom();S.zoff=Math.max(-3,Math.min(3.5,S.cz-(17.6-Math.min(1.5,S.speed*3.6/28))))}});
}else{
  $('#map').innerHTML='<div class="empty"><h3>Map unavailable</h3><p>Check your internet connection, then reopen TrottiNav.</p></div>';
}
function apply3D(){
  $('#b3d').textContent=S.p3d?'3D':'2D';
  if(!mapReady)return;
  BLD.forEach(id=>{try{map.setLayoutProperty(id,'visibility',S.p3d?'visible':'none')}catch(e){}});
}

/* the rider: a small scooter seen from above */
const SCOOTER='<svg viewBox="0 0 64 64" aria-hidden="true"><circle class="halo" cx="32" cy="32" r="30"/><ellipse cx="34" cy="34.5" rx="9.5" ry="24" fill="rgba(0,0,0,.2)"/><rect x="28" y="45" width="8" height="13" rx="4" fill="#20262d"/><rect x="28" y="7" width="8" height="13" rx="4" fill="#20262d"/><rect class="deck" x="24.5" y="18" width="15" height="31" rx="6.5" stroke="#fff" stroke-width="2.6"/><rect x="28.5" y="36" width="7" height="8" rx="2" fill="rgba(255,255,255,.4)"/><rect x="29.8" y="12" width="4.4" height="10" rx="2" fill="#fff"/><rect x="17" y="10.5" width="30" height="5.2" rx="2.6" fill="#20262d" stroke="#fff" stroke-width="1.6"/></svg>';
let me=null,meAdded=false,sc3d=null,meEl=null;
if(map){const el=document.createElement('div');el.className='me';el.innerHTML=SCOOTER;meEl=el;me=new maplibregl.Marker({element:el,rotationAlignment:'map',pitchAlignment:'map'})}

/* long-press or right-click a spot to route there */
let lp;
if(map){
  map.on('touchstart',e=>{clearTimeout(lp);if(S.nav||!e.originalEvent||e.originalEvent.touches.length!==1)return;const ll=e.lngLat;lp=setTimeout(()=>setDest({name:L('Dropped pin','Point choisi'),sub:'',ll:[ll.lng,ll.lat]}),650)});
  ['touchend','touchmove','dragstart','zoomstart'].forEach(ev=>map.on(ev,()=>clearTimeout(lp)));
  map.on('contextmenu',e=>{if(!S.nav)setDest({name:L('Dropped pin','Point choisi'),sub:'',ll:[e.lngLat.lng,e.lngLat.lat]})});
}

/* ---------- GPS: always on, Waze-style speed ---------- */
function startGPS(){
  if(!('geolocation' in navigator)){toast('Location is not available on this device.');return}
  motionStart();compassStart();
  navigator.geolocation.watchPosition(onFix,e=>{if(S.demo)return;if(e.code===1)toast('Allow location access so TrottiNav can show your speed.');else{S.acc=99;$('#gpsw').classList.remove('hide')}},{enableHighAccuracy:true,maximumAge:0,timeout:15000});
}
/* ---------- speed engine ----------
   Kalman filter on speed + acceleration. Satellite (Doppler) speed when the phone gives it,
   otherwise speed from positions over a 1-4 s window. The motion sensor fills the gaps
   between GPS fixes once it has learned how the phone is mounted. Shown 10 times a second. */
const SP={v:0,a:0,P:[[4,0],[0,1]],t:0,hist:[],rej:0,dop0:0,
  mo:{on:false,asked:false,acc:[0,0,0],n:0,sum:[0,0,0],cnt:0,g:null,w:[0,0,0],Rm:null,fit:0,samples:0,lastV:null,lastT:0},shown:0,disp:0};
window.TNSP=SP;
function spPredict(st,dt,u){
  // state [v,a]; acceleration slowly returns to 0 unless the motion sensor says otherwise
  const e=Math.exp(-dt/.7);let v=st.v+st.a*dt,a=st.a*e;
  if(u!=null){a=a*.3+u*.7;v=st.v+a*dt}
  const P=st.P,F=[[1,dt],[0,e]];
  const FP=[[F[0][0]*P[0][0]+F[0][1]*P[1][0],F[0][0]*P[0][1]+F[0][1]*P[1][1]],[F[1][1]*P[1][0],F[1][1]*P[1][1]]];
  const nP=[[FP[0][0]*F[0][0]+FP[0][1]*F[0][1]+.15*dt,FP[0][1]*F[1][1]],[FP[1][0]*F[0][0]+FP[1][1]*F[0][1],FP[1][1]*F[1][1]+2.5*dt]];
  return {v:Math.max(0,v),a:Math.max(-4.5,Math.min(3.5,a)),P:nP}
}
function spUpdate(z,R){
  const P=SP.P,S_=P[0][0]+R,K0=P[0][0]/S_,K1=P[1][0]/S_,y=z-SP.v;
  SP.v=Math.max(0,SP.v+K0*y);SP.a=Math.max(-4.5,Math.min(3.5,SP.a+K1*y));
  SP.P=[[(1-K0)*P[0][0],(1-K0)*P[0][1]],[P[1][0]-K1*P[0][0],P[1][1]-K1*P[0][1]]];
}
// speed from positions: 2-D Kalman filter on position + velocity (used when the phone gives no satellite speed)
const PK={o:null,x:null,t:0};
function pkAxis(){return {p:0,v:0,P:[[100,0],[0,25]]}}
function posKF(ll,t,acc){
  if(!PK.o||!PK.t||t-PK.t>8000){PK.o=ll;PK.x=[pkAxis(),pkAxis()];PK.t=t;PK.n=0}
  const mx=(ll[0]-PK.o[0])*111320*Math.cos(PK.o[1]*Math.PI/180),my=(ll[1]-PK.o[1])*111320,dt=Math.max(0,(t-PK.t)/1000);PK.t=t;
  const q=4,r=Math.pow(Math.max(2,acc*.5),2);
  [mx,my].forEach((z,i)=>{const A=PK.x[i],P=A.P;
    A.p+=A.v*dt;
    const p00=P[0][0]+dt*(P[1][0]+P[0][1])+dt*dt*P[1][1]+q*dt*dt*dt/3,p01=P[0][1]+dt*P[1][1]+q*dt*dt/2,p11=P[1][1]+q*dt;
    if(PK.n===0){A.p=z;A.v=0;A.P=[[r,0],[0,25]];return}
    const S_=p00+r,k0=p00/S_,k1=p01/S_,y=z-A.p;
    A.p+=k0*y;A.v+=k1*y;A.P=[[(1-k0)*p00,(1-k0)*p01],[p01-k1*p00,p11-k1*p01]]});
  PK.n++;
  const vx=PK.x[0].v,vy=PK.x[1].v,va=PK.x[0].P[1][1]+PK.x[1].P[1][1];
  const sd=Math.sqrt(va/2),vr=Math.hypot(vx,vy),v=vr<Math.min(1.4,.6+.8*sd)?0:vr;
  return PK.n<3?null:{v,sd,dir:vr>.9?(Math.atan2(vx,vy)*180/Math.PI+360)%360:null,p:[PK.o[0]+PK.x[0].p/(111320*Math.cos(PK.o[1]*Math.PI/180)),PK.o[1]+PK.x[1].p/111320]}
}
function onFix(p,demo){
  if(S.demo&&!demo)return;
  const c=p.coords,now=Date.now(),pt=p.timestamp||now,t=(pt>now-2500&&pt<=now+500)?Math.min(pt,now):now,ll=[c.longitude,c.latitude],acc=c.accuracy||50;
  const dop=(typeof c.speed==='number'&&isFinite(c.speed)&&c.speed>=0)?c.speed:null; // satellite (Doppler) speed, like Waze
  S.fixes=(S.fixes||[]).filter(x=>now-x<10000);S.fixes.push(now);
  let d=0,dt=1;
  if(S.prev){
    dt=(t-S.prev.t)/1000;d=dist(S.prev.ll,ll);
    if(dt<=0)return;
    if(d/dt>45&&acc>15&&SP.rej<3){SP.rej++;return} // ignore GPS jumps (but never get stuck)
    if(acc>90&&S.acc<30&&now-S.lastFix<8000&&SP.rej<4){SP.rej++;return} // a weak fix after good ones is usually a cell-tower guess
    SP.rej=0;
    if(d>Math.max(3,acc*0.4)&&!useCompass())S.head=bearing(S.prev.ll,ll);
    if(S.trip&&acc<35&&d<250){S.trip.d+=d;if(SP.v>0.8)S.trip.mt+=dt}
  }
  const ps=posKF(ll,t,acc);
  S.fixAge=Math.max(0,Math.min(1,(now-t)/1000));
  S.kfPos=ps?ps.p:ll;                       // smoothed position, used to draw the scooter
  if(ps&&ps.dir!=null)S.mdir=ps.dir;else if(!ps||ps.v<.6)S.mdir=null;   // direction you are really moving in
  // pick the measurement
  let z=null,R=1,src='calc';
  if(dop!=null){
    if(dop<.25&&ps&&ps.v>2.5&&ps.v>2*ps.sd){SP.dop0++}else SP.dop0=0;           // phone says 0 while clearly moving
    if(SP.dop0===0){z=dop;const sd=.25+.006*acc+.02*dop;R=sd*sd;src='sat'}
  }
  if(z==null&&ps){z=ps.v;R=ps.sd*ps.sd;src='calc'}
  // advance the filter to the fix time, then correct it
  if(SP.t){const pr=spPredict(SP,Math.min(3,Math.max(0,(t-SP.t)/1000)),null);SP.v=pr.v;SP.a=pr.a;SP.P=pr.P}
  SP.t=t;
  if(z!=null&&src==='calc'){
    const dtc=Math.max(.3,(t-(SP.tc||t-1000))/1000);SP.a=Math.max(-4.5,Math.min(3.5,SP.a*.5+.5*(z-SP.v)/dtc));SP.v=z;SP.P=[[R,0],[0,1]];SP.tc=t;
    if(z<1&&SP.v<1){SP.v=0;SP.a=0}
  }else if(z!=null){
    spUpdate(z,R);
    const still=(src==='sat'?z<.45:z<.7)&&(!ps||ps.v<1||ps.sd>2);
    if(still&&SP.v<1.2){SP.v=0;SP.a=0}
    motionLearn(src==='sat'?z:null,t);
  }
  S.src=src;S.raw=z==null?0:z;
  if(typeof c.heading==='number'&&isFinite(c.heading)&&SP.v>1.4)S.head=c.heading;
  if(useCompass())S.head=CP.h;
  S.speed=SP.v;
  S.acc=acc;S.lastFix=now;S.prev={ll,t};S.pos=ll;
  if(S.trip&&src==='sat')S.trip.max=Math.max(S.trip.max,Math.min(SP.v,dop||SP.v)*3.6);
  else if(S.trip&&ps&&ps.sd<1)S.trip.max=Math.max(S.trip.max,SP.v*3.6);
  if(S.lastFix-S.saved>15000){S.saved=S.lastFix;LS.set('tn_last',ll)}
  moveTo(ll);nav();checkAhead();fetchLimit();speedTick();
}
/* motion sensor: learns which way the phone faces from GPS speed changes, then predicts between fixes */
function motionStart(){
  const M=SP.mo;if(M.on||!('DeviceMotionEvent' in window))return;
  const go=()=>{if(M.on)return;M.on=true;addEventListener('devicemotion',e=>{
    const a=e.acceleration,g=e.accelerationIncludingGravity;if(!a||a.x==null)return;
    M.acc=[a.x,a.y,a.z];M.sum[0]+=a.x;M.sum[1]+=a.y;M.sum[2]+=a.z;M.cnt++;
    const u=M.w[0]*a.x+M.w[1]*a.y+M.w[2]*a.z;M.u=(M.u||0)*.88+u*.12; // smoothed forward acceleration
    if(g&&g.x!=null){const n=Math.hypot(g.x,g.y,g.z)||1,gv=[g.x/n,g.y/n,g.z/n];
      if(!M.g)M.g=gv;else{const dot=M.g[0]*gv[0]+M.g[1]*gv[1]+M.g[2]*gv[2];
        if(dot<.9){M.w=[0,0,0];M.Rm=null;M.fit=0;M.samples=0}            // phone moved in the mount or hand: learn again
        M.g=[M.g[0]*.98+gv[0]*.02,M.g[1]*.98+gv[1]*.02,M.g[2]*.98+gv[2]*.02]}}
  },{passive:true})};
  if(typeof DeviceMotionEvent.requestPermission==='function'){
    if(M.asking)return;M.asking=true; // iPhone: needs a tap, so this is tried again on Start
    DeviceMotionEvent.requestPermission().then(r=>{M.asking=false;if(r==='granted')go()}).catch(()=>{M.asking=false});
  }else go();
}
function motionLearn(vSat,t){
  const M=SP.mo;if(!M.on)return;
  const m=M.cnt?[M.sum[0]/M.cnt,M.sum[1]/M.cnt,M.sum[2]/M.cnt]:null;M.sum=[0,0,0];M.cnt=0;
  if(vSat==null||M.lastV==null||!m){M.lastV=vSat;M.lastT=t;return}
  const dt=(t-M.lastT)/1000,ag=(vSat-M.lastV)/dt;M.lastV=vSat;M.lastT=t;
  if(dt<.5||dt>2.5||Math.abs(ag)>5)return;
  const mm=Math.hypot(m[0],m[1],m[2]);if(Math.abs(ag)<.2&&mm<.25){M.fit=M.fit*.97+.03*(Math.abs(M.w[0]*m[0]+M.w[1]*m[1]+M.w[2]*m[2])<.3?1:0);return} // cruising: nothing to learn
  // recursive least squares: ag ≈ w·m
  if(!M.Rm)M.Rm=[[50,0,0],[0,50,0],[0,0,50]];
  const P=M.Rm,Pm=[0,1,2].map(i=>P[i][0]*m[0]+P[i][1]*m[1]+P[i][2]*m[2]),den=.995+m[0]*Pm[0]+m[1]*Pm[1]+m[2]*Pm[2],k=Pm.map(x=>x/den);
  const pred=M.w[0]*m[0]+M.w[1]*m[1]+M.w[2]*m[2],err=ag-pred;
  M.w=M.w.map((w,i)=>w+k[i]*err);
  M.Rm=[0,1,2].map(i=>[0,1,2].map(j=>(P[i][j]-k[i]*Pm[j])/.995));
  M.samples++;
  // fit quality: how well the sensor explained the change (smoothed)
  const ok=Math.abs(ag)>.15?1-Math.min(1,Math.abs(err)/Math.max(.3,Math.abs(ag))):(Math.abs(err)<.3?1:0);
  M.fit=M.fit*.85+ok*.15;
}
function motionAccel(){
  const M=SP.mo;if(!M.on||M.samples<8||M.fit<.55)return null;
  return Math.max(-4,Math.min(3,M.u||0))
}
/* live speed, 10 times a second: predicts between GPS fixes so the number moves smoothly and without lag */
function liveSpeed(){
  if(!SP.t)return 0;
  const age=(Date.now()-SP.t)/1000;
  if(S.lastFix&&Date.now()-S.lastFix>3000){ // fixes stopped (stopped riding, tunnel): bring it down instead of freezing
    const k=Math.pow(.55,(Date.now()-S.lastFix-3000)/1000);return SP.v*k<.3?0:SP.v*k}
  const pr=spPredict(SP,Math.min(1.5,Math.max(0,age)),motionAccel());
  // never run far ahead of the last measurement
  const lead=motionAccel()!=null?1.4:.7;
  return Math.max(0,Math.min(pr.v,SP.v+lead),SP.v-lead*1.5)
}
function speedTick(){
  const v=liveSpeed();
  SP.disp=SP.disp+(v-SP.disp)*.15;if(v<.55&&SP.disp<.6)SP.disp=v<.3?0:SP.disp*.5;
  const shownV=SP.disp<.55?0:SP.disp;
  S.vNow=shownV;
  if(Math.round(shownV*3.6)!==SP.shown||S.over!==(!!S.lim&&shownV*3.6>S.lim+2)){SP.shown=Math.round(shownV*3.6);hud()}
}
setInterval(()=>{if(SP.t&&!document.hidden){speedTick();if(S.lastFix&&Date.now()-S.lastFix>3000)S.speed=SP.disp}},20); // 50 times per second

/* compass: turn the phone and the scooter on the map turns with it (iPhone + Android) */
const CP={on:false,asking:false,h:null,t:0};
function compassStart(){
  if(CP.on||!('DeviceOrientationEvent' in window))return;
  const scr=()=>((screen.orientation&&screen.orientation.angle)||window.orientation||0);
  const set=h=>{if(h==null||!isFinite(h))return;h=(h+scr()+360)%360;const nh=CP.h==null?h:(CP.h+angDiff(CP.h,h)*.35+360)%360;CP.t=Date.now();
    if(CP.h!=null&&Math.abs(angDiff(CP.h,nh))<.3)return; // too small to see: do not redraw the map
    CP.h=nh;if(useCompass()){S.head=CP.h;kick()}};
  const go=()=>{if(CP.on)return;CP.on=true;
    if('ondeviceorientationabsolute' in window)addEventListener('deviceorientationabsolute',e=>{if(e.alpha!=null)set(360-e.alpha)},{passive:true});
    else addEventListener('deviceorientation',e=>{if(e.webkitCompassHeading!=null)set(e.webkitCompassHeading);else if(e.absolute&&e.alpha!=null)set(360-e.alpha)},{passive:true})};
  if(typeof DeviceOrientationEvent.requestPermission==='function'){
    if(CP.asking)return;CP.asking=true; // iPhone: needs a tap
    DeviceOrientationEvent.requestPermission().then(r=>{CP.asking=false;if(r==='granted')go()}).catch(()=>{CP.asking=false});
  }else go();
}
// compass when you're standing or going slowly; GPS direction when riding (more reliable at speed)
function useCompass(){return CP.h!=null&&Date.now()-CP.t<2000&&(S.vNow??S.speed)<2.2}
// ask for the phone sensors automatically: Android allows them straight away; iPhone shows "Allow / Don't allow" on the first tap
function sensorsAsk(){if(!CP.on)compassStart();if(!SP.mo.on)motionStart()}
['touchend','click'].forEach(ev=>addEventListener(ev,sensorsAsk,{passive:true}));
function sensorBanner(){
  const need=(window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==='function')||(window.DeviceOrientationEvent&&typeof DeviceOrientationEvent.requestPermission==='function');
  if(!need||!/iPhone|iPad|Macintosh/.test(navigator.userAgent)||LS.get('tn_sens',0))return;
  const b=document.createElement('div');b.id='sensb';
  b.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 90px);z-index:60;background:#fff;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:14px 16px;font:15px/1.35 system-ui;color:#202124;display:flex;gap:12px;align-items:center';
  b.innerHTML=`<span style="flex:1">${L('Allow the phone sensors for a precise speed and a scooter that turns with your phone.','Autorise les capteurs du téléphone pour une vitesse précise et une trottinette qui tourne avec ton téléphone.')}</span><button style="border:0;background:#1A73E8;color:#fff;font-weight:700;border-radius:12px;padding:10px 14px;font-size:15px">${L('Allow','Autoriser')}</button>`;
  b.querySelector('button').onclick=()=>{sensorsAsk();LS.set('tn_sens',1);b.remove()};
  document.body.appendChild(b);
}
setTimeout(sensorBanner,1500);

/* smooth movement: the scooter glides between GPS fixes.
   It is drawn a little ahead along your direction (so it never lags one fix behind), stays put when you
   stand still (no GPS wandering) and sticks to the route while you navigate. */
let raf=0,lastFr=0,hold=null;
const DR_=Math.PI/180;
function moveTo(ll){
  if(!map)return;
  S.fixLL=S.kfPos||ll;S.fixT=performance.now()-(S.fixAge||0)*1000; // a fix is already a bit old when it reaches us
  if(!meAdded){S.shown=ll.slice();me.setLngLat(ll).addTo(map);meAdded=true;if(!S.route)map.jumpTo({center:ll})}
  kick();
}
function kick(){if(S.shown&&map&&!raf){lastFr=performance.now();raf=requestAnimationFrame(frame)}}
function routeSnap(p){ // nearest point on the route + its direction
  const r=S.route;if(!r||!S.nav)return null;
  const c=r.coords,lo=Math.max(0,S.idx-3),hi=Math.min(c.length-1,S.idx+3),k=111320*Math.cos(p[1]*DR_);let best=null;
  for(let i=lo;i<hi;i++){
    const ax=(c[i][0]-p[0])*k,ay=(c[i][1]-p[1])*111320,dx=(c[i+1][0]-c[i][0])*k,dy=(c[i+1][1]-c[i][1])*111320,l2=dx*dx+dy*dy;
    let u=l2?-(ax*dx+ay*dy)/l2:0;u=Math.max(0,Math.min(1,u));
    const qx=ax+dx*u,qy=ay+dy*u,d=Math.hypot(qx,qy);
    if(!best||d<best.d)best={d,pt:[p[0]+qx/k,p[1]+qy/111320],br:(Math.atan2(dx,dy)/DR_+360)%360}
  }
  return best;
}
function frame(now){
  raf=0;if(!map||!S.fixLL||!S.shown)return;
  const dt=Math.min(.1,Math.max(.001,(now-lastFr)/1000));lastFr=now;
  const v=S.vNow??S.speed,moving=v>.7;
  // where you are right now
  let t=S.fixLL,th=S.head;
  if(moving){
    const br=S.mdir!=null?S.mdir:(!useCompass()?S.head:null);
    if(br!=null){const d=v*Math.min(1.5,(now-S.fixT)/1000+.12);t=[t[0]+d*Math.sin(br*DR_)/(111320*Math.cos(t[1]*DR_)),t[1]+d*Math.cos(br*DR_)/111320]}
    hold=null;
  }else{
    if(!hold||dist(hold,t)>Math.max(7,S.acc*.9))hold=t;
    t=hold;
  }
  const sn=routeSnap(t);
  if(sn){const w=Math.max(0,Math.min(1,(20-sn.d)/10));
    if(w>0){t=[t[0]+(sn.pt[0]-t[0])*w,t[1]+(sn.pt[1]-t[1])*w];if(v>1.5&&w>.5)th=sn.br}}
  const k=1-Math.exp(-dt/(moving?.13:.3));
  const far=dist(S.shown,t)>120;
  const p=far?t:[S.shown[0]+(t[0]-S.shown[0])*k,S.shown[1]+(t[1]-S.shown[1])*k];
  const hd=angDiff(S.mr==null?th:S.mr,th);
  S.mr=S.mr==null?th:(S.mr+hd*(1-Math.exp(-dt/.09))+360)%360;
  const lt=moving?Math.max(-11,Math.min(11,hd*.35)):0;S.lean=(S.lean||0)+(lt-(S.lean||0))*(1-Math.exp(-dt/.25));
  S.shown=p;
  me.setLngLat(p).setRotation(S.mr);
  if(sc3d&&sc3d.ok)sc3d.set(p,S.mr,S.lean);
  let busy=moving||dist(p,t)>.03||Math.abs(hd)>.4||Math.abs(S.lean)>.3;
  if(S.follow&&TAB==='map'&&!document.hidden){
    const drive=S.nav||S.speed>1.4;
    const tpad=drive?Math.round(innerHeight*0.3):0;
    S.pad+=(tpad-S.pad)*0.12;if(Math.abs(tpad-S.pad)<1)S.pad=tpad;else busy=true;
    const opt={center:p,padding:{top:S.pad,bottom:0,left:0,right:0}};
    if(drive){
      if(S.cz==null){S.cz=map.getZoom();S.cp=map.getPitch();S.cb=map.getBearing()}
      if(!S.userZoom){
        const tz=Math.max(14,Math.min(21,17.6-Math.min(1.5,S.speed*3.6/28)+(S.zoff||0))),tp=S.p3d?60:0;
        S.cz+=(tz-S.cz)*0.08;S.cp+=(tp-S.cp)*0.12;S.cb=(S.cb+angDiff(S.cb,S.mr)*0.12+360)%360;
        opt.zoom=S.cz;opt.pitch=S.cp;opt.bearing=S.cb;
        if(Math.abs(tz-S.cz)>0.01||Math.abs(tp-S.cp)>0.3||Math.abs(angDiff(S.cb,S.mr))>0.3)busy=true;
      }
    }else S.cz=null;
    // only touch the camera when something changed, so a standing scooter costs no battery
    const c=map.getCenter(),pd=map.getPadding?map.getPadding().top:0;
    if(Math.abs(c.lng-p[0])>1e-8||Math.abs(c.lat-p[1])>1e-8||Math.abs(pd-S.pad)>.2||(opt.zoom!=null&&(Math.abs(map.getZoom()-opt.zoom)>1e-4||Math.abs(map.getPitch()-opt.pitch)>1e-3||Math.abs(map.getBearing()-opt.bearing)>1e-3)))map.jumpTo(opt);
  }
  if(busy)raf=requestAnimationFrame(frame);
}
function recenter(){
  S.follow=true;$('#recenter').classList.add('hide');
  if(!S.pos){toast('Waiting for GPS…');return}
  if(!S.nav&&S.speed<=1.4&&map)map.easeTo({center:S.pos,zoom:Math.max(map.getZoom(),16),duration:500});
  setTimeout(kick,520);
}

/* ---------- speed display ---------- */
let wakeBusy=false;
async function wake(){if(wakeBusy||S.wake||!navigator.wakeLock||document.visibilityState!=='visible')return;wakeBusy=true;try{S.wake=await navigator.wakeLock.request('screen');S.wake.addEventListener('release',()=>{S.wake=null})}catch(e){}wakeBusy=false}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(S.nav)wake();kick()}});
function hud(){
  const k=(S.vNow??S.speed)*3.6,lim=S.lim,over=!!lim&&k>lim+2;
  $('#spv').textContent=Math.round(k);
  $('#speed').classList.toggle('fast',over);
  const lv=$('#limv');lv.textContent=lim||'';lv.classList.toggle('hide',!lim);
  const g=$('#gpsw');g.textContent=L('Weak GPS','GPS faible')+' ± '+Math.round(Math.min(S.acc,999))+' m';g.classList.toggle('hide',!S.pos||S.acc<=25);
  if(over&&!S.over)vibrate([250,100,250]);
  S.over=over;
  if(S.nav||S.speed>1.7)wake();
}

/* ---------- live GPS details ---------- */
let sdTimer=0,sdN=0;
function speedInfo(){
  const needAsk=typeof window.DeviceMotionEvent!=='undefined'&&typeof DeviceMotionEvent.requestPermission==='function'&&!SP.mo.on&&/iPhone|iPad|Macintosh/.test(navigator.userAgent);
  sheet(`<h2>${L('Speed','Vitesse')}</h2><div class="sdbig"><b id="sd-v">0.0</b><span>km/h</span></div>
  <div class="sdgrid"><div><span>${L('Source','Source')}</span><b id="sd-src">–</b></div><div><span>${L('GPS updates','Mises à jour GPS')}</span><b id="sd-hz">–</b></div><div><span>${L('Accuracy','Précision')}</span><b id="sd-acc">–</b></div><div><span>${L('Last GPS fix','Dernier signal GPS')}</span><b id="sd-age">–</b></div><div><span>${L('Motion sensor','Capteur de mouvement')}</span><b id="sd-mo">–</b></div><div><span>${L('Screen refresh','Affichage')}</span><b>${L('50 per second','50 par seconde')}</b></div></div>
  ${needAsk?`<button class="btn" data-act="motion" style="width:100%;margin:6px 0 10px">${L('Use the motion sensor','Utiliser le capteur de mouvement')}</button>`:''}
  <p class="hint" style="padding:0">${L('Your speed comes from the satellites (like Waze) and is filtered to remove GPS noise. Between satellite readings, TrottiNav predicts your speed 50 times per second, and uses the motion sensor once it has learned how your phone is mounted. For the best result, mount the phone on the handlebar and ride with a clear view of the sky.','Ta vitesse vient des satellites (comme Waze) et elle est filtrée pour enlever le bruit du GPS. Entre deux signaux, TrottiNav calcule ta vitesse 50 fois par seconde, et utilise le capteur de mouvement dès qu’il a appris comment ton téléphone est fixé. Pour le meilleur résultat, fixe le téléphone au guidon et roule à ciel ouvert.')}</p>`);
  const up=()=>{
    if(!$('#sd-v')){clearInterval(sdTimer);return}
    $('#sd-v').textContent=dec(((S.vNow??S.speed)*3.6).toFixed(1));
    if(sdN++%12)return;
    const n=(S.fixes||[]).filter(x=>Date.now()-x<10000).length,M=SP.mo;
    $('#sd-src').textContent=!S.pos?L('Waiting for GPS','En attente du GPS'):S.src==='sat'?L('Satellite speed','Vitesse satellite'):L('From positions','Calculée (positions)');
    $('#sd-hz').textContent=n>1?dec((n/10).toFixed(1))+L(' per second',' par seconde'):'–';
    $('#sd-acc').textContent=S.pos?'± '+Math.round(S.acc)+' m':'–';
    $('#sd-age').textContent=S.lastFix?(a=>L(a+' s ago','il y a '+a+' s'))(dec(((Date.now()-S.lastFix)/1000).toFixed(1))):'–';
    $('#sd-mo').textContent=!M.on?L('Off','Désactivé'):motionAccel()!=null?L('Active','Actif'):L('Learning…','Apprentissage…');
  };
  clearInterval(sdTimer);sdN=0;sdTimer=setInterval(up,20);up();
}

/* ---------- road speed limits (OpenStreetMap) ---------- */
function parseMax(v){
  v=String(v||'').toLowerCase().split(';')[0].trim();
  if(!v||v==='none'||v==='signals')return null;
  let m=v.match(/^(\d+)\s*mph/);if(m)return Math.round(+m[1]*1.609);
  if(/^\d+$/.test(v))return +v;
  m=v.match(/zone:?(\d+)/);if(m)return +m[1];
  if(v.includes('walk'))return 6;
  if(v.includes('living_street'))return 20;
  if(v.includes('urban'))return 50;
  if(v.includes('rural'))return v.startsWith('be-vlg')?70:90;
  if(v.includes('motorway'))return 120;
  m=v.match(/(\d+)/);return m?+m[1]:null;
}
let limBusy=false,limAt=null,limT=0;
async function fetchLimit(){
  if(limBusy||!S.pos)return;
  const now=Date.now(),moved=limAt?dist(limAt,S.pos):1e9;
  if(now-limT<8000||(moved<40&&now-limT<120000))return;
  limBusy=true;limAt=S.pos.slice();limT=now;
  const q=`[out:json][timeout:8];way(around:25,${S.pos[1].toFixed(6)},${S.pos[0].toFixed(6)})[highway][maxspeed];out tags geom;`;
  try{
    let j=null;
    for(const h of['https://overpass-api.de','https://overpass.kumi.systems']){
      try{const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),7000);const r=await fetch(h+'/api/interpreter?data='+encodeURIComponent(q),{signal:ctl.signal});clearTimeout(to);if(r.ok){j=await r.json();break}}catch(e){}
    }
    if(j){let best=null,bd=1e9;for(const w of j.elements||[]){const sp=parseMax(w.tags&&w.tags.maxspeed);if(!sp)continue;for(const g of w.geometry||[]){const d=dist(S.pos,[g.lon,g.lat]);if(d<bd){bd=d;best=sp}}}S.lim=best}
  }catch(e){}
  limBusy=false;hud();
}

/* ---------- search places (near you first, typo-tolerant) ---------- */
const norm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function tri(x){x='  '+norm(x)+' ';const o=new Set();for(let i=0;i<x.length-2;i++)o.add(x.slice(i,i+3));return o}
function sim0(q,t){const A=tri(q),B=tri(t);if(!A.size||!B.size)return 0;let n=0;for(const x of A)if(B.has(x))n++;const nq=norm(q),nt=norm(t);return Math.min(1,2*n/(A.size+B.size)+(nt.startsWith(nq)||nt.includes(' '+nq)?.3:0))}
function simil(q,t){const nq=norm(q),nt=norm(t);let best=sim0(nq,nt);const qw=nq.split(' ').length,tw=nt.split(' ');if(tw.length>qw)for(let i=0;i+qw<=tw.length;i++)best=Math.max(best,sim0(nq,tw.slice(i,i+qw).join(' '))*.95);return best}
const inBE=c=>!!c&&c[0]>2.4&&c[0]<6.5&&c[1]>49.4&&c[1]<51.6;
async function getJSON(u,ms=7000){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),ms);try{const r=await fetch(u,{signal:ac.signal});if(!r.ok)throw new Error(r.status);return await r.json()}finally{clearTimeout(tm)}}
async function geocode(q){
  const c=S.pos||mapCenter(),lang=encodeURIComponent((navigator.language||'en').slice(0,2)),pl=LANG==='fr'?'fr':'en';
  const near=inBE(c)?'&countrycodes=be':'';
  const nomi=getJSON(`https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=8&accept-language=${lang}${near}&viewbox=${(c[0]-.4).toFixed(3)},${(c[1]+.3).toFixed(3)},${(c[0]+.4).toFixed(3)},${(c[1]-.3).toFixed(3)}&bounded=0&q=${encodeURIComponent(q)}`)
    .then(a=>a.map(x=>{const d=x.address||{},name=x.name||String(x.display_name||'Place').split(',')[0];return{name,sub:[d.road&&d.road!==name?d.road+(d.house_number?' '+d.house_number:''):'',d.city||d.town||d.village||d.municipality||'',d.country||''].filter(Boolean).join(', '),ll:[+x.lon,+x.lat],cc:(d.country_code||'').toLowerCase()}})).catch(()=>null);
  const photon=getJSON(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=10&lat=${c[1].toFixed(4)}&lon=${c[0].toFixed(4)}&location_bias_scale=0.3&zoom=12&lang=${pl}`)
    .then(j=>(j.features||[]).map(f=>{const p=f.properties||{};return{name:p.name||[p.street,p.housenumber].filter(Boolean).join(' ')||'Place',sub:[p.street&&p.name?p.street+(p.housenumber?' '+p.housenumber:''):'',p.city||p.district||p.county||'',p.country||''].filter(Boolean).join(', '),ll:f.geometry.coordinates,cc:(p.countrycode||'').toLowerCase()}})).catch(()=>null);
  const [n,p]=await Promise.all([nomi,photon]);
  if(n==null&&p==null)return null;
  const out=[];
  for(const x of [...(n||[]),...(p||[])]){if(!x.ll||!isFinite(x.ll[0])||!isFinite(x.ll[1]))continue;if(out.some(y=>dist(y.ll,x.ll)<120&&norm(y.name)===norm(x.name)))continue;out.push(x)}
  const be=inBE(c);
  for(const x of out){x.km=dist(c,x.ll)/1000;x.sc=simil(q,x.name)*1.3+simil(q,x.name+' '+x.sub)*.6-Math.log10(1+x.km)*.5-(be&&x.cc&&x.cc!=='be'?.35:0)-(be&&x.km>60?.3:0)}
  out.sort((a,b)=>b.sc-a.sc);
  return out.slice(0,8);
}
/* saved places: home, work, favourites, frequent */
const PL=Object.assign({home:null,work:null,favs:[],rec:[]},LS.get('tn_places',{}));
const savePL=()=>LS.set('tn_places',PL);
let PLSET=null;
const pIco={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',work:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',clock:'M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7v5l3 2',pin:'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 7.5a2 2 0 1 0 0 4a2 2 0 1 0 0-4'};
const pi=(k,c)=>`<svg class="pi" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="${c||'currentColor'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${pIco[k]}"/></svg>`;
const kmTxt=x=>S.pos?' · '+fmtD(dist(S.pos,x.ll)):'';
let QP=[];
function quickPanel(){
  const box=$('#res');QP=[];
  if(PLSET){box.innerHTML=`<button disabled><span><small>${PLSET==='home'?L('Type your home address','Tape l’adresse de ton domicile'):PLSET==='work'?L('Type your work or school address','Tape l’adresse de ton travail ou école'):L('Search a place to save','Cherche un endroit à enregistrer')}</small></span></button>`;return}
  const row=(k,ic,col,name,sub,act)=>`<button data-act="${act}">${pi(ic,col)}<span><b>${esc(name)}</b><small>${esc(sub)}</small></span></button>`;
  let h='';
  h+=PL.home?row('home','home','#1A73E8',L('Home','Domicile'),PL.home.name+kmTxt(PL.home),'qp:home'):row('home','home','#1A73E8',L('Home','Domicile'),L('Tap to set your home','Touche pour enregistrer ton domicile'),'qset:home');
  h+=PL.work?row('work','work','#7B61FF',L('Work','Travail'),PL.work.name+kmTxt(PL.work),'qp:work'):row('work','work','#7B61FF',L('Work / school','Travail / école'),L('Tap to set it','Touche pour l’enregistrer'),'qset:work');
  PL.favs.slice(0,6).forEach((f,i)=>{h+=row('f','star','#F29900',f.name,(f.sub||'')+kmTxt(f),'qp:fav'+i)});
  const freq=PL.rec.filter(r=>!PL.favs.some(f=>dist(f.ll,r.ll)<60)&&!(PL.home&&dist(PL.home.ll,r.ll)<60)&&!(PL.work&&dist(PL.work.ll,r.ll)<60)).sort((a,b)=>(b.n||1)-(a.n||1)||b.t-a.t).slice(0,4);
  freq.forEach((f,i)=>{QP[i]=f;h+=row('r','clock','#80868B',f.name,((f.n||1)>1?L('Frequent','Fréquent')+' · ':'')+(f.sub||'')+kmTxt(f),'qp:rec'+i)});
  box.innerHTML=h;
}
function placeFor(k){if(k==='home')return PL.home;if(k==='work')return PL.work;if(k.startsWith('fav'))return PL.favs[+k.slice(3)];if(k.startsWith('rec'))return QP[+k.slice(3)];return null}
function savePlace(kind,x){
  const p={name:x.name,sub:x.sub||'',ll:x.ll};
  if(kind==='home')PL.home=p;else if(kind==='work')PL.work=p;else if(!PL.favs.some(f=>dist(f.ll,p.ll)<40))PL.favs.unshift(p);
  savePL();toast(kind==='home'?L('Home saved','Domicile enregistré'):kind==='work'?L('Work saved','Travail enregistré'):L('Added to favourites','Ajouté aux favoris'));
}
function starSheet(i){const x=RES[i];if(!x)return;STAR=x;
  sheet(`<h2>${L('Save this place','Enregistrer cet endroit')}</h2><p class="meta">${esc(x.name)}${x.sub?' · '+esc(x.sub):''}</p><div class="rgrid">
  <button data-act="saveas:home"><i style="background:#1A73E8">${pi('home','#fff')}</i>${L('Home','Domicile')}</button>
  <button data-act="saveas:work"><i style="background:#7B61FF">${pi('work','#fff')}</i>${L('Work','Travail')}</button>
  <button data-act="saveas:fav"><i style="background:#F29900">${pi('star','#fff')}</i>${L('Favourite','Favori')}</button></div>`)}
let STAR=null;
function localMatches(q){const all=[PL.home&&{...PL.home,tag:'home'},PL.work&&{...PL.work,tag:'work'},...PL.favs.map(f=>({...f,tag:'star'})),...PL.rec.map(f=>({...f,tag:'clock'}))].filter(Boolean);
  const seen=[];return all.map(x=>({...x,s:Math.max(simil(q,x.name),x.tag==='home'&&simil(q,L('home','maison'))>.6?1:0,x.tag==='home'&&simil(q,'domicile')>.6?1:0,x.tag==='work'&&simil(q,L('work','travail'))>.6?1:0)})).filter(x=>x.s>.55).sort((a,b)=>b.s-a.s).filter(x=>{if(seen.some(y=>dist(y.ll,x.ll)<60))return false;seen.push(x);return true}).slice(0,3)}
let RES=[],qt;
async function search(q){
  const box=$('#res');
  const loc=PLSET?[]:localMatches(q);
  RES=loc;const locH=loc.map((x,i)=>`<button data-act="pickl" data-i="${i}">${pi(x.tag,x.tag==='home'?'#1A73E8':x.tag==='work'?'#7B61FF':x.tag==='star'?'#F29900':'#80868B')}<span><b>${esc(x.name)}</b><small>${esc(x.sub||'')}</small></span></button>`);
  box.innerHTML=locH.join('')+'<button disabled><span><small>Searching…</small></span></button>';
  const r=await geocode(q);
  if($('#q').value.trim()!==q)return;
  if(r==null){box.innerHTML=locH.join('');toast('Search isn\'t reachable right now. Check your connection.');return}
  RES=[...loc,...r.filter(x=>!loc.some(l=>dist(l.ll,x.ll)<80))];
  box.innerHTML=RES.length?RES.map((x,i)=>i<loc.length?`<button data-act="pick" data-i="${i}">${pi(x.tag,x.tag==='home'?'#1A73E8':x.tag==='work'?'#7B61FF':x.tag==='star'?'#F29900':'#80868B')}<span><b>${esc(x.name)}</b><small>${esc(x.sub||'')}</small></span></button>`:
    `<div class="rrow"><button data-act="pick" data-i="${i}">${ico('pin')}<span><b>${esc(x.name)}</b><small>${esc(x.sub)}${x.km!=null?' · '+fmtD(x.km*1000):''}</small></span></button><button class="ib star" data-act="star" data-i="${i}" aria-label="${L('Save place','Enregistrer')}">${pi('star')}</button></div>`).join(''):`<button disabled><span><small>${L('No places found. Try another spelling or add the city.','Aucun endroit trouvé. Essaie une autre orthographe ou ajoute la ville.')}</small></span></button>`;
}
$('#q').addEventListener('input',e=>{clearTimeout(qt);const q=e.target.value.trim();if(q.length<3){quickPanel();return}qt=setTimeout(()=>search(q),450)});
$('#q').addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(qt);const q=e.target.value.trim();if(q.length>1)search(q)}});
$('#q').addEventListener('focus',()=>{if($('#q').value.trim().length<3&&!S.nav)quickPanel()});
$('#q').addEventListener('blur',()=>setTimeout(()=>{if($('#q').value.trim().length<3&&!PLSET&&document.activeElement!==$('#q'))$('#res').innerHTML=''},300));
function setDest(d){
  if(PLSET){const k=PLSET;PLSET=null;$('#q').placeholder=L('Where to?','Où vas-tu ?');savePlace(k,d);RES=[];$('#res').innerHTML='';$('#q').value='';$('#q').blur();return}
  const i=PL.rec.findIndex(r=>dist(r.ll,d.ll)<60);if(i>=0){PL.rec[i].n=(PL.rec[i].n||1)+1;PL.rec[i].t=Date.now()}else PL.rec.unshift({name:d.name,sub:d.sub||'',ll:d.ll,n:1,t:Date.now()});
  PL.rec=PL.rec.sort((a,b)=>b.t-a.t).slice(0,12);savePL();
  S.dest=d;RES=[];$('#res').innerHTML='';$('#q').value=d.name;$('#q').blur();findRoute()}

/* ---------- known roadworks & police stations from open map data ---------- */
let MD=[],mdAt=null,mdT=0,mdBusy=false;const mdk={};
function centroid(g){if(!g)return null;let pts=[];const walk=a=>{if(typeof a[0]==='number')pts.push(a);else a.forEach(walk)};walk(g.coordinates||[]);if(!pts.length)return null;let x=0,y=0;pts.forEach(p=>{x+=p[0];y+=p[1]});x/=pts.length;y/=pts.length;return x>40&&y<10?[y,x]:[x,y]}
async function loadMapData(force){
  const c=S.pos||mapCenter();if(!c||mdBusy)return;
  if(!force&&mdAt&&dist(mdAt,c)<1500&&Date.now()-mdT<15*60e3)return;
  mdBusy=true;mdAt=c;mdT=Date.now();
  const r=.03,bb=[c[1]-r,c[0]-r*1.6,c[1]+r,c[0]+r*1.6].map(x=>x.toFixed(4)).join(',');
  const q=`[out:json][timeout:20];(way["highway"="construction"](${bb});way["construction"]["highway"](${bb});node["highway"="construction"](${bb});nwr["amenity"="police"](${bb}););out center tags 250;`;
  const out=[];
  for(const h of ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']){
    try{const j=await getJSON(h+'?data='+encodeURIComponent(q),16000);
      for(const e of j.elements||[]){const lat=e.lat??(e.center&&e.center.lat),lon=e.lon??(e.center&&e.center.lon);if(lat==null)continue;const tg=e.tags||{};
        out.push({id:'o'+e.type[0]+e.id,type:tg.amenity==='police'?'station':'works',lat:+lat,lon:+lon,src:'OpenStreetMap',name:tg.name||''})}
      break}catch(e){}
  }
  if(c[0]>4.2&&c[0]<4.5&&c[1]>50.76&&c[1]<50.92){
    try{const j=await getJSON('https://data.mobility.brussels/geoserver/bm_traffic/wfs?service=wfs&version=1.1.0&request=GetFeature&typeName=bm_traffic:worksites_comm&outputFormat=json&srsName=EPSG:4326',14000);
      for(const f of j.features||[]){const ce=centroid(f.geometry);if(!ce||dist(ce,c)>8000)continue;const p=f.properties||{};
        out.push({id:'b'+(f.id||ce.join()),type:'works',lat:ce[1],lon:ce[0],src:'Brussels Mobility',name:String(p.title_fr||p.titre||p.title||p.name_fr||p.name||p.description_fr||p.description||'').slice(0,80)})}}catch(e){}
  }
  MD=out;mdBusy=false;renderMapData();
  if(S.route&&!S.nav&&set.avoid.works)findRoute(true);
}
function inView(a,cap){ // the pins near the screen, closest first
  const b=map.getBounds(),w=b.getWest(),e=b.getEast(),s=b.getSouth(),n=b.getNorth(),dx=(e-w)*.3,dy=(n-s)*.3,c=map.getCenter();
  return a.filter(r=>r.lon>w-dx&&r.lon<e+dx&&r.lat>s-dy&&r.lat<n+dy).sort((p,q)=>Math.abs(p.lon-c.lng)+Math.abs(p.lat-c.lat)-Math.abs(q.lon-c.lng)-Math.abs(q.lat-c.lat)).slice(0,cap)}
function renderMapData(){
  if(!map)return;const vis=inView(MD,70),ids=new Set(vis.map(r=>r.id));
  for(const k in mdk)if(!ids.has(k)){mdk[k].remove();delete mdk[k]}
  for(const r of vis){if(mdk[r.id])continue;const st=r.type==='station';
    const el=document.createElement('button');el.className='pin md'+(st?' st':'');el.style.background=st?'#2f6bff':TYPES.works.c;el.innerHTML=ricon(st?'police':'works');el.setAttribute('aria-label',st?L('Police station','Commissariat'):TYPES.works.n);
    el.addEventListener('click',e=>{e.stopPropagation();openMD(r.id)});
    mdk[r.id]=new maplibregl.Marker({element:el,anchor:'bottom-left'}).setLngLat([r.lon,r.lat]).addTo(map)}
}
const mdName=r=>r.type==='station'?L('Police station','Commissariat'):L('Roadworks','Travaux');
function openMD(id){const r=MD.find(x=>x.id===id);if(!r)return;
  sheet(`<div class="eav"><span class="rgrid"><i style="background:${r.type==='station'?'#2f6bff':TYPES.works.c}">${ricon(r.type==='station'?'police':'works')}</i></span><div><h2 style="margin:0">${mdName(r)}</h2><p class="meta">${r.name?esc(r.name)+' · ':''}${L('From','Source :')} ${r.src}${S.pos?' · '+fmtD(dist(S.pos,[r.lon,r.lat])):''}</p></div></div><p class="hint">${L('Known from open map data, so it may be out of date. If you see it, report it so other riders know.','Connu grâce aux données cartographiques ouvertes, peut ne plus être à jour. Si tu le vois, signale-le pour prévenir les autres.')}</p><button class="btn full" data-act="close">OK</button>`)}

/* ---------- community reports (police, traffic, …) ---------- */
let reports=[];
const fresh=r=>TYPES[r.type]&&isFinite(r.lat)&&isFinite(r.lon)&&Date.now()-r.t<TYPES[r.type].ttl*60000;
const normRep=r=>({id:String(r.id),type:r.type,lat:+r.lat,lon:+r.lon,t:Date.parse(r.updated_at||r.created_at)||Date.now(),up:r.confirms||1});
async function loadReports(){
  if(sb){try{const since=new Date(Date.now()-12*3600e3).toISOString();const {data,error}=await sb.from('reports').select('*').gte('updated_at',since).limit(500);if(!error)reports=(data||[]).map(normRep).filter(fresh)}catch(e){}}
  else reports=(LS.get('tn_reports',[])||[]).filter(fresh);
  renderReports();
}
const mk={};
function renderReports(skipZones){
  if(!map)return;
  reports=reports.filter(fresh);
  const vis=inView(reports,120),ids=new Set(vis.map(r=>r.id));
  for(const k in mk)if(!ids.has(k)){mk[k].remove();delete mk[k]}
  for(const r of vis){
    if(mk[r.id])continue;
    const el=document.createElement('button');el.className='pin';el.style.background=TYPES[r.type].c;el.innerHTML=ricon(r.type);el.setAttribute('aria-label',TYPES[r.type].n);
    el.addEventListener('click',e=>{e.stopPropagation();openPin(r.id)});
    mk[r.id]=new maplibregl.Marker({element:el,anchor:'bottom-left'}).setLngLat([r.lon,r.lat]).addTo(map);
  }
  if(!skipZones)drawZones();
}
function circle(ll,r){const pts=[];for(let k=0;k<=28;k++){const a=k/28*2*Math.PI;pts.push([ll[0]+(r*Math.sin(a))/(111320*Math.cos(rad(ll[1]))),ll[1]+(r*Math.cos(a))/110540])}return pts}
function drawZones(){const s=mapReady&&map.getSource('zones');if(!s)return;s.setData({type:'FeatureCollection',features:reports.filter(r=>set.avoid[r.type]).map(r=>({type:'Feature',properties:{c:TYPES[r.type].c},geometry:{type:'Polygon',coordinates:[circle([r.lon,r.lat],set.radius)]}}))})}
function openReport(){sheet(`<h2>Report on the road</h2><div class="rgrid">${Object.keys(TYPES).map(k=>`<button data-act="rep:${k}"><i style="background:${TYPES[k].c}">${ricon(k)}</i>${TYPES[k].n}</button>`).join('')}</div><p class="hint" style="padding:14px 0 0">The report is placed where you are now. Other riders see it on their map.</p>`)}
async function addReport(type){
  closeSheet();
  if(!S.pos){toast('Waiting for GPS…');return}
  if(sb&&!ME){showAuth('signup');return}
  const r={type,lat:S.pos[1],lon:S.pos[0]};
  if(sb){const {data,error}=await sb.from('reports').insert(r).select().single();if(error){toast('Report not sent. Try again.');return}reports.push(normRep(data))}
  else{reports.push({...r,id:Date.now().toString(36),t:Date.now(),up:1});LS.set('tn_reports',reports)}
  const last=reports[reports.length-1];S.alerted.add(last.id);
  renderReports();vibrate(60);toast(L(TYPES[type].n+' reported. Thanks!','Signalé\u202f: '+TYPES[type].n+'. Merci\u202f!'));
}
async function confirmRep(id,still){
  const r=reports.find(x=>x.id===id);if(!r)return;
  if(sb){
    if(!ME){showAuth('signup');return}
    if(still){r.t=Date.now();r.up++;await sb.from('reports').update({confirms:r.up,updated_at:new Date().toISOString()}).eq('id',id)}
    else{reports=reports.filter(x=>x.id!==id);await sb.from('reports').delete().eq('id',id)}
  }else{
    if(still){r.t=Date.now();r.up++}else reports=reports.filter(x=>x.id!==id);
    LS.set('tn_reports',reports);
  }
  toast(still?'Thanks, confirmed.':'Removed. Thanks!');renderReports();
}
let pinId=null;
function openPin(id){
  const r=reports.find(x=>x.id===id);if(!r)return;pinId=id;
  sheet(`<div class="eav"><span class="rgrid"><i style="background:${TYPES[r.type].c}">${ricon(r.type)}</i></span><div><h2 style="margin:0">${TYPES[r.type].n}</h2><p class="meta">${reported(r.t)}${r.up>1?' · '+r.up+' confirmations':''}${S.pos?' · '+(d=>L(d+' away','à '+d))(fmtD(dist(S.pos,[r.lon,r.lat]))):''}</p></div></div><div class="row2"><button class="btn pri full" data-act="pin:yes">Still there</button><button class="btn full" data-act="pin:no">Gone</button></div>`);
}

/* ---------- routing ---------- */
function nogos(from,to){return [...reports.filter(r=>set.avoid[r.type]),...(set.avoid.works?MD.filter(r=>r.type==='works'):[])].filter(r=>{const p=[r.lon,r.lat];return dist(p,from)>set.radius+40&&dist(p,to)>set.radius+40}).slice(0,40)}
let routing=false;
async function findRoute(silent){
  if(!S.dest||routing)return;routing=true;
  if(!silent)toast('Finding a scooter route…');
  const from=S.pos||mapCenter(),to=S.dest.ll,f6=n=>n.toFixed(6);
  const base=`https://brouter.de/brouter?lonlats=${f6(from[0])},${f6(from[1])}|${f6(to[0])},${f6(to[1])}&profile=${set.profile}&alternativeidx=0&format=geojson`;
  const ng=nogos(from,to),tries=[];
  if(ng.length)tries.push({u:base+'&nogos='+ng.map(r=>`${f6(r.lon)},${f6(r.lat)},${set.radius}`).join('|'),n:ng.length});
  tries.push({u:base,n:0});
  let coords=null,avoided=0;
  for(const t of tries){try{const r=await fetch(t.u);if(!r.ok)throw 0;const j=await r.json();coords=j.features[0].geometry.coordinates.map(c=>[c[0],c[1]]);avoided=t.n;break}catch(e){}}
  if(!coords){try{const r=await fetch(`https://routing.openstreetmap.de/routed-bike/route/v1/driving/${f6(from[0])},${f6(from[1])};${f6(to[0])},${f6(to[1])}?overview=full&geometries=geojson`);const j=await r.json();coords=j.routes[0].geometry.coordinates}catch(e){}}
  routing=false;
  if(!coords||coords.length<2){toast('Couldn\'t find a route. Try again.');return}
  buildRoute(coords,avoided);
  if(!silent&&!S.nav&&map){
    const b=new maplibregl.LngLatBounds(coords[0],coords[0]);coords.forEach(c=>b.extend(c));
    S.follow=false;$('#recenter').classList.remove('hide');
    map.fitBounds(b,{padding:{top:120,bottom:Math.round(innerHeight*.38),left:50,right:70},pitch:S.p3d?35:0,bearing:0,duration:800});
  }
  showCard();
}
function findTurns(c,cum){
  const out=[],n=c.length;
  for(let i=1;i<n-1;i++){
    let j=i-1;while(j>0&&cum[i]-cum[j]<12)j--;
    let k=i+1;while(k<n-1&&cum[k]-cum[i]<12)k++;
    if(cum[i]-cum[j]<4||cum[k]-cum[i]<4)continue;
    const a=angDiff(bearing(c[j],c[i]),bearing(c[i],c[k]));
    if(Math.abs(a)<35)continue;
    const last=out[out.length-1];
    if(last&&cum[i]-last.at<30){if(Math.abs(a)>Math.abs(last.a)){last.a=a;last.at=cum[i]}continue}
    out.push({at:cum[i],a});
  }
  return out;
}
const turnText=a=>{const s=Math.abs(a),d=a>0?L('right','droite'):L('left','gauche');return s<60?L('Keep ','Serre à ')+d:s>135?L('Sharp ','Virage serré à ')+d:L('Turn ','Tourne à ')+d};
function nearest(p,lo,hi){const c=S.route.coords;let bi=lo,bd=1e12;for(let i=lo;i<hi;i++){const d=dist(p,c[i]);if(d<bd){bd=d;bi=i}}return{i:bi,d:bd}}
function buildRoute(coords,avoided){
  const cum=[0];for(let i=1;i<coords.length;i++)cum.push(cum[i-1]+dist(coords[i-1],coords[i]));
  S.route={coords,cum,total:cum[cum.length-1],turns:findTurns(coords,cum),avoided};
  S.idx=0;S.off=0;
  S.route.onRoute=reports.filter(r=>nearest([r.lon,r.lat],0,coords.length).d<40).length;
  drawRoute();document.body.classList.add('route');
}
function drawRoute(){const s=mapReady&&map.getSource('route');if(s)s.setData(S.route?{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:S.route.coords}}:EMPTY)}
function clearRoute(){S.route=null;S.dest=null;$('#q').value='';drawRoute();document.body.classList.remove('route');showCard()}
function pointAt(r,d){const i=r.cum.findIndex(c=>c>=d);if(i===-1)return r.coords[r.coords.length-1];if(i===0)return r.coords[0];const seg=r.cum[i]-r.cum[i-1]||1,f=(d-r.cum[i-1])/seg,a=r.coords[i-1],b=r.coords[i];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
function nav(){
  const r=S.route;if(!r||!S.pos)return;
  const lo=Math.max(0,S.idx-10),hi=Math.min(r.coords.length,S.idx+150);
  let n=nearest(S.pos,lo,hi);
  if(n.d>60){const g=nearest(S.pos,0,r.coords.length);if(g.d<n.d)n=g}
  S.idx=n.i;
  const done=r.cum[n.i],rem=Math.max(0,r.total-done);
  if(!S.nav)return;
  if(dist(S.pos,r.coords[r.coords.length-1])<25){arrive();return}
  const t=r.turns.find(t=>t.at>done+3);
  if(t){$('#turn-a').style.transform=`rotate(${Math.max(-150,Math.min(150,t.a))}deg)`;$('#turn-d').textContent=fmtD(t.at-done);$('#turn-t').textContent=turnText(t.a)}
  else{$('#turn-a').style.transform='none';$('#turn-d').textContent=fmtD(rem);$('#turn-t').textContent=L('Arrive at ','Arrivée : ')+S.dest.name}
  const secs=rem/(Math.min(25,Math.max(S.speed*3.6,15))/3.6);
  const e=$('#c-eta');if(e){e.textContent=fmtT(secs);$('#c-rem').textContent=fmtD(rem)+L(' · arrive ',' · arrivée ')+clock(secs)}
  if(n.d>45&&S.acc<35)S.off++;else S.off=0;
  if(S.off>=3&&!S.demo&&Date.now()-S.lastReroute>20000){S.lastReroute=Date.now();S.off=0;toast('Rerouting…');findRoute(true)}
}
function checkAhead(){
  if(!S.pos||(!S.nav&&S.speed<1.5))return;
  for(const r of [...reports,...MD]){
    if(S.alerted.has(r.id))continue;
    if(r.src&&!S.nav)continue;
    const p=[r.lon,r.lat],d=dist(S.pos,p);
    let ahead=false,dd=d;
    if(S.route&&S.nav){if(d<1500){const n=nearest(p,S.idx,Math.min(S.route.coords.length,S.idx+400));if(n.d<40){dd=S.route.cum[n.i]-S.route.cum[S.idx];ahead=dd>-5&&dd<(r.type==='station'?250:400)}}}
    else ahead=d<300&&Math.abs(angDiff(S.head,bearing(S.pos,p)))<60;
    if(ahead){S.alerted.add(r.id);showAlert(r,dd);break}
  }
}
let at;
function showAlert(r,dd){
  S.alertId=r.id;
  const md=!!r.src,st=r.type==='station';
  $('#al-ic').style.background=st?'#2f6bff':TYPES[r.type].c;$('#al-ic').innerHTML=ricon(st?'police':r.type);
  $('#al-txt b').textContent=(md?mdName(r):TYPES[r.type].n)+L(' in ',' à ')+fmtD(Math.max(0,dd));
  $('#al-txt span').textContent=md?L('From map data','Données cartographiques')+' · '+r.src:reported(r.t)+(r.up>1?' · '+r.up+' confirmations':'');
  $('#alert').classList.toggle('md',md);
  $('#alert').classList.add('show');vibrate([180,90,180]);
  clearTimeout(at);at=setTimeout(()=>$('#alert').classList.remove('show'),9000);
}
function startNav(){
  motionStart();
  if(!S.route)return;
  S.nav=true;S.follow=true;$('#recenter').classList.add('hide');
  S.trip={d:0,max:0,mt:0};S.alerted=new Set(reports.filter(r=>S.pos&&dist(S.pos,[r.lon,r.lat])<30).map(r=>r.id));
  document.body.classList.add('nav');$('#res').innerHTML='';
  wake();showCard();nav();hud();kick();
}
function stopNav(msg){
  const t=S.trip;
  S.nav=false;document.body.classList.remove('nav');
  try{S.wake&&S.wake.release()}catch(e){}S.wake=null;
  stopDemo();$('#alert').classList.remove('show');
  clearRoute();
  if(map)map.easeTo({pitch:S.p3d?45:0,bearing:0,zoom:16,padding:{top:0,bottom:0,left:0,right:0},duration:700});
  S.cz=null;S.pad=0;S.zoff=0;setTimeout(kick,720);
  if(t)toast(msg||L('Ride','Trajet')+`: ${dec((t.d/1000).toFixed(1))} km · `+L('top speed','vitesse max')+` ${Math.round(t.max)} km/h`);
  hud();
}
function arrive(){const a=L('You\'ve arrived!','Tu es arrivé !');stopNav(S.trip?a+` ${dec((S.trip.d/1000).toFixed(1))} km · `+L('top speed','vitesse max')+` ${Math.round(S.trip.max)} km/h`:a)}

/* demo ride: simulated GPS along the route, to test at home */
function startDemo(){
  closeSheet();
  if(!S.route){go('map');toast('Search a destination first, then start the demo.');return}
  stopDemo();
  S.demo={d:0,t:0,timer:0};S.prev=null;S.idx=0;
  const tick=()=>{
    const r=S.route;if(!r||!S.demo)return;
    S.demo.t++;const v=(19+4*Math.sin(S.demo.t/7)+Math.random()*1.5)/3.6;
    S.demo.d=Math.min(r.total,S.demo.d+v);
    const a=pointAt(r,S.demo.d),b=pointAt(r,Math.min(r.total,S.demo.d+10));
    onFix({coords:{longitude:a[0],latitude:a[1],accuracy:5,speed:v,heading:dist(a,b)>1?bearing(a,b):S.head},timestamp:Date.now()},true);
  };
  go('map');if(!S.nav)startNav();
  S.demo.timer=setInterval(tick,1000);tick();
  toast('Demo ride started (simulated GPS).');
}
function stopDemo(){if(S.demo){clearInterval(S.demo.timer);S.demo=null;S.prev=null}}

/* ---------- bottom card on the map ---------- */
function showCard(){
  const c=$('#mcard'),r=S.route;
  if(S.nav&&r){
    c.innerHTML=`<div class="ncard"><div><b class="eta" id="c-eta">${fmtT(r.total/(20/3.6))}</b><small id="c-rem">${fmtD(r.total)}</small></div><button class="btn bad" data-act="stop">Stop</button></div>`;
  }else if(r&&S.dest){
    const tags=(r.avoided?`<span class="tag">${L('Avoiding','Évite')} ${r.avoided} ${L('report','signalement')}${r.avoided>1?'s':''}</span>`:'')+(r.onRoute?`<span class="tag w">${r.onRoute} ${L('report','signalement')}${r.onRoute>1?'s':''} ${L('on the way','sur le trajet')}</span>`:'');
    c.innerHTML=`<h3>${esc(S.dest.name)}</h3><p class="meta">${S.dest.sub?esc(S.dest.sub)+' · ':''}${fmtD(r.total)} ${L('by scooter','en trottinette')}</p><div class="eta2"><b>${fmtT(r.total/(20/3.6))}</b>${tags}</div><div class="row2"><button class="btn pri full" data-act="startnav">Start</button><button class="btn" data-act="cancel">Close</button></div>`;
  }else c.innerHTML='';
  c.classList.toggle('hide',!c.innerHTML);
  requestAnimationFrame(()=>document.documentElement.style.setProperty('--ch',(c.classList.contains('hide')?0:c.offsetHeight)+'px'));
}

/* ================= RIDE-OUTS ================= */
let RIDES=[],rideAt=null,rideScope='near',RNEW=null,rideDel=null;
async function loadRides(){
  const box=$('#rlist');
  if(!sb){$('#rwhere').textContent='';box.innerHTML=NOSRV();return}
  if(!RIDES.length)box.innerHTML='<div class="empty"><p>Loading ride-outs…</p></div>';
  const since=new Date(Date.now()-3*3600e3).toISOString();
  const {data,error}=await sb.from('rides').select('*,host:profiles!rides_host_fkey(id,username,display_name,avatar_url),ride_members(user_id)').gte('starts_at',since).order('starts_at',{ascending:true}).limit(300);
  if(error){box.innerHTML=emptyHTML('Couldn\'t load ride-outs','Check your connection and try again.');return}
  RIDES=data||[];renderRides();
}
function renderRides(){
  const c=rideAt?rideAt.ll:(S.pos||mapCenter());
  let list=RIDES.map(r=>Object.assign({},r,{km:dist(c,[r.lon,r.lat])/1000}));
  if(rideScope==='near')list=list.filter(r=>r.km<=60);
  $('#c-near').classList.toggle('on',rideScope==='near');$('#c-all').classList.toggle('on',rideScope==='all');
  $('#c-near').textContent=rideAt?L('Near ','Près de ')+rideAt.name:L('Near me','Près de moi');
  $('#rwhere').textContent=rideScope==='near'?L(`Within 60 km${rideAt?' of '+rideAt.name:' of you'} · ${list.length} upcoming`,`À moins de 60 km ${rideAt?'de '+rideAt.name:'de toi'} · ${list.length} à venir`):L(`${list.length} upcoming ride-outs`,`${list.length} sorties à venir`);
  const box=$('#rlist');
  if(!list.length){box.innerHTML=emptyHTML('No ride-outs here yet','Create one and invite your friends.','<button class="btn pri" data-act="newride">Create a ride-out</button>');return}
  box.innerHTML=list.map(rideHTML).join('');
}
function rideHTML(r){
  const d=new Date(r.starts_at),m=r.ride_members||[],joined=!!ME&&m.some(x=>x.user_id===ME.id),host=r.host||{},mine=!!ME&&host.id===ME.id;
  return `<article class="rcard"><div class="rdate"><small>${esc(d.toLocaleDateString(LOC,{month:'short'}))}</small><b>${d.getDate()}</b></div><div>
  <h3>${esc(r.title)}</h3>
  <p class="meta">${ico('clock')}${esc(fmtDay(d))} ${L('at','à')} ${fmtHM(d)}</p>
  <p class="meta">${ico('pin')}${esc(r.place||L('Meeting point','Point de rendez-vous'))} · ${r.km<1?L('under 1','moins de 1'):Math.round(r.km)} km</p>
  <p class="meta">${ico('people')}${m.length} ${L('going',m.length>1?'participants':'participant')} · ${esc(LEVELS[r.level]||LEVELS.chill)} · ${L('by','par')} <button data-act="user" data-uid="${esc(host.id)}" style="font-weight:600">@${esc(host.username||'rider')}</button></p>
  ${r.description?`<p class="rdesc">${esc(r.description)}</p>`:''}
  <div class="ract"><button class="btn sm ${joined?'':'pri'}" data-act="join" data-id="${esc(r.id)}">${joined?'Going':'Join'}</button><button class="btn sm" data-act="rmap" data-id="${esc(r.id)}">Route there</button>${mine?`<button class="btn sm" data-act="rdel" data-id="${esc(r.id)}">Cancel ride-out</button>`:''}</div></div></article>`;
}
let rqt;
$('#rq').addEventListener('input',e=>{clearTimeout(rqt);const q=e.target.value.trim();if(!q){rideAt=null;renderRides();return}if(q.length<3)return;rqt=setTimeout(()=>rideSearch(q),700)});
$('#rq').addEventListener('keydown',e=>{if(e.key==='Enter'){clearTimeout(rqt);const q=e.target.value.trim();if(q)rideSearch(q);e.target.blur()}});
async function rideSearch(q){const g=await geocode(q);if(g==null){toast('Search isn\'t reachable right now.');return}if(!g.length){toast('Place not found.');return}rideAt={name:g[0].name,ll:g[0].ll};rideScope='near';renderRides()}
function newRide(){
  if(needAuth())return;
  const d=new Date(Date.now()+86400e3),ds=`${d.getFullYear()}-${pad2(d.getMonth()+1)}-${pad2(d.getDate())}`;
  RNEW={ll:null};
  sheet(`<h2>Create a ride-out</h2><form id="rform" novalidate>
  <label class="field"><span>Title</span><input class="inp" id="rt" maxlength="60" placeholder="Sunday city ride"></label>
  <div class="two"><label class="field"><span>Date</span><input class="inp" type="date" id="rd" value="${ds}"></label><label class="field"><span>Time</span><input class="inp" type="time" id="rh" value="18:00"></label></div>
  <label class="field"><span>Meeting point</span><input class="inp" id="rp" maxlength="80" placeholder="Address or place"></label>
  <button type="button" class="btn sm" data-act="rhere" style="margin:-4px 0 14px">${ico('locate')}Use my location</button>
  <label class="field"><span>Pace</span><select class="inp" id="rl"><option value="chill">Chill</option><option value="normal">Normal</option><option value="fast">Fast</option></select></label>
  <label class="field"><span>Details</span><textarea class="inp" id="rx" maxlength="400" placeholder="Route, stops, what to bring"></textarea></label>
  <p class="err" id="rerr"></p><button class="btn pri full" id="rgo">Create ride-out</button></form>`);
  $('#rp').addEventListener('input',()=>{RNEW.ll=null});
  $('#rform').addEventListener('submit',e=>{e.preventDefault();createRide()});
}
async function createRide(){
  const err=$('#rerr'),b=$('#rgo');err.textContent='';b.disabled=true;
  try{
    const title=$('#rt').value.trim();if(!title)throw new Error('Give your ride-out a title.');
    let ll=RNEW.ll,place=$('#rp').value.trim();
    if(!ll){if(!place)throw new Error('Add a meeting point.');const g=await geocode(place);if(g==null)throw new Error('Search isn\'t reachable right now. Try again.');if(!g.length)throw new Error('Meeting point not found. Try another address.');ll=g[0].ll}
    const when=new Date($('#rd').value+'T'+$('#rh').value);
    if(isNaN(when.getTime()))throw new Error('Check the date and time.');
    const {data,error}=await sb.from('rides').insert({host:ME.id,title,description:$('#rx').value.trim(),starts_at:when.toISOString(),lat:ll[1],lon:ll[0],place:place||'My location',level:$('#rl').value}).select().single();
    if(error)throw error;
    await sb.from('ride_members').insert({ride_id:data.id,user_id:ME.id});
    closeSheet();toast('Ride-out created');rideScope='near';rideAt=null;$('#rq').value='';loadRides();
  }catch(x){err.textContent=x.message||'Could not create the ride-out.'}
  b.disabled=false;
}
async function toggleJoin(id){
  if(needAuth())return;
  const r=RIDES.find(x=>String(x.id)===String(id));if(!r)return;
  const m=r.ride_members||(r.ride_members=[]),on=m.some(x=>x.user_id===ME.id);
  if(on){r.ride_members=m.filter(x=>x.user_id!==ME.id);renderRides();await sb.from('ride_members').delete().eq('ride_id',r.id).eq('user_id',ME.id)}
  else{m.push({user_id:ME.id});renderRides();const q=await sb.from('ride_members').insert({ride_id:r.id,user_id:ME.id});if(!q.error)toast('You\'re going!')}
}

/* ================= VIDEOS ================= */
let feedMode='foryou',feedKey=null,LIKED=new Set(),muted=true,vio=null,mt;
function openVideos(){const k=feedMode+(ME?ME.id:'');if(k!==feedKey)loadFeed();else playVisible()}
async function loadFeed(){
  feedKey=feedMode+(ME?ME.id:'');
  const box=$('#feed');
  $$('#vtop button').forEach(b=>b.classList.toggle('on',b.dataset.act==='feed:'+feedMode));
  const empty=h=>{box.innerHTML=`<div class="vempty">${h}</div>`};
  if(!sb){empty(NOSRV());return}
  empty('<div class="empty"><p>Loading videos…</p></div>');
  let q=sb.from('videos').select('id,url,caption,created_at,user_id,profiles!videos_user_id_fkey(id,username,display_name,avatar_url),likes(count)').order('created_at',{ascending:false}).limit(40);
  if(feedMode==='following'){
    if(!ME){empty(NEEDACC('follow riders and see their videos'));return}
    if(!FOLLOWING.size){empty(emptyHTML('You don\'t follow anyone yet','Follow riders from For you to see their videos here.'));return}
    q=q.in('user_id',[...FOLLOWING]);
  }
  const {data,error}=await q;
  if(error){empty(emptyHTML('Couldn\'t load videos','Check your connection and try again.'));return}
  const vids=data||[];
  vids.forEach(v=>{if(v.profiles)PC.set(v.profiles.id,Object.assign({},PC.get(v.profiles.id),v.profiles))});
  LIKED=new Set();
  if(ME&&vids.length){const l=await sb.from('likes').select('video_id').eq('user_id',ME.id).in('video_id',vids.map(v=>v.id));(l.data||[]).forEach(x=>LIKED.add(String(x.video_id)))}
  if(!vids.length){empty(emptyHTML('No videos yet','Be the first to post a ride.','<button class="btn pri" data-act="upload">Post a video</button>'));return}
  box.innerHTML=vids.map(vidHTML).join('');box.scrollTop=0;watchVideos();
}
function vidHTML(v){
  const p=v.profiles||{id:v.user_id},n=(v.likes&&v.likes[0]&&v.likes[0].count)||0,mine=!!ME&&ME.id===v.user_id,fol=FOLLOWING.has(v.user_id),id=String(v.id);
  return `<article class="vit" data-id="${esc(id)}">
  <video src="${esc(v.url)}" playsinline loop muted preload="metadata"></video><div class="vshade"></div>
  <div class="vrail">
    <button class="vav" data-act="user" data-uid="${esc(p.id)}" aria-label="Open profile">${av(p,50)}${!mine&&!fol?`<span class="vplus" data-act="follow" data-uid="${esc(p.id)}" aria-label="Follow">+</span>`:''}</button>
    <button data-act="like" data-id="${esc(id)}" class="${LIKED.has(id)?'liked':''}" aria-label="Like">${ico('heart')}<span>${n}</span></button>
    ${mine?'':`<button data-act="msg" data-uid="${esc(p.id)}" aria-label="Message">${ico('chat')}<span>Message</span></button>`}
    <button data-act="share" aria-label="Share">${ico('share')}<span>Share</span></button>
  </div>
  <div class="vinfo"><b data-act="user" data-uid="${esc(p.id)}">@${esc(p.username||'rider')}</b>${v.caption?`<p>${esc(v.caption)}</p>`:''}</div></article>`;
}
function watchVideos(){
  if(vio)vio.disconnect();
  vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target.querySelector('video');if(!v)return;if(e.isIntersecting&&TAB==='videos'){v.muted=muted;v.play().catch(()=>{})}else v.pause()}),{root:$('#feed'),threshold:.65});
  $$('#feed .vit').forEach(el=>vio.observe(el));
}
function pauseVideos(){$$('#feed video').forEach(v=>v.pause())}
function playVisible(){const f=$('#feed'),h=f.clientHeight;$$('#feed .vit').forEach(el=>{const v=el.querySelector('video');if(Math.abs(el.offsetTop-f.scrollTop)<h*.35){v.muted=muted;v.play().catch(()=>{})}})}
function toggleMute(){muted=!muted;$$('#feed video').forEach(v=>v.muted=muted);const m=$('#vmute');m.innerHTML=ico(muted?'mute':'sound');m.classList.remove('hide');clearTimeout(mt);mt=setTimeout(()=>m.classList.add('hide'),700)}
async function toggleLike(id,btn){
  if(needAuth())return;
  const on=LIKED.has(id),sp=btn.querySelector('span'),n=+sp.textContent||0;
  if(on){LIKED.delete(id);btn.classList.remove('liked');sp.textContent=Math.max(0,n-1);await sb.from('likes').delete().eq('user_id',ME.id).eq('video_id',id)}
  else{LIKED.add(id);btn.classList.add('liked');sp.textContent=n+1;vibrate(20);await sb.from('likes').insert({user_id:ME.id,video_id:id})}
}
async function toggleFollow(uid){
  if(needAuth()||!uid||uid===ME.id)return;
  const on=FOLLOWING.has(uid);
  if(on){FOLLOWING.delete(uid);await sb.from('follows').delete().eq('follower',ME.id).eq('followee',uid)}
  else{FOLLOWING.add(uid);const r=await sb.from('follows').insert({follower:ME.id,followee:uid});if(r.error&&r.error.code!=='23505'){FOLLOWING.delete(uid);toast('Couldn\'t follow. Try again.');return}}
  const p=PC.get(uid);toast((on?L('Unfollowed ','Tu ne suis plus '):L('Following ','Tu suis '))+(p?'@'+p.username:''));
  if(!on)$$('.vplus').forEach(x=>{if(x.dataset.uid===uid)x.remove()});
  $$('[data-fol]').forEach(b=>{if(b.dataset.fol===uid){const f=FOLLOWING.has(uid);b.textContent=f?L('Following','Abonné'):(b.dataset.lab||L('Follow','Suivre'));b.classList.toggle('pri',!f)}});
}
function openUpload(){
  if(needAuth())return;
  sheet(`<h2>Post a video</h2><label class="pick" id="upl"><input type="file" accept="video/*" id="upf" hidden>${ico('videos')}<b>Choose a video</b><small>From your phone · up to 50 MB</small></label><video id="upv" class="hide" playsinline muted loop></video><label class="field"><span>Caption</span><textarea class="inp" id="upc" maxlength="300" placeholder="Where did you ride?"></textarea></label><button class="btn pri full" data-act="post" id="upb" disabled>Post</button>`);
  $('#upf').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;if(f.size>50*1024*1024){toast('That video is over 50 MB. Pick a shorter clip.');e.target.value='';return}const v=$('#upv');v.src=URL.createObjectURL(f);v.classList.remove('hide');v.play().catch(()=>{});$('#upl').classList.add('hide');$('#upb').disabled=false});
}
async function uploadFile(file,prefix){
  const ext=((file.name||'').split('.').pop()||'').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||(file.type.split('/')[1]||'bin').slice(0,5);
  const path=`${ME.id}/${prefix}-${Date.now()}.${ext}`;
  const {error}=await sb.storage.from('media').upload(path,file,{contentType:file.type||undefined,cacheControl:'31536000',upsert:false});
  if(error)throw error;
  return sb.storage.from('media').getPublicUrl(path).data.publicUrl;
}
async function shrink(file,max){
  try{const bmp=await createImageBitmap(file);const k=Math.min(1,max/Math.max(bmp.width,bmp.height));const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));return blob?new File([blob],'img.jpg',{type:'image/jpeg'}):file}catch(e){return file}
}
async function postVideo(){
  const f=$('#upf').files[0];if(!f)return;
  const b=$('#upb');b.disabled=true;b.textContent='Uploading…';
  try{
    const url=await uploadFile(f,'video');
    const r=await sb.from('videos').insert({user_id:ME.id,url,caption:$('#upc').value.trim()});
    if(r.error)throw r.error;
    closeSheet();toast('Video posted');feedMode='foryou';feedKey=null;
    if(TAB==='videos')loadFeed();else if(TAB==='profile')renderProfile();else go('videos');
  }catch(x){toast(L('Upload failed: ','Échec de l’envoi : ')+(x.message||L('try again','réessaie')));b.disabled=false;b.textContent='Post'}
}
async function shareApp(){
  const url=location.origin+location.pathname;
  try{if(navigator.share){await navigator.share({title:'TrottiNav',text:L('Ride with me on TrottiNav','Roule avec moi sur TrottiNav'),url});return}}catch(e){return}
  try{await navigator.clipboard.writeText(url);toast('Link copied')}catch(e){toast(url)}
}

/* ================= MESSAGES ================= */
let chan=null,CHAT=null,chatPoll=0,fqt;
async function loadInbox(){
  const box=$('#ibody');
  if(!sb){box.innerHTML=NOSRV();return}
  if(!ME){box.innerHTML=NEEDACC('add friends and message them');return}
  if($('#fq').value.trim().length>=2)return findPeople($('#fq').value);
  if(!box.querySelector('.row,.crow'))box.innerHTML='<div class="empty"><p>Loading…</p></div>';
  const {data}=await sb.from('messages').select('*').or(`sender.eq.${ME.id},recipient.eq.${ME.id}`).order('created_at',{ascending:false}).limit(500);
  const last=new Map();
  (data||[]).forEach(m=>{const peer=m.sender===ME.id?m.recipient:m.sender;if(!last.has(peer))last.set(peer,m)});
  await getProfiles([...last.keys(),...FOLLOWING]);
  const read=LS.get('tn_read',{}),contacts=[...FOLLOWING].map(id=>PC.get(id)).filter(Boolean);
  let h='<div class="sec">Contacts</div>';
  h+=contacts.length?`<div class="crow">${contacts.map(p=>`<button data-act="msg" data-uid="${esc(p.id)}">${av(p,56)}<span>${esc(nameOf(p))}</span></button>`).join('')}</div>`:'<p class="hint">Search a username above to add friends.</p>';
  h+='<div class="sec">Chats</div>';
  h+=last.size?[...last].map(([peer,m])=>{const p=PC.get(peer)||{id:peer,username:'rider'},unread=m.recipient===ME.id&&Date.parse(m.created_at)>(read[peer]||0);return `<button class="row" data-act="msg" data-uid="${esc(peer)}">${av(p,52)}<span class="t"><b>${esc(nameOf(p))}</b><small class="${unread?'unr':''}">${m.sender===ME.id?L('You: ','Toi : '):''}${esc(m.body)}</small></span><time>${ago(Date.parse(m.created_at))}</time>${unread?'<i class="dot"></i>':''}</button>`}).join(''):'<p class="hint">No chats yet. Tap a contact to start one.</p>';
  box.innerHTML=h;
}
$('#fq').addEventListener('input',e=>{clearTimeout(fqt);fqt=setTimeout(()=>findPeople(e.target.value),350)});
async function findPeople(raw){
  if(!sb||!ME){loadInbox();return}
  const q=String(raw).toLowerCase().replace(/[^a-z0-9_.]/g,'');
  if(q.length<2){$('#ibody').innerHTML='';loadInbox();return}
  const {data}=await sb.from('profiles').select('id,username,display_name,avatar_url').ilike('username',`%${q}%`).neq('id',ME.id).limit(20);
  (data||[]).forEach(p=>PC.set(p.id,Object.assign({},PC.get(p.id),p)));
  $('#ibody').innerHTML='<div class="sec">Riders</div>'+((data||[]).map(p=>{const f=FOLLOWING.has(p.id);return `<div class="row">${av(p,48)}<span class="t" data-act="user" data-uid="${esc(p.id)}"><b>${esc(nameOf(p))}</b><small>@${esc(p.username)}</small></span><button class="btn sm ${f?'':'pri'}" data-act="follow" data-uid="${esc(p.id)}" data-fol="${esc(p.id)}" data-lab="Add">${f?L('Following','Abonné'):'Add'}</button><button class="btn sm" data-act="msg" data-uid="${esc(p.id)}">Message</button></div>`}).join('')||'<p class="hint">No riders found with that name.</p>');
}
function markRead(uid){const r=LS.get('tn_read',{});r[uid]=Date.now();LS.set('tn_read',r)}
async function openChat(uid){
  if(needAuth()||!uid||uid===ME.id)return;
  const p=(await getProfile(uid))||{id:uid,username:'rider'};
  CHAT={uid,lastIn:0,seen:new Set()};
  const c=$('#chat');
  c.innerHTML=`<header class="chead"><button class="ib" data-act="chatclose" aria-label="Back">${ico('back')}</button><button class="cwho" data-act="user" data-uid="${esc(uid)}">${av(p,40)}<span><b>${esc(nameOf(p))}</b><small>@${esc(p.username||'')}</small></span></button></header><div id="msgs"><p class="hint">Loading…</p></div><form class="comp" id="cform"><input id="cin" placeholder="Message" autocomplete="off" maxlength="2000" enterkeyhint="send" aria-label="Message"><button aria-label="Send">${ico('send')}</button></form>`;
  c.classList.add('on');
  $('#cform').addEventListener('submit',e=>{e.preventDefault();sendMsg()});
  const {data}=await sb.from('messages').select('*').or(`and(sender.eq.${ME.id},recipient.eq.${uid}),and(sender.eq.${uid},recipient.eq.${ME.id})`).order('created_at',{ascending:true}).limit(300);
  if(!CHAT||CHAT.uid!==uid)return;
  $('#msgs').innerHTML='';
  (data||[]).forEach(addBubble);
  if(!(data||[]).length)$('#msgs').innerHTML='<p class="hint center">Say hi to start the chat.</p>';
  markRead(uid);scrollChat();
  clearInterval(chatPoll);chatPoll=setInterval(pollChat,5000);
}
function closeChat(){$('#chat').classList.remove('on');CHAT=null;clearInterval(chatPoll);if(TAB==='inbox')loadInbox()}
function addBubble(m){
  if(!CHAT||CHAT.seen.has(m.id))return;CHAT.seen.add(m.id);
  const box=$('#msgs');const h=box.querySelector('.hint');if(h)h.remove();
  const d=document.createElement('div');d.className='bub'+(m.sender===ME.id?' mine':'');d.textContent=m.body;
  const t=document.createElement('time');t.textContent=fmtHM(new Date(m.created_at));d.appendChild(t);box.appendChild(d);
  if(m.sender===CHAT.uid&&typeof m.id==='number')CHAT.lastIn=Math.max(CHAT.lastIn,m.id);
}
const scrollChat=()=>{const b=$('#msgs');if(b)b.scrollTop=b.scrollHeight};
async function sendMsg(){
  const i=$('#cin'),body=i.value.trim();if(!body||!CHAT)return;i.value='';
  const uid=CHAT.uid;
  addBubble({id:'t'+Date.now(),sender:ME.id,recipient:uid,body,created_at:new Date().toISOString()});scrollChat();
  const {data,error}=await sb.from('messages').insert({sender:ME.id,recipient:uid,body}).select().single();
  if(error){toast('Message not sent. Check your connection.');return}
  if(CHAT&&CHAT.uid===uid)CHAT.seen.add(data.id);
}
async function pollChat(){
  if(!CHAT||!sb||!ME)return;
  const {data}=await sb.from('messages').select('*').eq('sender',CHAT.uid).eq('recipient',ME.id).gt('id',CHAT.lastIn).order('created_at',{ascending:true});
  if(data&&data.length){data.forEach(addBubble);scrollChat();markRead(CHAT.uid)}
}
function startInbox(){
  if(!sb||!ME||chan)return;
  try{chan=sb.channel('inbox-'+ME.id).on('postgres_changes',{event:'INSERT',schema:'public',table:'messages',filter:'recipient=eq.'+ME.id},pl=>onIncoming(pl.new)).subscribe()}catch(e){}
}
function stopInbox(){try{if(chan&&sb)sb.removeChannel(chan)}catch(e){}chan=null}
async function onIncoming(m){
  if(!m||!ME)return;
  if(CHAT&&CHAT.uid===m.sender){addBubble(m);scrollChat();markRead(m.sender);return}
  const p=await getProfile(m.sender);toast(L('New message from ','Nouveau message de ')+nameOf(p));vibrate(40);
  if(TAB==='inbox')loadInbox();else $('#ibadge').classList.remove('hide');
}

/* ================= PROFILE ================= */
const ACC=['#1A73E8','#0B8043','#D93025','#E37400','#7B61FF','#101418'];
const WALL=['#1A73E8','#0B8043','#D93025','#E37400','#263238','#00897B'];
async function renderProfile(){
  const box=$('#pbody');
  if(!sb||!ME){box.innerHTML=`<header class="head"><h1>Profile</h1><button class="ib" data-act="settings" aria-label="Settings">${ico('gear')}</button></header>`+(sb?NEEDACC('get your own profile, post videos and chat'):NOSRV());return}
  if(!box.querySelector('.wall'))box.innerHTML='<div class="empty"><p>Loading…</p></div>';
  box.innerHTML=await profileHTML(ME,true);
}
async function profileHTML(p,mine){
  const [a,b,v]=await Promise.all([
    sb.from('follows').select('follower',{count:'exact',head:true}).eq('followee',p.id),
    sb.from('follows').select('followee',{count:'exact',head:true}).eq('follower',p.id),
    sb.from('videos').select('id,url,caption').eq('user_id',p.id).order('created_at',{ascending:false}).limit(60)]);
  const vids=v.data||[],f=FOLLOWING.has(p.id);
  const wall=p.wallpaper_url?`background-image:url("${encodeURI(p.wallpaper_url).replace(/"/g,'%22')}")`:`background-color:${safeColor(p.wallpaper_color)}`;
  return `<div class="wall" style="${esc(wall)}">${mine?`<button class="ib wbtn" data-act="settings" aria-label="Settings">${ico('gear')}</button>`:''}</div>
  <div class="pmain">${av(p,92)}
    <h2 class="pname">${esc(nameOf(p))}</h2><p class="puser">@${esc(p.username)}</p>
    ${p.bio?`<p class="pbio">${esc(p.bio)}</p>`:''}
    ${p.scooter?`<span class="pscoot">${ico('scooter')}${esc(p.scooter)}</span>`:''}
    <div class="stats"><div><b>${a.count||0}</b><span>Followers</span></div><div><b>${b.count||0}</b><span>${L('Following','Abonnements')}</span></div><div><b>${vids.length}</b><span>Videos</span></div></div>
    <div class="pact">${mine?`<button class="btn full" data-act="editprof">Edit profile</button><button class="btn" data-act="upload">${ico('plus')}Video</button><button class="btn" data-act="share" aria-label="Share TrottiNav">${ico('share')}</button>`:`<button class="btn ${f?'':'pri'} full" data-act="follow" data-uid="${esc(p.id)}" data-fol="${esc(p.id)}">${f?L('Following','Abonné'):L('Follow','Suivre')}</button><button class="btn full" data-act="msg" data-uid="${esc(p.id)}">Message</button>`}</div>
  </div>
  <div class="grid3">${vids.map(x=>`<button data-act="playv" data-url="${esc(x.url)}" aria-label="Play video"><video src="${esc(x.url)}#t=0.5" muted playsinline preload="metadata"></video></button>`).join('')}</div>
  ${vids.length?'':`<p class="hint center" style="padding:24px 16px">${mine?'Your videos will show here.':'No videos yet.'}</p>`}`;
}
async function openUser(uid){
  if(!sb||!uid)return;
  if(ME&&uid===ME.id){$('#user').classList.remove('on');closeChat();go('profile');return}
  const u=$('#user');
  u.innerHTML=`<button class="ib uback" data-act="userclose" aria-label="Back">${ico('back')}</button><div class="ubody"><p class="hint" style="padding-top:80px">Loading…</p></div>`;
  u.classList.add('on');
  const p=await getProfile(uid);
  const body=u.querySelector('.ubody');if(!body)return;
  body.innerHTML=p?await profileHTML(p,false):emptyHTML('Rider not found','This account may have been deleted.');
}
function editProfile(){
  if(needAuth())return;
  EDIT={avatar:null,wall:null,wallColor:safeColor(ME.wallpaper_color),clearWall:false,accent:safeColor(ME.accent)};
  sheet(`<h2>Edit profile</h2>
  <div class="eav"><span id="eavp">${av(ME,76)}</span><label class="btn sm">Change photo<input type="file" accept="image/*" id="efa" hidden></label></div>
  <label class="field"><span>Name</span><input class="inp" id="en" maxlength="40" value="${esc(ME.display_name||'')}"></label>
  <label class="field"><span>Username</span><input class="inp" id="eu" maxlength="20" autocapitalize="off" spellcheck="false" value="${esc(ME.username)}"></label>
  <label class="field"><span>Bio</span><textarea class="inp" id="eb" maxlength="160">${esc(ME.bio||'')}</textarea></label>
  <label class="field"><span>My scooter</span><input class="inp" id="es" maxlength="40" placeholder="e.g. Xiaomi 4 Pro" value="${esc(ME.scooter||'')}"></label>
  <div class="field"><span>Profile wallpaper</span><div class="swatches" id="ewc">${WALL.map(c=>`<button type="button" class="sw ${c===EDIT.wallColor&&!ME.wallpaper_url?'on':''}" style="background-color:${c}" data-act="ewall" data-c="${c}" aria-label="Wallpaper color"></button>`).join('')}<label class="sw ${ME.wallpaper_url?'on':''}" id="ewup" aria-label="Upload a wallpaper photo"${ME.wallpaper_url?` style="background-image:url(&quot;${esc(encodeURI(ME.wallpaper_url))}&quot;)"`:''}>${ME.wallpaper_url?'':ico('plus')}<input type="file" accept="image/*" id="efw" hidden></label></div></div>
  <div class="field"><span>App color</span><div class="swatches">${ACC.map(c=>`<button type="button" class="sw ${c===EDIT.accent?'on':''}" style="background-color:${c}" data-act="eacc" data-c="${c}" aria-label="App color"></button>`).join('')}</div></div>
  <p class="err" id="eerr"></p><button class="btn pri full" data-act="saveprof" id="esave">Save</button>`);
  $('#efa').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;EDIT.avatar=f;$('#eavp').innerHTML=`<img class="av" style="width:76px;height:76px" alt="" src="${URL.createObjectURL(f)}">`});
  $('#efw').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;EDIT.wall=f;EDIT.clearWall=false;$$('#ewc .sw').forEach(s=>s.classList.remove('on'));const l=$('#ewup');l.classList.add('on');l.style.backgroundImage=`url("${URL.createObjectURL(f)}")`;const i=l.querySelector('svg');if(i)i.remove()});
}
async function saveProfile(){
  const b=$('#esave'),err=$('#eerr');b.disabled=true;b.textContent='Saving…';err.textContent='';
  try{
    const u=$('#eu').value.trim().toLowerCase();
    if(!/^[a-z0-9_.]{3,20}$/.test(u))throw new Error('Username: 3 to 20 letters, numbers, dots or underscores.');
    const up={display_name:$('#en').value.trim(),username:u,bio:$('#eb').value.trim(),scooter:$('#es').value.trim(),accent:EDIT.accent,wallpaper_color:EDIT.wallColor};
    if(EDIT.avatar)up.avatar_url=await uploadFile(await shrink(EDIT.avatar,512),'avatar');
    if(EDIT.wall)up.wallpaper_url=await uploadFile(await shrink(EDIT.wall,1400),'wall');
    else if(EDIT.clearWall)up.wallpaper_url=null;
    const {data,error}=await sb.from('profiles').update(up).eq('id',ME.id).select().single();
    if(error)throw new Error(error.code==='23505'?'That username is taken.':error.message);
    ME=data;PC.set(ME.id,ME);closeSheet();renderProfile();toast('Profile saved');
  }catch(x){err.textContent=x.message||'Could not save.';b.disabled=false;b.textContent='Save'}
}

/* ---------- settings & install ---------- */
let BIP=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e});
const standalone=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
function openSettings(){
  sheet(`<h2>Settings</h2>
  <div class="sec0">${L('Language','Langue')}</div>
  <label class="srow"><span>${L('Language','Langue')}</span><select class="inp" id="slang"><option value="en">English</option><option value="fr">Français</option></select></label>
  <div class="sec0">${L('Saved places','Endroits enregistrés')}</div>
  ${[['home',L('Home','Domicile'),PL.home],['work',L('Work / school','Travail / école'),PL.work]].map(([k,n,p])=>`<div class="srow"><span>${n}<small style="display:block;color:var(--sub)">${p?esc(p.name):L('Not set','Pas encore enregistré')}</small></span><span style="display:flex;gap:6px"><button class="btn" data-act="editplace:${k}">${p?L('Change','Changer'):L('Set','Ajouter')}</button>${p?`<button class="btn" data-act="unsave:${k}">${L('Remove','Retirer')}</button>`:''}</span></div>`).join('')}
  ${PL.favs.map((f,i)=>`<div class="srow"><span>${pi('star','#F29900')} ${esc(f.name)}</span><button class="btn" data-act="unsave:fav" data-i="${i}">${L('Remove','Retirer')}</button></div>`).join('')}
  <button class="srow" data-act="editplace:fav"><span>${L('Add a favourite place','Ajouter un endroit favori')}</span>${ico('chev')}</button>
  <div class="sec0">Routes</div>
  <label class="srow"><span>Route style</span><select class="inp" id="sprof"><option value="fastbike">Fastest</option><option value="trekking">Balanced</option><option value="safety">Safest</option></select></label>
  <label class="srow"><span>Keep away from reports by</span><select class="inp" id="srad"><option value="50">50 m</option><option value="80">80 m</option><option value="120">120 m</option><option value="200">200 m</option></select></label>
  <div class="sec0">Avoid on my routes</div>
  <div class="avgrid">${Object.keys(TYPES).map(k=>`<label class="ck"><input type="checkbox" data-av="${k}" ${set.avoid[k]?'checked':''}>${TYPES[k].n}</label>`).join('')}</div>
  <div class="sec0">App</div>
  ${standalone?'':`<button class="srow" data-act="install"><span>Install on my home screen</span>${ico('chev')}</button>`}
  <button class="srow" data-act="share"><span>Share TrottiNav with friends</span>${ico('chev')}</button>
  <button class="srow" data-act="demo"><span>Test with a demo ride</span>${ico('chev')}</button>
  ${ME?'<button class="srow bad" data-act="signout"><span>Sign out</span></button>':(sb?`<button class="srow" data-act="auth"><span>Sign in or create account</span>${ico('chev')}</button>`:'')}
  <p class="hint" style="padding:14px 0 0">TrottiNav 2.0 · Map data © OpenStreetMap contributors</p>`);
  $('#slang').value=LANG;$('#sprof').value=set.profile;$('#srad').value=String(set.radius);
}
$('#sheet').addEventListener('change',e=>{
  const t=e.target;let reroute=false;
  if(t.dataset.av){set.avoid[t.dataset.av]=t.checked;reroute=true}
  else if(t.id==='sprof'){set.profile=t.value;reroute=true}
  else if(t.id==='srad'){set.radius=+t.value;reroute=true}
  else if(t.id==='slang'){LS.set('tn_lang',t.value);location.reload();return}
  else return;
  saveSet();drawZones();if(reroute&&S.route&&!S.nav)findRoute(true);
});
function showInstall(){
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  const steps=ios?[L('Open this page in <b>Safari</b>.','Ouvre cette page dans <b>Safari</b>.'),L('Tap the <b>Share</b> button.','Touche le bouton <b>Partager</b>.'),L('Tap <b>Add to Home Screen</b>, then <b>Add</b>.','Touche <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.')]:[L('Open this page in <b>Chrome</b>.','Ouvre cette page dans <b>Chrome</b>.'),L('Tap the <b>⋮</b> menu at the top right.','Touche le menu <b>⋮</b> en haut à droite.'),L('Tap <b>Install app</b> or <b>Add to Home screen</b>.','Touche <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.')];
  sheet(`<h2>${L('Install TrottiNav','Installer TrottiNav')}</h2><p>${L('Add it to your home screen. It then opens full screen, like a normal app.','Ajoute-la à ton écran d’accueil. Elle s’ouvre alors en plein écran, comme une vraie app.')}</p>${BIP?`<button class="btn pri full" data-act="bip" style="margin-bottom:14px">${L('Install now','Installer maintenant')}</button>`:''}<ol class="steps">${steps.map(s=>`<li>${s}</li>`).join('')}</ol><p class="hint" style="padding:0">${L('Then always open TrottiNav from its icon.','Ouvre ensuite toujours TrottiNav depuis son icône.')}</p><button class="btn full" data-act="close" style="margin-top:14px">${L('Got it','Compris')}</button>`);
}

/* ================= ONE CLICK HANDLER ================= */
document.addEventListener('click',async e=>{
  const tb=e.target.closest('#tabs button');if(tb){go(tb.dataset.tab);return}
  if(e.target.tagName==='VIDEO'&&e.target.closest('#feed')){toggleMute();return}
  const b=e.target.closest('[data-act]');if(!b)return;
  const [a,arg]=b.dataset.act.split(':'),uid=b.dataset.uid,id=b.dataset.id;
  switch(a){
    case 'close':closeSheet();break;
    case 'auth':closeSheet();showAuth('signup');break;
    case 'authmode':showAuth(authMode==='signup'?'signin':'signup');break;
    case 'authclose':$('#auth').classList.add('hide');break;
    case 'settings':openSettings();break;
    case 'speedinfo':speedInfo();break;
    case 'motion':motionStart();setTimeout(speedInfo,600);break;
    case 'report':openReport();break;
    case 'rep':addReport(arg);break;
    case 'pin':closeSheet();confirmRep(pinId,arg==='yes');break;
    case 'al':$('#alert').classList.remove('show');if(S.alertId&&reports.some(x=>x.id===S.alertId))confirmRep(S.alertId,arg==='yes');break;
    case 'pick':case 'pickl':{const x=RES[+b.dataset.i];if(x)setDest(x);break}
    case 'qp':{const x=placeFor(arg);if(x)setDest(x);break}
    case 'qset':PLSET=arg;$('#q').value='';$('#q').placeholder=arg==='home'?L('Your home address','Ton adresse'):L('Work or school address','Adresse du travail ou de l’école');quickPanel();$('#q').focus();break;
    case 'star':starSheet(+b.dataset.i);break;
    case 'saveas':closeSheet();if(STAR)savePlace(arg,STAR);break;
    case 'unsave':{if(arg==='home')PL.home=null;else if(arg==='work')PL.work=null;else PL.favs.splice(+b.dataset.i,1);savePL();openSettings();break}
    case 'editplace':closeSheet();PLSET=arg;go('map');$('#q').value='';$('#q').placeholder=arg==='home'?L('Your home address','Ton adresse'):arg==='work'?L('Work or school address','Adresse du travail ou de l’école'):L('Search a place','Cherche un endroit');quickPanel();setTimeout(()=>$('#q').focus(),300);break;
    case '3d':S.p3d=!S.p3d;LS.set('tn_3d',S.p3d);apply3D();if(map&&!(S.follow&&(S.nav||S.speed>1.4)))map.easeTo({pitch:S.p3d?45:0,duration:500});kick();break;
    case 'recenter':recenter();break;
    case 'north':if(map)map.easeTo({bearing:0,duration:450});break;
    case 'startnav':startNav();break;
    case 'stop':stopNav();break;
    case 'cancel':clearRoute();break;
    case 'newride':newRide();break;
    case 'rhere':if(S.pos){RNEW.ll=S.pos.slice();$('#rp').value=L('My current location','Ma position actuelle')}else toast('Waiting for GPS…');break;
    case 'join':toggleJoin(id);break;
    case 'rmap':{const r=RIDES.find(x=>String(x.id)===String(id));if(r){go('map');setDest({name:r.title,sub:r.place||'',ll:[r.lon,r.lat]})}break}
    case 'rdel':rideDel=id;sheet('<h2>Cancel this ride-out?</h2><p>It will be removed for everyone who joined.</p><div class="row2"><button class="btn bad full" data-act="rdelok">Cancel ride-out</button><button class="btn full" data-act="close">Keep it</button></div>');break;
    case 'rdelok':closeSheet();{const r=await sb.from('rides').delete().eq('id',rideDel);toast(r.error?'Couldn\'t cancel it.':'Ride-out cancelled');loadRides()}break;
    case 'rnear':rideScope='near';renderRides();break;
    case 'rall':rideScope='all';renderRides();break;
    case 'feed':feedMode=arg;loadFeed();break;
    case 'upload':openUpload();break;
    case 'post':postVideo();break;
    case 'like':toggleLike(id,b);break;
    case 'follow':toggleFollow(uid);break;
    case 'msg':$('#user').classList.remove('on');pauseVideos();openChat(uid);break;
    case 'share':shareApp();break;
    case 'user':pauseVideos();openUser(uid);break;
    case 'userclose':$('#user').classList.remove('on');if(TAB==='videos')playVisible();break;
    case 'chatclose':closeChat();break;
    case 'playv':sheet(`<video class="pv" src="${esc(b.dataset.url)}" controls autoplay playsinline loop></video>`);break;
    case 'editprof':editProfile();break;
    case 'saveprof':saveProfile();break;
    case 'ewall':EDIT.wallColor=b.dataset.c;EDIT.wall=null;EDIT.clearWall=true;$$('#ewc .sw').forEach(s=>s.classList.toggle('on',s===b));break;
    case 'eacc':EDIT.accent=b.dataset.c;document.documentElement.style.setProperty('--acc',EDIT.accent);$$('[data-act="eacc"]').forEach(s=>s.classList.toggle('on',s===b));break;
    case 'signout':closeSheet();await sb.auth.signOut();await setSession(null);toast('Signed out');break;
    case 'install':showInstall();break;
    case 'bip':if(BIP){BIP.prompt();BIP=null;closeSheet()}break;
    case 'demo':startDemo();break;
  }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheet();$('#user').classList.remove('on')}});
window.addEventListener('hashchange',fromHash);

/* ================= START ================= */
$('#vtop [data-act="feed:following"]').textContent=L('Following','Abonnements');
applyMe();hud();showCard();startGPS();loadReports();initAuth();setTimeout(()=>loadMapData(),4000);setInterval(()=>loadMapData(),60e3);
setInterval(()=>{if(!document.hidden)loadReports()},30000);
fromHash();
}
