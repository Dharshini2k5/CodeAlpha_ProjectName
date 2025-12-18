/* script.js
   - Upload images (file input or drag & drop)
   - Save gallery to localStorage (images array with src as dataURL or remote URL)
   - Masonry layout via CSS columns
   - Edit, Delete, Drag & Drop reorder
   - Lightbox with slideshow (play/pause)
   - AOS reveal animations + GSAP for smooth lightbox transitions
   - Theme saved to localStorage
*/

/* ---------------- constants & DOM ---------------- */
const STORAGE_KEY = 'gorgeous_blue_gallery_v1';
const THEME_KEY = 'gorgeous_blue_theme';
const PAGE_KEY = 'gorgeous_blue_page'; // not used now, reserved

const defaults = [
  { id: id(), src: 'https://picsum.photos/id/1018/1200/900', title: 'Misty Lake', category: 'nature' },
  { id: id(), src: 'https://picsum.photos/id/1011/1200/900', title: 'City Sunset', category: 'city' },
  { id: id(), src: 'https://picsum.photos/id/1003/1200/900', title: 'Mountain Pass', category: 'nature' },
  { id: id(), src: 'https://picsum.photos/id/1004/1200/900', title: 'Smiling Kid', category: 'people' },
  { id: id(), src: 'https://picsum.photos/id/1020/1200/900', title: 'Forest Path', category: 'nature' },
  { id: id(), src: 'https://picsum.photos/id/1031/1200/900', title: 'Night Market', category: 'city' },
  { id: id(), src: 'https://picsum.photos/id/1027/1200/900', title: 'Portrait', category: 'people' },
  { id: id(), src: 'https://picsum.photos/id/1016/1200/900', title: 'Coastal Cliffs', category: 'nature' },
];

const galleryEl = document.getElementById('gallery');
const tpl = document.getElementById('cardTpl');
const fileInput = document.getElementById('fileInput');
const filterBtns = document.querySelectorAll('[data-filter]');
const searchInput = document.getElementById('search');
const themeToggle = document.getElementById('themeToggle');
const clearBtn = document.getElementById('clearBtn');
const shuffleBtn = document.getElementById('shuffleBtn');

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbTitle = document.getElementById('lbTitle');
const lbCategory = document.getElementById('lbCategory');
const lbClose = document.getElementById('lbClose');
const lbPrev = document.getElementById('lbPrev');
const lbNext = document.getElementById('lbNext');
const lbPlay = document.getElementById('lbPlay');
const lbPause = document.getElementById('lbPause');

const editModal = document.getElementById('editModal');
const edit_title = document.getElementById('edit_title');
const edit_category = document.getElementById('edit_category');
const saveEdit = document.getElementById('saveEdit');
const cancelEdit = document.getElementById('cancelEdit');
const deleteImageBtn = document.getElementById('deleteImage');

let images = [];
let filtered = [];
let currentFilter = 'all';
let currentQuery = '';
let editingId = null;

// lightbox state
let lbIndex = 0;
let slideshowTimer = null;

/* ------------- utilities -------------- */
function id(){ return Date.now().toString(36) + Math.random().toString(36).slice(2,7) }
function save(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(images)); }
function load(){
  const raw = localStorage.getItem(STORAGE_KEY);
  images = raw ? JSON.parse(raw) : defaults.slice();
}
function saveTheme(isDark){
  localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
}
function loadTheme(){
  return localStorage.getItem(THEME_KEY) === 'dark';
}

/* ------------- render ----------------- */
function render(){
  applyFilters();
  galleryEl.innerHTML = '';
  filtered.forEach((it, idx) => {
    const node = tpl.content.cloneNode(true);
    const art = node.querySelector('.card');
    const img = node.querySelector('.card-img');

    art.dataset.id = it.id;
    art.dataset.title = it.title;
    art.dataset.category = it.category;
    art.setAttribute('data-aos','fade-up');

    img.src = it.src;
    img.alt = it.title || '';

    node.querySelector('.card-title').textContent = it.title || '';
    node.querySelector('.card-cat').textContent = (it.category || '').toUpperCase();

    // actions
    node.querySelector('.edit').addEventListener('click', (e) => {
      e.stopPropagation();
      openEdit(it.id);
    });
    node.querySelector('.delete').addEventListener('click', (e) => {
      e.stopPropagation();
      removeImage(it.id);
    });

    // drag handle (we allow whole card to drag)
    art.addEventListener('dragstart', onDragStart);
    art.addEventListener('dragover', onDragOver);
    art.addEventListener('drop', onDrop);

    // click to open lightbox
    art.addEventListener('click', ()=> openLightboxAtId(it.id));

    galleryEl.appendChild(node);
  });

  // refresh AOS
  AOS.refreshHard();
}

/* ------------- filtering & search ------------- */
function applyFilters(){
  currentFilter = document.querySelector('[data-filter].active')?.dataset.filter || 'all';
  currentQuery = (searchInput.value || '').trim().toLowerCase();

  filtered = images.filter(it => {
    const catOk = currentFilter === 'all' ? true : it.category === currentFilter;
    const textOk = currentQuery ? (it.title || '').toLowerCase().includes(currentQuery) : true;
    return catOk && textOk;
  });
}

/* ------------- uploads ------------- */
fileInput.addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  for(const f of files){
    if(!f.type.startsWith('image/')) continue;
    const data = await readFileAsDataURL(f);
    images.unshift({ id: id(), src: data, title: f.name.replace(/\.[^.]+$/,''), category: 'people' });
  }
  save(); render();
});

function readFileAsDataURL(file){
  return new Promise(res => {
    const r = new FileReader();
    r.onload = ()=> res(r.result);
    r.readAsDataURL(file);
  });
}

/* ------------- drag & drop reorder ------------- */
let dragId = null;
function onDragStart(e){
  dragId = e.currentTarget.dataset.id;
  e.dataTransfer.effectAllowed = 'move';
}
function onDragOver(e){
  e.preventDefault();
  e.dataTransfer.dropEffect = 'move';
}
function onDrop(e){
  e.preventDefault();
  const dropId = e.currentTarget.dataset.id;
  if(!dragId || dragId === dropId) return;
  // reorder images array: move dragId to before dropId
  const fromIdx = images.findIndex(x=>x.id===dragId);
  const toIdx = images.findIndex(x=>x.id===dropId);
  if(fromIdx === -1 || toIdx === -1) return;
  const [moved] = images.splice(fromIdx,1);
  images.splice(toIdx,0,moved);
  save();
  render();
}

/* ------------- edit / delete ------------- */
function openEdit(imgId){
  editingId = imgId;
  const it = images.find(x=>x.id===imgId);
  if(!it) return;
  edit_title.value = it.title || '';
  edit_category.value = it.category || 'people';
  editModal.classList.add('open');
  editModal.setAttribute('aria-hidden','false');
}
cancelEdit.addEventListener('click', ()=> {
  editingId = null;
  editModal.classList.remove('open');
  editModal.setAttribute('aria-hidden','true');
});
saveEdit.addEventListener('click', ()=>{
  const it = images.find(x=>x.id===editingId);
  if(!it) return;
  it.title = edit_title.value || it.title;
  it.category = edit_category.value || it.category;
  save();
  render();
  cancelEdit.click();
});
deleteImageBtn.addEventListener('click', ()=>{
  if(!editingId) return;
  removeImage(editingId);
  cancelEdit.click();
});
function removeImage(imgId){
  images = images.filter(x=>x.id!==imgId);
  save();
  render();
}

/* ------------- lightbox & slideshow ------------- */
function openLightboxAtId(imgId){
  const idx = filtered.findIndex(x=>x.id===imgId);
  if(idx === -1) return;
  lbIndex = idx;
  showLB();
}
function showLB(){
  const it = filtered[lbIndex];
  if(!it) return;
  lbImg.src = it.src;
  lbTitle.textContent = it.title || '';
  lbCategory.textContent = (it.category || '').toUpperCase();
  lb.classList.add('open');
  lb.setAttribute('aria-hidden','false');

  // GSAP animate
  gsap.fromTo(lbImg, {scale:0.96, opacity:0}, {scale:1, opacity:1, duration:0.36, ease:'power2.out'});
}
function closeLB(){
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden','true');
  stopSlideshow();
}
lbClose.addEventListener('click', closeLB);
lbPrev.addEventListener('click', ()=>{
  lbIndex = (lbIndex - 1 + filtered.length) % filtered.length; showLB();
});
lbNext.addEventListener('click', ()=>{
  lbIndex = (lbIndex + 1) % filtered.length; showLB();
});
window.addEventListener('keydown', (e)=>{
  if(!lb.classList.contains('open')) return;
  if(e.key === 'ArrowRight') lbNext.click();
  if(e.key === 'ArrowLeft') lbPrev.click();
  if(e.key === 'Escape') closeLB();
});

lbPlay.addEventListener('click', startSlideshow);
lbPause.addEventListener('click', stopSlideshow);

function startSlideshow(){
  if(slideshowTimer) return;
  lbPlay.style.display = 'none';
  lbPause.style.display = 'inline-block';
  slideshowTimer = setInterval(()=> {
    lbIndex = (lbIndex + 1) % filtered.length;
    showLB();
  }, 2500);
}
function stopSlideshow(){
  if(!slideshowTimer) return;
  clearInterval(slideshowTimer);
  slideshowTimer = null;
  lbPlay.style.display = 'inline-block';
  lbPause.style.display = 'none';
}

/* ------------- helpers ------------- */
filterBtns.forEach(b=>{
  b.addEventListener('click', ()=>{
    filterBtns.forEach(x=>x.classList.remove('active'));
    b.classList.add('active');
    currentFilter = b.dataset.filter;
    render();
  });
});
searchInput.addEventListener('input', ()=> render());

themeToggle.addEventListener('click', ()=>{
  const isDark = !document.body.classList.contains('dark');
  document.body.classList.toggle('dark', isDark);
  saveTheme(isDark);
});

// reset to demo images
clearBtn.addEventListener('click', ()=>{
  if(!confirm('Reset gallery to demo images? This will remove uploaded images.')) return;
  images = defaults.slice();
  save(); render();
});

// shuffle images
shuffleBtn.addEventListener('click', ()=>{
  images = shuffle(images);
  save(); render();
});
function shuffle(arr){ for(let i=arr.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]] } return arr }

/* ------------- drag & drop upload from desktop to gallery ------------- */
['dragenter','dragover','dragleave','drop'].forEach(evt=>{
  document.addEventListener(evt, (e)=> e.preventDefault());
});
document.addEventListener('drop', async (e)=>{
  const files = Array.from(e.dataTransfer.files || []);
  const imgs = files.filter(f=>f.type && f.type.startsWith('image/'));
  if(!imgs.length) return;
  for(const f of imgs){
    const data = await readFileAsDataURL(f);
    images.unshift({ id: id(), src: data, title: f.name.replace(/\.[^.]+$/,''), category: 'people' });
  }
  save(); render();
});

/* ------------- storage sync across tabs ------------- */
window.addEventListener('storage', (e)=>{
  if(e.key === STORAGE_KEY) {
    load(); render();
  }
});

/* ------------- init AOS & load data ------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  AOS.init({ duration: 700, once: true, easing: 'ease-out-cubic' });

  // load data
  load();
  render();

  // theme
  const dark = loadTheme();
  document.body.classList.toggle('dark', dark);

  // attach file input click (label handles it). fileInput already wired.
});

/* ------------- utility: open by clicking outside to close LB ------------- */
lb.addEventListener('click', (e)=> { if(e.target === lb) closeLB(); });

/* ------------- accessibility: focus outlines on keyboard navigation ------------- */
document.addEventListener('keyup', (e)=> {
  if(e.key === 'Tab') document.body.classList.add('show-focus');
});