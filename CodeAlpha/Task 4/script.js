/* Spotify-style Tamil Player — script.js */

/* -------------------- PLAYLIST (change filenames to your files) --------------------
Place mp3 files in ./music/ and cover images in ./covers/
You may change 'src' and 'cover' paths as needed.
----------------------------------------------------------------------------------*/
const playlist = [
  { title: "Vaathi Coming", artist: "Anirudh (Master)", src: "music/vaathi_coming.mp3", cover: "covers/vaathi.jpg" },
  { title: "Rowdy Baby", artist: "Dhanush, Dhee (Maari 2)", src: "music/rowdy_baby.mp3", cover: "covers/rowdy.jpg" },
  { title: "Jimikki Kammal", artist: "Vishnu (Velipadinte)", src: "music/jimikki_kammal.mp3", cover: "covers/jimikki.jpg" },
  { title: "Anbil Avan", artist: "Pradeep (Pariyerum)", src: "music/anbil_avan.mp3", cover: "covers/anbil.jpg" },
  { title: "Aalaporan Thamizhan", artist: "D. Imman (Mersal?)", src: "music/aalaporan_thamizhan.mp3", cover: "covers/aalaporan.jpg" }
];
// (Replace with your own MP3s; filenames above are suggestions)

/* -------------------- DOM -------------------- */
const audio = document.getElementById('audio');
const coverImg = document.getElementById('coverImg');
const titleEl = document.getElementById('title');
const artistEl = document.getElementById('artist');
const playlistEl = document.getElementById('playlist');

const btnPlay = document.getElementById('btnPlay');
const btnNext = document.getElementById('btnNext');
const btnPrev = document.getElementById('btnPrev');
const btnShuffle = document.getElementById('btnShuffle');
const btnRepeat = document.getElementById('btnRepeat');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const volumeEl = document.getElementById('volume');
const muteBtn = document.getElementById('muteBtn');
const eqBars = document.getElementById('eqBars');
const autoplayCheckbox = document.getElementById('autoplay');
const miniBtn = document.getElementById('miniBtn');

const playerCard = document.getElementById('playerCard');
const themeToggle = document.getElementById('themeToggle');

let idx = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let savedVolume = 0.8;

/* -------------------- init -------------------- */
function loadIndex(i){
  const item = playlist[i];
  audio.src = item.src;
  coverImg.src = item.cover;
  titleEl.textContent = item.title;
  artistEl.textContent = item.artist;
  highlightActive();
  try { audio.load(); } catch(e){}
}
function highlightActive(){
  const lis = playlistEl.querySelectorAll('li');
  lis.forEach((li, i)=> li.classList.toggle('active', i===idx));
}

/* render playlist */
function renderPlaylist(){
  playlistEl.innerHTML = '';
  playlist.forEach((p, i)=>{
    const li = document.createElement('li');
    li.innerHTML = `<img src="${p.cover}" alt="cover"><div><strong>${p.title}</strong><div style="font-size:12px;color:var(--muted, #bfc8d8)">${p.artist}</div></div>`;
    li.addEventListener('click', ()=> {
      idx = i; loadIndex(idx); playAudio();
    });
    playlistEl.appendChild(li);
  });
}

renderPlaylist();
loadIndex(idx);

/* -------------------- play/pause -------------------- */
function playAudio(){
  audio.play().then(()=>{
    isPlaying = true;
    btnPlay.textContent = '⏸';
    coverImg.classList.add('rotating');
    eqBars.style.opacity = '1';
  }).catch(()=>{/* autoplay blocked — handled gracefully */});
}
function pauseAudio(){
  audio.pause();
  isPlaying = false;
  btnPlay.textContent = '▶';
  coverImg.classList.remove('rotating');
  eqBars.style.opacity = '0.25';
}
btnPlay.addEventListener('click', ()=>{
  if(isPlaying) pauseAudio(); else playAudio();
});

/* -------------------- prev / next -------------------- */
btnNext.addEventListener('click', ()=>{
  if(isShuffle){
    idx = Math.floor(Math.random()*playlist.length);
  } else {
    idx = (idx + 1) % playlist.length;
  }
  loadIndex(idx); playAudio();
});
btnPrev.addEventListener('click', ()=>{
  if(isShuffle){
    idx = Math.floor(Math.random()*playlist.length);
  } else {
    idx = (idx - 1 + playlist.length) % playlist.length;
  }
  loadIndex(idx); playAudio();
});

/* -------------------- shuffle / repeat toggles -------------------- */
btnShuffle.addEventListener('click', ()=>{
  isShuffle = !isShuffle;
  btnShuffle.style.opacity = isShuffle ? '1' : '0.6';
});
btnRepeat.addEventListener('click', ()=>{
  isRepeat = !isRepeat;
  btnRepeat.style.opacity = isRepeat ? '1' : '0.6';
});

/* -------------------- progress + time -------------------- */
audio.addEventListener('loadedmetadata', ()=>{
  progress.max = audio.duration || 0;
  totalTimeEl.textContent = formatTime(audio.duration);
});
audio.addEventListener('timeupdate', ()=>{
  progress.value = audio.currentTime || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});
progress.addEventListener('input', ()=> {
  audio.currentTime = progress.value;
});

/* -------------------- volume / mute -------------------- */
volumeEl.value = savedVolume;
audio.volume = savedVolume;
volumeEl.addEventListener('input', ()=> {
  audio.volume = volumeEl.value;
  savedVolume = audio.volume;
});
muteBtn.addEventListener('click', ()=> {
  if(audio.muted){
    audio.muted = false;
    muteBtn.textContent = '🔊';
    volumeEl.value = savedVolume;
  } else {
    audio.muted = true;
    muteBtn.textContent = '🔈';
    volumeEl.value = 0;
  }
});

/* -------------------- ended behaviour -------------------- */
audio.addEventListener('ended', ()=>{
  if(isRepeat){
    audio.currentTime = 0; playAudio();
    return;
  }
  if(autoplayCheckbox.checked){
    btnNext.click();
  } else {
    pauseAudio();
  }
});

/* -------------------- autoplay user gesture handling -------------------- */
/* When browser blocks autoplay, a click/play will start. We keep UI responsive. */

/* -------------------- keyboard support -------------------- */
window.addEventListener('keydown', (e)=>{
  if(e.code === 'Space'){ e.preventDefault(); btnPlay.click(); }
  if(e.code === 'ArrowRight'){ btnNext.click(); }
  if(e.code === 'ArrowLeft'){ btnPrev.click(); }
});

/* -------------------- small utilities -------------------- */
function formatTime(t){
  if(!t || isNaN(t)) return '0:00';
  const m = Math.floor(t/60);
  const s = Math.floor(t%60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

/* -------------------- save / restore last position -------------------- */
window.addEventListener('beforeunload', ()=> {
  localStorage.setItem('tamil_player_idx', idx);
  localStorage.setItem('tamil_player_time', audio.currentTime || 0);
});
window.addEventListener('load', ()=> {
  const savedIdx = parseInt(localStorage.getItem('tamil_player_idx'),10);
  const savedTime = parseFloat(localStorage.getItem('tamil_player_time'));
  if(!isNaN(savedIdx) && savedIdx>=0 && savedIdx < playlist.length){
    idx = savedIdx;
    loadIndex(idx);
    if(!isNaN(savedTime)) audio.currentTime = savedTime;
  }
});

/* -------------------- playlist render + highlight -------------------- */
function refreshPlaylistHighlight(){
  const items = playlistEl.querySelectorAll('li');
  items.forEach((li,i)=> li.classList.toggle('active', i===idx));
}
function highlightActive(){ refreshPlaylistHighlight(); }

/* -------------------- theme toggle + mini player -------------------- */
themeToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('light');
  themeToggle.textContent = document.body.classList.contains('light') ? '🌞' : '🌙';
});
miniBtn.addEventListener('click', ()=> {
  playerCard.classList.toggle('mini');
});

/* -------------------- render playlist UI + highlight initially -------------------- */
renderPlaylist();
highlightActive();

/* -------------------- basic equalizer amplitude mock (CSS already animates) -------------------- */
/* Optionally, you can connect an analyser node to animate bars based on audio frequency. */