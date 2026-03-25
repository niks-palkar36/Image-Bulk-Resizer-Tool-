<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>BulkResize — Fast Browser-Based Image Resizer</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet"/>
<style>
  :root {
    --bg: #0d0d0d;
    --surface: #161616;
    --surface2: #1f1f1f;
    --border: #2a2a2a;
    --accent: #e8ff47;
    --accent2: #47c8ff;
    --text: #f0f0f0;
    --muted: #666;
    --danger: #ff5555;
    --success: #55ff99;
    --radius: 10px;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Syne', sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* HEADER */
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 40px;
    border-bottom: 1px solid var(--border);
    position: sticky; top: 0;
    background: rgba(13,13,13,0.92);
    backdrop-filter: blur(12px);
    z-index: 100;
  }
  .logo { font-size: 1.4rem; font-weight: 800; letter-spacing: -0.5px; }
  .logo span { color: var(--accent); }
  .badge {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    background: var(--surface2);
    border: 1px solid var(--border);
    padding: 4px 10px;
    border-radius: 20px;
    color: var(--muted);
  }

  /* HERO */
  .hero {
    text-align: center;
    padding: 60px 20px 30px;
  }
  .hero h1 {
    font-size: clamp(2.4rem, 6vw, 5rem);
    font-weight: 800;
    line-height: 1.05;
    letter-spacing: -2px;
  }
  .hero h1 em { color: var(--accent); font-style: normal; }
  .hero p {
    margin-top: 14px;
    color: var(--muted);
    font-size: 1rem;
    max-width: 500px;
    margin-inline: auto;
  }

  /* MAIN LAYOUT */
  .container { max-width: 960px; margin: 0 auto; padding: 0 20px 80px; }

  /* DROPZONE */
  .dropzone {
    border: 2px dashed var(--border);
    border-radius: 16px;
    padding: 56px 20px;
    text-align: center;
    cursor: pointer;
    transition: border-color 0.2s, background 0.2s;
    position: relative;
    background: var(--surface);
    margin-bottom: 24px;
  }
  .dropzone:hover, .dropzone.dragover {
    border-color: var(--accent);
    background: rgba(232,255,71,0.04);
  }
  .dropzone input { display: none; }
  .drop-icon { font-size: 3rem; margin-bottom: 12px; opacity: 0.6; }
  .dropzone h2 { font-size: 1.2rem; font-weight: 700; }
  .dropzone p { color: var(--muted); font-size: 0.85rem; margin-top: 6px; }
  .dropzone .supported {
    margin-top: 14px;
    display: flex;
    gap: 6px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .tag {
    font-family: 'DM Mono', monospace;
    font-size: 0.7rem;
    background: var(--surface2);
    border: 1px solid var(--border);
    padding: 3px 9px;
    border-radius: 20px;
    color: var(--muted);
  }

  /* CONTROLS PANEL */
  .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 28px;
    margin-bottom: 24px;
  }
  .panel-title {
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 20px;
  }
  .control-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
  }
  @media(max-width:600px){ .control-grid { grid-template-columns: 1fr; } }
  .field label {
    display: block;
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--muted);
    margin-bottom: 7px;
    letter-spacing: 0.5px;
  }
  .field input[type=number], .field select {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 11px 14px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s;
  }
  .field input:focus, .field select:focus { border-color: var(--accent); }

  /* RESIZE MODE TABS */
  .mode-tabs {
    display: flex;
    gap: 6px;
    margin-bottom: 20px;
    flex-wrap: wrap;
  }
  .mode-tab {
    padding: 8px 16px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface2);
    color: var(--muted);
    font-family: 'Syne', sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
  }
  .mode-tab.active {
    background: var(--accent);
    color: #000;
    border-color: var(--accent);
  }

  /* QUALITY SLIDER */
  .quality-row {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-top: 6px;
  }
  input[type=range] {
    -webkit-appearance: none;
    flex: 1;
    height: 4px;
    border-radius: 2px;
    background: var(--border);
    outline: none;
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px; height: 16px;
    border-radius: 50%;
    background: var(--accent);
    cursor: pointer;
  }
  .quality-val {
    font-family: 'DM Mono', monospace;
    font-size: 0.85rem;
    color: var(--accent);
    min-width: 32px;
    text-align: right;
  }

  /* FORMAT PILLS */
  .format-group { display: flex; gap: 8px; flex-wrap: wrap; }
  .fmt-pill {
    padding: 7px 16px;
    border-radius: 8px;
    border: 1px solid var(--border);
    background: var(--surface2);
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    font-size: 0.78rem;
    cursor: pointer;
    transition: all 0.15s;
  }
  .fmt-pill.active { background: var(--accent2); color: #000; border-color: var(--accent2); }

  /* PREVIEW GRID */
  #previewSection { display: none; }
  .preview-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
  }
  .preview-header h3 { font-size: 1rem; font-weight: 700; }
  .img-count {
    font-family: 'DM Mono', monospace;
    font-size: 0.8rem;
    color: var(--accent);
  }
  .img-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 10px;
    margin-bottom: 24px;
    max-height: 360px;
    overflow-y: auto;
    padding-right: 4px;
  }
  .img-item {
    position: relative;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 10px;
    overflow: hidden;
    aspect-ratio: 1;
    cursor: pointer;
    transition: border-color 0.15s;
  }
  .img-item:hover { border-color: var(--accent); }
  .img-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
  .img-remove {
    position: absolute;
    top: 5px; right: 5px;
    width: 22px; height: 22px;
    background: rgba(0,0,0,0.7);
    border: none;
    border-radius: 50%;
    color: #fff;
    font-size: 0.75rem;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    opacity: 0;
    transition: opacity 0.15s;
  }
  .img-item:hover .img-remove { opacity: 1; }
  .img-name {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    background: rgba(0,0,0,0.6);
    font-size: 0.62rem;
    font-family: 'DM Mono', monospace;
    padding: 4px 6px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: #ccc;
  }

  /* ACTION BUTTON */
  .btn-resize {
    width: 100%;
    padding: 17px;
    background: var(--accent);
    color: #000;
    border: none;
    border-radius: 12px;
    font-family: 'Syne', sans-serif;
    font-size: 1.1rem;
    font-weight: 800;
    letter-spacing: -0.3px;
    cursor: pointer;
    transition: transform 0.15s, opacity 0.15s;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
  .btn-resize:hover { transform: translateY(-2px); }
  .btn-resize:active { transform: scale(0.98); }
  .btn-resize:disabled { opacity: 0.4; cursor: not-allowed; transform: none; }

  /* PROGRESS */
  .progress-wrap { display: none; margin-top: 20px; }
  .progress-bar-bg {
    background: var(--surface2);
    border-radius: 4px;
    height: 6px;
    overflow: hidden;
    margin-bottom: 10px;
  }
  .progress-bar-fill {
    height: 100%;
    background: var(--accent);
    border-radius: 4px;
    width: 0%;
    transition: width 0.3s;
  }
  .progress-label {
    font-family: 'DM Mono', monospace;
    font-size: 0.8rem;
    color: var(--muted);
    text-align: center;
  }

  /* STATS */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(3,1fr);
    gap: 12px;
    margin-bottom: 24px;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 18px;
    text-align: center;
  }
  .stat-card .val {
    font-size: 1.6rem;
    font-weight: 800;
    color: var(--accent);
  }
  .stat-card .lbl {
    font-size: 0.72rem;
    color: var(--muted);
    margin-top: 4px;
    font-family: 'DM Mono', monospace;
  }

  /* TOAST */
  .toast {
    position: fixed;
    bottom: 30px; left: 50%;
    transform: translateX(-50%) translateY(60px);
    background: var(--surface2);
    border: 1px solid var(--border);
    padding: 12px 22px;
    border-radius: 12px;
    font-size: 0.85rem;
    font-weight: 600;
    transition: transform 0.3s, opacity 0.3s;
    opacity: 0;
    pointer-events: none;
    z-index: 999;
  }
  .toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }
  .toast.success { border-color: var(--success); color: var(--success); }
  .toast.error { border-color: var(--danger); color: var(--danger); }

  /* SCROLLBAR */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }

  /* LOCK RATIO */
  .lock-row {
    grid-column: 1 / -1;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .lock-row label { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.82rem; color: var(--muted); font-weight: 600; }
  .switch {
    position: relative;
    width: 38px; height: 22px;
  }
  .switch input { opacity: 0; width: 0; height: 0; }
  .slider-switch {
    position: absolute;
    inset: 0;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 22px;
    transition: 0.2s;
    cursor: pointer;
  }
  .slider-switch::before {
    content: '';
    position: absolute;
    width: 14px; height: 14px;
    left: 3px; top: 3px;
    background: var(--muted);
    border-radius: 50%;
    transition: 0.2s;
  }
  .switch input:checked + .slider-switch { background: var(--accent); border-color: var(--accent); }
  .switch input:checked + .slider-switch::before { transform: translateX(16px); background: #000; }

  /* PREFIX */
  .prefix-input {
    width: 100%;
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: var(--radius);
    padding: 11px 14px;
    color: var(--text);
    font-family: 'DM Mono', monospace;
    font-size: 0.9rem;
    outline: none;
    transition: border-color 0.2s;
  }
  .prefix-input:focus { border-color: var(--accent); }

  .divider {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 0.7rem;
    color: var(--muted);
    font-family: 'DM Mono', monospace;
    letter-spacing: 1px;
    margin: 6px 0;
  }
  .divider::before, .divider::after { content:''; flex:1; height:1px; background:var(--border); }
</style>
</head>
<body>

<header>
  <div class="logo">Bulk<span>Resize</span></div>
  <div class="badge">100% Client-Side · No Upload</div>
</header>

<div class="hero">
  <h1>Resize images<br/><em>in bulk, instantly</em></h1>
  <p>Drop your images, set dimensions, download. Everything runs in your browser — nothing leaves your device.</p>
</div>

<div class="container">

  <!-- DROPZONE -->
  <div class="dropzone" id="dropzone">
    <input type="file" id="imageInput" accept="image/*" multiple/>
    <div class="drop-icon">⬛</div>
    <h2>Drop images here or click to browse</h2>
    <p>Select multiple files at once</p>
    <div class="supported">
      <span class="tag">JPEG</span>
      <span class="tag">PNG</span>
      <span class="tag">WebP</span>
      <span class="tag">GIF</span>
      <span class="tag">BMP</span>
    </div>
  </div>

  <!-- PREVIEW -->
  <div id="previewSection">
    <div class="stats-row" id="statsRow">
      <div class="stat-card"><div class="val" id="statCount">0</div><div class="lbl">Images</div></div>
      <div class="stat-card"><div class="val" id="statSize">0 MB</div><div class="lbl">Total Size</div></div>
      <div class="stat-card"><div class="val" id="statTypes">—</div><div class="lbl">Formats</div></div>
    </div>

    <div class="preview-header">
      <h3>Selected Images</h3>
      <div style="display:flex;gap:10px;align-items:center;">
        <span class="img-count" id="imgCount">0 files</span>
        <button onclick="clearAll()" style="background:none;border:1px solid var(--border);color:var(--muted);padding:4px 12px;border-radius:6px;font-size:0.75rem;cursor:pointer;font-family:'Syne',sans-serif;">Clear All</button>
      </div>
    </div>
    <div class="img-grid" id="imgGrid"></div>
  </div>

  <!-- CONTROLS -->
  <div class="panel">
    <div class="panel-title">Resize Mode</div>
    <div class="mode-tabs">
      <button class="mode-tab active" onclick="setMode('dimensions',this)">By Dimensions</button>
      <button class="mode-tab" onclick="setMode('percentage',this)">By Percentage</button>
      <button class="mode-tab" onclick="setMode('maxdim',this)">Max Width/Height</button>
    </div>

    <div id="modeDimensions">
      <div class="control-grid">
        <div class="field">
          <label>WIDTH (px)</label>
          <input type="number" id="widthInput" placeholder="e.g. 1920" min="1"/>
        </div>
        <div class="field">
          <label>HEIGHT (px)</label>
          <input type="number" id="heightInput" placeholder="e.g. 1080" min="1"/>
        </div>
        <div class="lock-row">
          <label>
            <span class="switch">
              <input type="checkbox" id="lockAspect" checked/>
              <span class="slider-switch"></span>
            </span>
            Lock Aspect Ratio
          </label>
        </div>
      </div>
    </div>

    <div id="modePercentage" style="display:none;">
      <div class="control-grid">
        <div class="field" style="grid-column:1/-1;">
          <label>SCALE PERCENTAGE</label>
          <div class="quality-row">
            <input type="range" id="percentSlider" min="1" max="200" value="50" oninput="document.getElementById('percentVal').textContent=this.value+'%'"/>
            <span class="quality-val" id="percentVal">50%</span>
          </div>
        </div>
      </div>
    </div>

    <div id="modeMaxdim" style="display:none;">
      <div class="control-grid">
        <div class="field" style="grid-column:1/-1;">
          <label>MAX DIMENSION (px) — Longest side will not exceed this</label>
          <input type="number" id="maxDimInput" placeholder="e.g. 1200" min="1"/>
        </div>
      </div>
    </div>
  </div>

  <div class="panel">
    <div class="panel-title">Output Settings</div>
    <div class="control-grid">
      <div class="field">
        <label>OUTPUT FORMAT</label>
        <div class="format-group">
          <div class="fmt-pill active" onclick="setFormat('jpeg',this)">JPEG</div>
          <div class="fmt-pill" onclick="setFormat('png',this)">PNG</div>
          <div class="fmt-pill" onclick="setFormat('webp',this)">WebP</div>
        </div>
      </div>
      <div class="field">
        <label>QUALITY</label>
        <div class="quality-row">
          <input type="range" id="qualitySlider" min="10" max="100" value="90" oninput="document.getElementById('qualityVal').textContent=this.value+'%'"/>
          <span class="quality-val" id="qualityVal">90%</span>
        </div>
      </div>
      <div class="field" style="grid-column:1/-1;">
        <label>FILENAME PREFIX</label>
        <input type="text" class="prefix-input" id="prefixInput" placeholder="resized_" value="resized_"/>
      </div>
    </div>
  </div>

  <!-- RESIZE BUTTON -->
  <button class="btn-resize" id="resizeBtn" disabled>
    <span>⚡</span>
    <span id="btnLabel">Resize & Download All</span>
  </button>

  <div class="progress-wrap" id="progressWrap">
    <div class="progress-bar-bg"><div class="progress-bar-fill" id="progressFill"></div></div>
    <div class="progress-label" id="progressLabel">Processing...</div>
  </div>

</div>

<div class="toast" id="toast"></div>

<script>
  let images = [];
  let currentMode = 'dimensions';
  let currentFormat = 'jpeg';

  const dropzone = document.getElementById('dropzone');
  const imageInput = document.getElementById('imageInput');
  const resizeBtn = document.getElementById('resizeBtn');

  // Drag & Drop
  dropzone.addEventListener('click', () => imageInput.click());
  dropzone.addEventListener('dragover', e => { e.preventDefault(); dropzone.classList.add('dragover'); });
  dropzone.addEventListener('dragleave', () => dropzone.classList.remove('dragover'));
  dropzone.addEventListener('drop', e => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    addImages(files);
  });
  imageInput.addEventListener('change', () => addImages(Array.from(imageInput.files)));

  function addImages(newFiles) {
    const existing = new Set(images.map(f => f.name + f.size));
    newFiles.forEach(f => { if(!existing.has(f.name+f.size)) images.push(f); });
    renderGrid();
    updateStats();
    document.getElementById('previewSection').style.display = images.length ? 'block' : 'none';
    resizeBtn.disabled = images.length === 0;
    document.getElementById('btnLabel').textContent = `Resize & Download All (${images.length})`;
    imageInput.value = '';
  }

  function renderGrid() {
    const grid = document.getElementById('imgGrid');
    grid.innerHTML = '';
    document.getElementById('imgCount').textContent = images.length + ' file' + (images.length !== 1 ? 's' : '');
    images.forEach((file, i) => {
      const item = document.createElement('div');
      item.className = 'img-item';
      const img = document.createElement('img');
      img.src = URL.createObjectURL(file);
      img.loading = 'lazy';
      const name = document.createElement('div');
      name.className = 'img-name';
      name.textContent = file.name;
      const rmBtn = document.createElement('button');
      rmBtn.className = 'img-remove';
      rmBtn.innerHTML = '✕';
      rmBtn.onclick = (e) => { e.stopPropagation(); removeImage(i); };
      item.appendChild(img);
      item.appendChild(name);
      item.appendChild(rmBtn);
      grid.appendChild(item);
    });
  }

  function removeImage(i) {
    images.splice(i,1);
    renderGrid(); updateStats();
    if(!images.length) { document.getElementById('previewSection').style.display='none'; resizeBtn.disabled=true; }
    document.getElementById('btnLabel').textContent = images.length ? `Resize & Download All (${images.length})` : 'Resize & Download All';
  }

  function clearAll() { images=[]; renderGrid(); updateStats(); document.getElementById('previewSection').style.display='none'; resizeBtn.disabled=true; }

  function updateStats() {
    document.getElementById('statCount').textContent = images.length;
    const total = images.reduce((a,f) => a+f.size, 0);
    document.getElementById('statSize').textContent = total > 1e6 ? (total/1e6).toFixed(1)+' MB' : (total/1e3).toFixed(0)+' KB';
    const types = [...new Set(images.map(f => f.type.split('/')[1].toUpperCase()))];
    document.getElementById('statTypes').textContent = types.slice(0,3).join(', ') || '—';
  }

  function setMode(mode, el) {
    currentMode = mode;
    document.querySelectorAll('.mode-tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('modeDimensions').style.display = mode === 'dimensions' ? '' : 'none';
    document.getElementById('modePercentage').style.display = mode === 'percentage' ? '' : 'none';
    document.getElementById('modeMaxdim').style.display = mode === 'maxdim' ? '' : 'none';
  }

  function setFormat(fmt, el) {
    currentFormat = fmt;
    document.querySelectorAll('.fmt-pill').forEach(p => p.classList.remove('active'));
    el.classList.add('active');
  }

  function computeDimensions(imgW, imgH) {
    if(currentMode === 'dimensions') {
      const w = parseInt(document.getElementById('widthInput').value) || 0;
      const h = parseInt(document.getElementById('heightInput').value) || 0;
      const lock = document.getElementById('lockAspect').checked;
      if(!w && !h) return null;
      if(w && h && !lock) return {w, h};
      if(w && h && lock) return {w, h};
      if(w && !h) return {w, h: Math.round((imgH/imgW)*w)};
      if(!w && h) return {w: Math.round((imgW/imgH)*h), h};
    }
    if(currentMode === 'percentage') {
      const pct = parseInt(document.getElementById('percentSlider').value) / 100;
      return {w: Math.round(imgW*pct), h: Math.round(imgH*pct)};
    }
    if(currentMode === 'maxdim') {
      const max = parseInt(document.getElementById('maxDimInput').value);
      if(!max) return null;
      const ratio = Math.min(max/imgW, max/imgH);
      if(ratio >= 1) return {w: imgW, h: imgH};
      return {w: Math.round(imgW*ratio), h: Math.round(imgH*ratio)};
    }
    return null;
  }

  resizeBtn.addEventListener('click', async () => {
    if(!images.length) return;
    const quality = parseInt(document.getElementById('qualitySlider').value) / 100;
    const prefix = document.getElementById('prefixInput').value || 'resized_';
    const mimeMap = { jpeg:'image/jpeg', png:'image/png', webp:'image/webp' };
    const mime = mimeMap[currentFormat];
    const ext = currentFormat === 'jpeg' ? 'jpg' : currentFormat;

    resizeBtn.disabled = true;
    const progressWrap = document.getElementById('progressWrap');
    progressWrap.style.display = 'block';

    let done = 0;
    const total = images.length;

    for(const file of images) {
      await new Promise(resolve => {
        const reader = new FileReader();
        reader.onload = e => {
          const img = new Image();
          img.onload = () => {
            const dims = computeDimensions(img.width, img.height);
            if(!dims) { toast('Please set resize dimensions.', 'error'); resolve(); return; }
            const canvas = document.createElement('canvas');
            canvas.width = dims.w;
            canvas.height = dims.h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, dims.w, dims.h);
            canvas.toBlob(blob => {
              const baseName = file.name.replace(/\.[^.]+$/, '');
              const link = document.createElement('a');
              link.href = URL.createObjectURL(blob);
              link.download = prefix + baseName + '.' + ext;
              link.click();
              done++;
              const pct = Math.round((done/total)*100);
              document.getElementById('progressFill').style.width = pct + '%';
              document.getElementById('progressLabel').textContent = `Processing ${done} of ${total}...`;
              setTimeout(resolve, 80);
            }, mime, quality);
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      });
    }

    document.getElementById('progressLabel').textContent = `✓ ${total} image${total>1?'s':''} downloaded!`;
    document.getElementById('progressFill').style.background = 'var(--success)';
    toast(`${total} image${total>1?'s':''} resized & downloaded!`, 'success');
    resizeBtn.disabled = false;
    setTimeout(() => { progressWrap.style.display='none'; document.getElementById('progressFill').style.width='0%'; document.getElementById('progressFill').style.background='var(--accent)'; }, 3500);
  });

  function toast(msg, type='') {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.className = 'toast ' + type;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3000);
  }
</script>
</body>
</html>