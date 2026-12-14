const c=document.getElementById('board'),x=c.getContext('2d'),$=id=>document.getElementById(id);let drawing=false,start=null,snapshot=null,undo=[],redo=[];
function fill(){x.fillStyle=$('bg').value;x.fillRect(0,0,c.width,c.height)}
function pos(e){let r=c.getBoundingClientRect();return{x:(e.clientX-r.left)*c.width/r.width,y:(e.clientY-r.top)*c.height/r.height}}
function push(){undo.push(c.toDataURL());if(undo.length>30)undo.shift();redo=[]}
function restore(url){let img=new Image();img.onload=()=>{x.clearRect(0,0,c.width,c.height);x.drawImage(img,0,0)};img.src=url}
c.addEventListener('pointerdown',e=>{push();drawing=true;start=pos(e);snapshot=c.toDataURL();c.setPointerCapture(e.pointerId);move(e)});
function move(e){if(!drawing)return;let p=pos(e),tool=$('tool').value;x.lineCap='round';x.lineJoin='round';x.lineWidth=+$('size').value;x.strokeStyle=tool==='eraser'?$('bg').value:$('colour').value;
if(tool==='brush'||tool==='eraser'){x.beginPath();x.moveTo(start.x,start.y);x.lineTo(p.x,p.y);x.stroke();start=p}
else{let img=new Image();img.onload=()=>{x.clearRect(0,0,c.width,c.height);x.drawImage(img,0,0);x.beginPath();if(tool==='line'){x.moveTo(start.x,start.y);x.lineTo(p.x,p.y)}else if(tool==='rect'){x.rect(start.x,start.y,p.x-start.x,p.y-start.y)}else{x.arc(start.x,start.y,Math.hypot(p.x-start.x,p.y-start.y),0,7)}x.stroke()};img.src=snapshot}}
c.addEventListener('pointermove',move);c.addEventListener('pointerup',()=>drawing=false);c.addEventListener('pointercancel',()=>drawing=false);
$('undo').onclick=()=>{if(!undo.length)return;redo.push(c.toDataURL());restore(undo.pop())};
$('redo').onclick=()=>{if(!redo.length)return;undo.push(c.toDataURL());restore(redo.pop())};
$('clear').onclick=()=>{push();fill()};$('bg').onchange=()=>{push();fill()};
$('download').onclick=()=>{let a=document.createElement('a');a.download='era-drawing.png';a.href=c.toDataURL('image/png');a.click()};fill();
