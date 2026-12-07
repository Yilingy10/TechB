// Hand-traced silhouettes applied to the original pixels, not generated replacements.
const CUTOUTS={
'01':'32,20 42,16 56,17 63,22 65,34 70,42 65,48 73,52 78,69 73,79 61,81 53,87 33,87 21,78 18,65 20,53 32,47 31,39 27,30',
'02':'18,18 43,16 47,7 50,6 46,15 63,14 81,19 83,52 90,65 86,69 80,66 77,59 68,63 46,62 39,57 37,78 40,87 36,90 33,87 28,91 26,88 20,88 18,85 29,79 31,58 26,67 16,78 12,80 13,76 20,65 24,52 20,48 19,41',
'03':'45,6 59,5 67,8 73,15 74,28 71,39 65,50 64,58 78,63 87,69 98,86 100,100 34,100 37,82 43,68 51,60 49,55 41,48 37,36 36,22 39,12',
'04':'50,11 53,13 55,16 62,15 71,15 81,18 83,20 89,21 96,26 94,29 89,30 93,39 94,54 92,59 87,60 84,56 81,46 78,41 72,45 62,50 67,55 71,60 80,63 88,64 89,67 81,69 72,70 60,75 48,81 40,86 38,91 36,88 29,92 32,87 26,88 28,84 38,81 46,78 54,72 42,70 34,72 27,70 24,64 20,63 17,65 12,69 7,71 3,73 3,70 9,66 15,62 19,60 28,60 36,62 44,65 54,62 49,58 43,55 47,51 55,47 58,38 62,31 63,26 57,23 54,20 52,20 50,17',
'05':'46,14 55,13 62,16 64,22 61,26 68,28 74,33 76,47 72,51 68,50 67,72 64,78 56,80 52,78 48,80 41,78 38,73 38,49 32,52 29,48 30,33 35,28 44,26 42,21',
'06':'44,2 48,9 63,16 77,12 100,3 100,100 7,100 7,84 1,77 6,73 18,72 30,68 51,68 62,61 63,50 52,58 42,56 31,52 29,46 34,38 39,24 45,18',
'07':'31,2 43,3 51,1 67,3 76,7 78,13 71,21 69,34 74,41 80,55 78,73 70,81 59,87 42,90 19,88 4,84 1,79 3,75 10,73 24,66 26,49 31,37 28,26 23,15 27,7',
'08':'61,12 76,8 93,10 100,15 100,100 0,100 0,59 8,53 18,49 31,48 37,53 48,49 54,45 54,33 55,24 49,23 44,27 35,36 23,40 10,35 2,27 9,24 17,22 31,16 39,14 49,17',
'09':'45,19 51,19 54,24 54,29 49,32 55,35 55,42 62,58 72,77 78,82 76,86 70,90 62,85 48,69 41,53 36,46 35,41 36,36 42,34 43,30 42,25',
'10':'21,10 29,9 35,13 38,20 33,25 36,29 47,32 54,38 61,43 72,42 81,41 88,42 91,46 88,50 78,52 66,51 56,51 52,56 56,62 64,62 67,57 74,55 80,56 79,62 73,69 64,73 55,73 51,79 49,89 43,94 33,94 32,92 40,88 43,80 42,65 31,64 23,59 22,49 19,39 15,32 17,28 23,26 20,22 18,16',
'11':'1,22 5,8 14,1 29,2 34,7 40,11 38,20 41,25 38,38 45,33 48,37 47,48 45,52 49,55 53,48 58,43 56,35 55,27 61,23 63,15 71,9 80,9 87,15 93,16 97,23 93,32 88,35 86,43 97,54 100,100 0,100 0,38',
'12':'39,40 45,37 55,36 62,40 69,43 73,51 74,63 70,72 71,81 67,88 62,92 61,100 44,100 43,93 37,88 35,78 32,70 33,61 31,54 34,47',
'13':'13,0 82,0 87,10 91,18 87,27 79,35 71,43 62,49 53,51 53,55 66,56 71,60 80,60 83,47 85,40 82,37 78,33 76,28 78,27 84,36 89,33 94,31 96,32 92,38 90,43 89,56 86,64 78,68 69,67 64,63 58,72 57,80 57,91 61,98 57,100 51,96 47,99 43,98 45,91 44,80 43,76 34,73 31,66 28,62 24,71 22,87 18,91 16,89 19,72 25,60 35,57 43,56 43,52 32,49 25,43 20,35 14,27 8,18 7,8',
'14':'0,1 13,4 17,16 18,29 24,35 33,39 40,41 53,34 61,28 70,24 80,24 89,29 93,38 91,45 99,49 100,79 85,89 63,99 48,94 38,79 34,69 26,67 19,60 10,66 0,74',
'15':'47,38 56,37 62,41 65,46 69,51 77,55 81,57 83,61 80,64 77,63 74,60 68,60 65,59 68,64 76,68 84,70 88,75 86,77 82,74 79,74 72,70 62,65 57,63 52,65 47,63 42,60 36,61 29,66 23,71 18,73 15,77 12,78 10,75 16,70 22,66 30,61 37,57 35,55 31,54 31,50 34,49 39,49 43,46',
'16':'54,7 61,8 67,13 70,25 73,43 81,43 85,49 82,58 77,61 77,70 72,80 67,82 65,73 65,62 59,60 57,72 58,82 52,90 48,94 44,91 46,84 49,76 43,75 32,85 25,86 26,82 34,76 32,72 27,73 18,80 12,80 11,76 17,70 20,58 22,42 28,32 34,30 37,20 43,19 44,12',
'17':'72,43 80,44 84,50 81,55 78,58 78,67 74,71 73,77 78,80 77,84 72,82 68,79 63,79 62,88 60,96 57,97 53,94 54,87 53,77 48,76 43,96 39,96 42,78 43,68 38,55 39,51 42,52 47,60 52,57 58,53 66,50 70,48',
'18':'30,10 36,11 42,14 53,16 56,13 61,12 60,15 59,19 60,24 62,25 63,28 60,30 60,42 64,49 67,57 68,64 64,69 56,71 45,70 36,68 30,65 27,60 27,55 25,49 26,39 28,30 27,26 25,24 27,21 29,18',
'19':'38,3 52,4 58,2 77,3 82,8 87,11 87,18 82,21 82,30 80,41 76,46 83,49 89,54 91,70 89,85 94,100 0,100 0,68 1,53 10,46 23,43 28,35 30,25 32,19 29,13 31,8',
'20':'10,24 15,23 20,24 24,27 32,32 37,38 38,50 42,59 40,65 36,70 24,72 13,71 5,68 1,63 1,55 6,44 10,38 8,31 10,27 18,31 29,37 37,40 45,37 56,31 65,28 71,27 78,29 80,34 79,38 83,43 82,50 84,53 94,55 100,59 100,65 92,68 73,70 56,69 46,66 44,57 44,47 42,43 36,39'
};
const FOCAL={ '01':'50% 36%','02':'50% 50%','03':'52% 36%','04':'50% 52%','05':'53% 43%','06':'61% 30%','07':'50% 40%','08':'61% 38%','09':'50% 50%','10':'50% 51%','11':'50% 40%','12':'50% 59%','13':'50% 38%','14':'52% 48%','15':'50% 53%','16':'50% 50%','17':'50% 60%','18':'50% 40%','19':'50% 39%','20':'50% 48%'};
function renderCollage(rows){
 const board=document.getElementById('collage-pieces');board.replaceChildren();
 const globalScores=RECORDS.map(r=>Math.max(...r.scores)),lo=Math.min(...globalScores),hi=Math.max(...globalScores);
 const counts=[0,0,0,0];
 rows.forEach(r=>{const wins=winners(r),category=wins.length>1?3:wins[0],rank=[...r.scores].sort((a,b)=>b-a),gap=rank[0]-rank[1],size=21+((rank[0]-lo)/(hi-lo))*13,slot=counts[category]++,x=[20,50,78,49][category]+(slot%2?8:-6),y=24+(slot%3)*23;
 const figure=document.createElement('button');figure.className='collage-piece '+(chosen.has(r.id)?'user-selected':'user-unselected');figure.dataset.image=r.id;figure.dataset.slot=slot;figure.dataset.category=category;figure.dataset.x=x;figure.dataset.size=size;figure.setAttribute('aria-label',`View full image ${r.id}: ${r.description}, highest similarity ${rank[0].toFixed(3)}, ${chosen.has(r.id)?'you selected':'not selected'}`);figure.style.cssText=`--x:${x}%;--y:${y}%;--size:${size}%;--size-number:${size};--angle:${(Number(r.id)%2?1:-1)*(5+Math.min(gap/.02,1)*25)}deg;z-index:${Math.round(rank[0]*1000)};`;
 const img=document.createElement('img');img.src=r.image;img.alt=r.description;img.addEventListener('load',layoutOpenCollage);img.style.clipPath='polygon('+CUTOUTS[r.id].split(' ').map(p=>p.split(',').join('% ')+'%').join(',')+')';
 const label=document.createElement('span');label.className='collage-tag';label.innerHTML=`<span class="tag-values"><b>${r.id}</b><b>${rank[0].toFixed(3)}</b></span><span class="tag-choice">${chosen.has(r.id)?'✓ SELECTED':'NOT SELECTED'}</span>`;const visual=document.createElement('span');visual.className='cutout-visual';visual.style.clipPath=img.style.clipPath;img.style.clipPath='none';visual.append(img);if(!chosen.has(r.id)){const tint=document.createElement('span');tint.className='selection-tint';tint.setAttribute('aria-hidden','true');visual.append(tint);}figure.append(visual,label);board.append(figure);
 });
 requestAnimationFrame(layoutOpenCollage);
}

// Size the artwork from the rotated subjects, rather than clipping it to a viewport box.
function layoutOpenCollage(){
 const stage=document.querySelector('.collage-stage');
 if(!stage||!stage.clientWidth)return;
 const width=stage.clientWidth;
 const pieces=[...stage.querySelectorAll('.collage-piece')];
 const wide=width>760;
 const groups=[0,1,2].map(category=>pieces.filter(p=>(Number(p.dataset.category)===3?1:Number(p.dataset.category))===category));
 const columns=groups.map(g=>Math.max(1,Math.ceil(g.length/2)));
 const total=columns.reduce((a,b)=>a+b,0);
 const lane=width/total;
 stage.querySelector('.collage-axis').style.gridTemplateColumns=wide?columns.map(n=>n+'fr').join(' '):'repeat(3,1fr)';
 stage.querySelector('.collage-letterforms').style.gridTemplateColumns=wide?columns.map(n=>n+'fr').join(' '):'repeat(3,1fr)';
 let bottom=200;
 pieces.forEach(piece=>{
  const img=piece.querySelector('img');if(!img.naturalWidth)return;
  const ratio=img.naturalHeight/img.naturalWidth;
  const category=Number(piece.dataset.category)===3?1:Number(piece.dataset.category);
  const group=groups[category],index=group.indexOf(piece),column=Math.floor(index/2),row=index%2;
  const offset=columns.slice(0,category).reduce((a,b)=>a+b,0);
  // Preserve the large score-driven scale; categories guide placement, not clipping.
  const target=width*Number(piece.dataset.size)/100*(wide?1:1.15);
  const angle=parseFloat(piece.style.getPropertyValue('--angle'))*Math.PI/180;
  const h=target*ratio;
  const rw=Math.abs(Math.cos(angle))*target+Math.abs(Math.sin(angle))*h;
  const rh=Math.abs(Math.sin(angle))*target+Math.abs(Math.cos(angle))*h;
  const anchor=wide?(offset+column+.5+(row?.08:-.04))*lane+(category===1?width*.055:0):width*Number(piece.dataset.x)/100+(category===1?width*.035:0);
  const x=Math.max(rw/2+8,Math.min(width-rw/2-8,anchor));
  const record=RECORDS.find(r=>r.id===piece.dataset.image);
  piece.style.zIndex=String(Math.round(Math.max(...record.scores)*1000)+(Number(piece.dataset.category)===0?350:0));
  const cy=wide?70+row*175+rh/2:65+Number(piece.dataset.slot)*105+rh/2;
  piece.style.width=target+'px';piece.style.left=x+'px';piece.style.top=(cy-h/2)+'px';
  bottom=Math.max(bottom,cy+rh/2+25);
 });
 stage.style.height=Math.ceil(bottom)+'px';
}
let lastCollageWidth=0;
const collageResize=new ResizeObserver(entries=>{const width=entries[0].contentRect.width;if(width!==lastCollageWidth){lastCollageWidth=width;requestAnimationFrame(layoutOpenCollage);}});
collageResize.observe(document.querySelector('.collage-stage'));
