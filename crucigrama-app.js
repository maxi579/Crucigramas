// Crucigrama App — Estilo La Nación
class CrucigramaApp {
  constructor() {
    this.puzzle = null;
    this.userGrid = [];
    this.selectedCell = null;
    this.direction = 'across';
    this.timer = 0;
    this.timerInterval = null;
    this.isComplete = false;
    this.solvedWords = new Set(); // track which clues are already solved
    this.streak = parseInt(localStorage.getItem('cruci_streak')||'0');
    this.lastPlayed = localStorage.getItem('cruci_lastDate')||'';
    this.init();
  }

  init() {
    const today = this.today();
    this.puzzle = generatePuzzle(today);
    this.userGrid = Array.from({length:this.puzzle.rows}, ()=>Array(this.puzzle.cols).fill(''));
    const saved = localStorage.getItem('cruci_'+today);
    if (saved) { try { const d=JSON.parse(saved); this.userGrid=d.grid; this.timer=d.timer||0; this.isComplete=d.complete||false; } catch(e){} }
    this.render();
    if (!this.isComplete) this.startTimer();
    this.setupKeys();
  }

  today() { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }

  fmtDate() {
    const d=new Date();
    const dias=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    const meses=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
    return `${dias[d.getDay()]} ${d.getDate()} de ${meses[d.getMonth()]} de ${d.getFullYear()}`;
  }

  fmtTime(s) { return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }

  startTimer() { this.timerInterval = setInterval(()=>{ this.timer++; const e=document.getElementById('timer'); if(e) e.textContent=this.fmtTime(this.timer); this.save(); }, 1000); }

  save() { localStorage.setItem('cruci_'+this.today(), JSON.stringify({grid:this.userGrid,timer:this.timer,complete:this.isComplete})); }

  filled() {
    let f=0,t=0;
    for(let r=0;r<this.puzzle.rows;r++) for(let c=0;c<this.puzzle.cols;c++)
      if(this.puzzle.grid[r][c]!==null) { t++; if(this.userGrid[r][c]) f++; }
    return {f,t};
  }

  isSolved(clue) { return clue.cells.every((c,i)=>this.userGrid[c.row]?.[c.col]===clue.word[i]); }

  activeClue() {
    if(!this.selectedCell) return null;
    const list = this.direction==='across'?this.puzzle.across:this.puzzle.down;
    return list.find(cl=>cl.cells.some(c=>c.row===this.selectedCell.row&&c.col===this.selectedCell.col))||null;
  }

  isHighlighted(r,c) {
    const cl=this.activeClue();
    return cl ? cl.cells.some(cell=>cell.row===r&&cell.col===c) : false;
  }

  allClues() { return [...this.puzzle.across,...this.puzzle.down]; }

  render() {
    const {f,t} = this.filled();
    const pct = t?Math.round(f/t*100):0;
    const ac = this.activeClue();

    document.getElementById('app').innerHTML = `
      <div class="app-container">
        <header class="header">
          <div class="header-brand">
            <span class="header-title">Crucigrama</span>
            <span class="header-subtitle">Conocimiento General</span>
          </div>
          <div class="header-right">
            <span class="header-date">📅 ${this.fmtDate()}</span>
            <span class="header-stat">⏱ <span class="val" id="timer">${this.fmtTime(this.timer)}</span></span>
            <span class="header-stat">🔥 <span class="val">${this.streak}</span> racha</span>
          </div>
        </header>

        <div class="clue-nav" id="clue-nav">
          <button class="clue-nav-btn" onclick="app.prevClue()">‹</button>
          <span class="clue-nav-label">${ac ? (ac.direction==='across'?'H':'V')+ac.number+'.' : '—'}</span>
          <span class="clue-nav-text">${ac ? ac.clue : 'Seleccioná una celda para comenzar.'}</span>
          <button class="clue-nav-btn" onclick="app.nextClue()">›</button>
        </div>

        <div class="main-layout">
          <div class="grid-wrapper">
            ${this.renderGrid()}
            <div class="grid-info">
              <span>${this.puzzle.totalWords} palabras</span>
              <div class="grid-actions">
                <button class="action-btn" onclick="app.revealLetter()">💡 Letra</button>
                <button class="action-btn" onclick="app.checkAll()">✓ Verificar</button>
              </div>
            </div>
            <div class="progress-bar-container">
              <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
              <div class="progress-info"><span>${f} de ${t} letras</span><span>${pct}%</span></div>
            </div>
          </div>

          <div class="clues-container">
            <div class="clues-section">
              <div class="clues-section-title"><span class="arrow">▸</span> Horizontales</div>
              ${this.puzzle.across.map(c=>this.renderClue(c,'across')).join('')}
            </div>
            <div class="clues-section">
              <div class="clues-section-title"><span class="arrow">▾</span> Verticales</div>
              ${this.puzzle.down.map(c=>this.renderClue(c,'down')).join('')}
            </div>
          </div>
        </div>
      </div>
      <div class="modal-overlay" id="modal-overlay"><div class="modal" id="modal"></div></div>
      <div class="toast-container" id="toasts"></div>
      <canvas id="confetti-canvas"></canvas>
    `;
    if(this.isComplete) this.showModal();
  }

  renderGrid() {
    const {grid,rows,cols,numberMap} = this.puzzle;
    let h = `<div class="crossword-grid" id="grid" style="grid-template-columns:repeat(${cols},40px)">`;
    for(let r=0;r<rows;r++) for(let c=0;c<cols;c++) {
      const blk = grid[r][c]===null;
      const k = `${r},${c}`;
      const num = numberMap[k]||'';
      const letter = this.userGrid[r]?.[c]||'';
      const sel = this.selectedCell&&this.selectedCell.row===r&&this.selectedCell.col===c;
      const hl = !sel && this.isHighlighted(r,c);
      let cls='cell';
      if(blk) cls+=' black';
      if(sel) cls+=' selected';
      else if(hl) cls+=' highlighted';
      h+=`<div class="${cls}" data-r="${r}" data-c="${c}" onclick="app.click(${r},${c})">`;
      if(num) h+=`<span class="cell-number">${num}</span>`;
      if(!blk) h+=`<span class="cell-letter">${letter}</span>`;
      h+=`</div>`;
    }
    return h+'</div>';
  }

  renderClue(cl,dir) {
    const active = this.selectedCell && dir===this.direction && cl.cells.some(c=>c.row===this.selectedCell.row&&c.col===this.selectedCell.col);
    const solved = this.isSolved(cl);
    let cls='clue-item';
    if(active) cls+=' active';
    if(solved) cls+=' solved';
    return `<div class="${cls}" onclick="app.clickClue(${cl.number},'${dir}')"><span class="clue-num">${cl.number}.</span><span class="clue-text">${cl.clue}</span></div>`;
  }

  click(r,c) {
    if(this.puzzle.grid[r][c]===null||this.isComplete) return;
    if(this.selectedCell&&this.selectedCell.row===r&&this.selectedCell.col===c) this.direction=this.direction==='across'?'down':'across';
    this.selectedCell={row:r,col:c};
    if(!this.activeClue()) this.direction=this.direction==='across'?'down':'across';
    this.updateUI();
  }

  clickClue(num,dir) {
    this.direction=dir;
    const list=dir==='across'?this.puzzle.across:this.puzzle.down;
    const cl=list.find(c=>c.number===num);
    if(cl) { const empty=cl.cells.find(c=>!this.userGrid[c.row][c.col]); this.selectedCell=empty||cl.cells[0]; }
    this.updateUI();
  }

  prevClue() { this.navigateClue(-1); }
  nextClue() { this.navigateClue(1); }

  navigateClue(delta) {
    const all = [...this.puzzle.across.map(c=>({...c,dir:'across'})),...this.puzzle.down.map(c=>({...c,dir:'down'}))];
    const ac = this.activeClue();
    let idx = ac ? all.findIndex(c=>c.number===ac.number&&c.dir===ac.direction) : -1;
    idx = (idx+delta+all.length)%all.length;
    const next = all[idx];
    this.direction = next.dir;
    const empty = next.cells.find(c=>!this.userGrid[c.row][c.col]);
    this.selectedCell = empty||next.cells[0];
    this.updateUI();
  }

  setupKeys() {
    document.addEventListener('keydown', e => {
      if(this.isComplete||!this.selectedCell) return;
      const {row,col} = this.selectedCell;
      if(e.key==='ArrowRight'){e.preventDefault();this.move(0,1);}
      else if(e.key==='ArrowLeft'){e.preventDefault();this.move(0,-1);}
      else if(e.key==='ArrowDown'){e.preventDefault();this.move(1,0);}
      else if(e.key==='ArrowUp'){e.preventDefault();this.move(-1,0);}
      else if(e.key==='Tab'){e.preventDefault();this.navigateClue(e.shiftKey?-1:1);}
      else if(e.key==='Backspace'||e.key==='Delete') {
        e.preventDefault();
        if(this.userGrid[row][col]) { this.userGrid[row][col]=''; }
        else { const dr=this.direction==='across'?0:-1,dc=this.direction==='across'?-1:0;
          const nr=row+dr,nc=col+dc;
          if(nr>=0&&nc>=0&&this.puzzle.grid[nr]?.[nc]!==null&&this.puzzle.grid[nr]?.[nc]!==undefined) {
            this.selectedCell={row:nr,col:nc}; this.userGrid[nr][nc]=''; } }
        this.updateUI();
      }
      else if(/^[a-zA-ZñÑ]$/.test(e.key)) {
        e.preventDefault();
        const lt = e.key.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
        this.userGrid[row][col]=lt;
        const el=document.querySelector(`[data-r="${row}"][data-c="${col}"]`);
        if(el){el.classList.add('pop');setTimeout(()=>el.classList.remove('pop'),120);}
        this.moveNext();
        this.checkWordCompletion();
        this.updateUI();
      }
    });
  }

  move(dr,dc) {
    let r=this.selectedCell.row+dr, c=this.selectedCell.col+dc;
    while(r>=0&&r<this.puzzle.rows&&c>=0&&c<this.puzzle.cols) {
      if(this.puzzle.grid[r][c]!==null) { this.selectedCell={row:r,col:c}; if(dr) this.direction='down'; if(dc) this.direction='across'; this.updateUI(); return; }
      r+=dr; c+=dc;
    }
  }

  moveNext() {
    const cl=this.activeClue(); if(!cl) return;
    const idx=cl.cells.findIndex(c=>c.row===this.selectedCell.row&&c.col===this.selectedCell.col);
    for(let i=idx+1;i<cl.cells.length;i++) { if(!this.userGrid[cl.cells[i].row][cl.cells[i].col]) { this.selectedCell=cl.cells[i]; return; } }
    if(idx+1<cl.cells.length) this.selectedCell=cl.cells[idx+1];
  }

  checkWordCompletion() {
    const newlySolved = [];
    for (const cl of this.allClues()) {
      const key = `${cl.direction}-${cl.number}`;
      if (this.isSolved(cl) && !this.solvedWords.has(key)) {
        this.solvedWords.add(key);
        newlySolved.push(cl);
      }
    }

    // For each newly solved word, animate it and show crossing letter unlocks
    for (const cl of newlySolved) {
      // Flash the completed word green
      cl.cells.forEach(c => {
        const el = document.querySelector(`[data-r="${c.row}"][data-c="${c.col}"]`);
        if (el) { el.classList.add('correct-flash'); setTimeout(() => el.classList.remove('correct-flash'), 1800); }
      });

      // Find crossing words and flash shared cells with "unlocked" animation
      const crossDir = cl.direction === 'across' ? 'down' : 'across';
      const crossClues = crossDir === 'across' ? this.puzzle.across : this.puzzle.down;
      for (const crossCl of crossClues) {
        const crossKey = `${crossCl.direction}-${crossCl.number}`;
        if (this.solvedWords.has(crossKey)) continue; // already solved, skip
        // Find shared cells
        for (const myCell of cl.cells) {
          for (const crossCell of crossCl.cells) {
            if (myCell.row === crossCell.row && myCell.col === crossCell.col) {
              // This cell is shared! Show unlock animation
              const el = document.querySelector(`[data-r="${myCell.row}"][data-c="${myCell.col}"]`);
              if (el) {
                setTimeout(() => {
                  el.classList.add('unlocked-flash');
                  setTimeout(() => el.classList.remove('unlocked-flash'), 2000);
                }, 400); // slight delay after the green flash
              }
            }
          }
        }
      }

      // Toast
      this.toast(`✅ ¡"${cl.word}" correcta! Letras desbloqueadas en cruces.`);
    }

    // Check full puzzle completion
    if (this.allClues().every(c => this.isSolved(c)) && !this.isComplete) {
      this.isComplete = true;
      clearInterval(this.timerInterval);
      const t = this.today(), y = new Date(); y.setDate(y.getDate() - 1);
      const ys = `${y.getFullYear()}-${String(y.getMonth()+1).padStart(2,'0')}-${String(y.getDate()).padStart(2,'0')}`;
      if (this.lastPlayed === ys) this.streak++; else if (this.lastPlayed !== t) this.streak = 1;
      localStorage.setItem('cruci_streak', this.streak);
      localStorage.setItem('cruci_lastDate', t);
      this.save();
      setTimeout(() => { this.confetti(); setTimeout(() => this.showModal(), 600); }, 200);
    }
  }

  updateUI() {
    // Update grid cells
    const gridEl=document.getElementById('grid');
    if(!gridEl){this.render();return;}
    gridEl.querySelectorAll('.cell').forEach(cell=>{
      const r=+cell.dataset.r, c=+cell.dataset.c;
      if(this.puzzle.grid[r][c]===null) return;
      const sel=this.selectedCell&&this.selectedCell.row===r&&this.selectedCell.col===c;
      const hl=!sel&&this.isHighlighted(r,c);
      cell.classList.toggle('selected',sel);
      cell.classList.toggle('highlighted',hl);
      const lt=cell.querySelector('.cell-letter');
      if(lt) lt.textContent=this.userGrid[r]?.[c]||'';
    });
    // Update clue nav
    const ac=this.activeClue();
    const nav=document.getElementById('clue-nav');
    if(nav&&ac) {
      nav.querySelector('.clue-nav-label').textContent=(ac.direction==='across'?'H':'V')+ac.number+'.';
      nav.querySelector('.clue-nav-text').textContent=ac.clue;
    }
    // Update clue list
    document.querySelectorAll('.clue-item').forEach(el=>el.classList.remove('active'));
    if(ac) {
      document.querySelectorAll('.clue-item').forEach(el=>{
        const numText=el.querySelector('.clue-num')?.textContent;
        if(numText===ac.number+'.') {
          const sec=el.closest('.clues-section');
          const title=sec?.querySelector('.clues-section-title')?.textContent||'';
          if((ac.direction==='across'&&title.includes('Horizontal'))||(ac.direction==='down'&&title.includes('Vertical'))) {
            el.classList.add('active');
            el.scrollIntoView({block:'nearest',behavior:'smooth'});
          }
        }
      });
    }
    // Update solved clues
    this.allClues().forEach(cl=>{
      const solved=this.isSolved(cl);
      document.querySelectorAll('.clue-item').forEach(el=>{
        if(el.querySelector('.clue-num')?.textContent===cl.number+'.') el.classList.toggle('solved',solved);
      });
    });
    // Progress
    const {f,t}=this.filled();
    const pct=t?Math.round(f/t*100):0;
    const bar=document.querySelector('.progress-fill'); if(bar)bar.style.width=pct+'%';
    const info=document.querySelector('.progress-info'); if(info)info.innerHTML=`<span>${f} de ${t} letras</span><span>${pct}%</span>`;
    this.save();
  }

  revealLetter() {
    if(!this.selectedCell||this.isComplete) return;
    const {row,col}=this.selectedCell;
    const ans=this.puzzle.grid[row][col];
    if(ans){this.userGrid[row][col]=ans;this.toast('💡 Letra revelada');this.checkWordCompletion();this.updateUI();}
  }

  checkAll() {
    let errs=0;
    for(let r=0;r<this.puzzle.rows;r++) for(let c=0;c<this.puzzle.cols;c++) {
      if(this.puzzle.grid[r][c]!==null&&this.userGrid[r][c]) {
        const el=document.querySelector(`[data-r="${r}"][data-c="${c}"]`);
        if(this.userGrid[r][c]!==this.puzzle.grid[r][c]) { errs++; if(el){el.classList.add('wrong-flash');setTimeout(()=>el.classList.remove('wrong-flash'),2000);} }
        else if(el){el.classList.add('correct-flash');setTimeout(()=>el.classList.remove('correct-flash'),2000);}
      }
    }
    this.toast(errs===0?'✅ ¡Todo correcto!':`❌ ${errs} error${errs>1?'es':''}`);
  }

  showModal() {
    const ov=document.getElementById('modal-overlay'),m=document.getElementById('modal');
    if(!ov||!m) return;
    m.innerHTML=`<span class="modal-icon">🎉</span><h2>¡Felicitaciones!</h2><p>Completaste el crucigrama del domingo</p>
      <div class="modal-stats"><div class="modal-stat"><span class="val">${this.fmtTime(this.timer)}</span><span class="lbl">Tiempo</span></div>
      <div class="modal-stat"><span class="val">${this.puzzle.totalWords}</span><span class="lbl">Palabras</span></div>
      <div class="modal-stat"><span class="val">🔥 ${this.streak}</span><span class="lbl">Racha</span></div></div>
      <button class="btn-primary" onclick="document.getElementById('modal-overlay').classList.remove('active')">Cerrar</button>`;
    ov.classList.add('active');
  }

  toast(msg) { const c=document.getElementById('toasts'); if(!c)return; const t=document.createElement('div');t.className='toast';t.textContent=msg;c.appendChild(t);setTimeout(()=>t.remove(),3000); }

  confetti() {
    const cv=document.getElementById('confetti-canvas'); if(!cv)return;
    const ctx=cv.getContext('2d'); cv.width=innerWidth; cv.height=innerHeight;
    const pcs=[], cols=['#c0392b','#e67e22','#f1c40f','#27ae60','#2980b9','#8e44ad'];
    for(let i=0;i<120;i++) pcs.push({x:Math.random()*cv.width,y:Math.random()*cv.height-cv.height,w:Math.random()*8+4,h:Math.random()*5+2,c:cols[Math.floor(Math.random()*cols.length)],vy:Math.random()*3+2,vx:(Math.random()-0.5)*2,rot:Math.random()*360,vr:(Math.random()-0.5)*10});
    let fr=0;
    (function draw(){ctx.clearRect(0,0,cv.width,cv.height);pcs.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.vy+=0.04;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot*Math.PI/180);ctx.fillStyle=p.c;ctx.fillRect(-p.w/2,-p.h/2,p.w,p.h);ctx.restore();});fr++;if(fr<160)requestAnimationFrame(draw);else ctx.clearRect(0,0,cv.width,cv.height);})();
  }
}

let app;
document.addEventListener('DOMContentLoaded',()=>{app=new CrucigramaApp();});
