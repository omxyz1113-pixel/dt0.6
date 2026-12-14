const $=id=>document.getElementById(id);
const show=(id,on)=>{$(id).hidden=!on};
function hud(){$('hp').style.width=Math.max(0,PL.hp/PL.maxhp*100)+'%';$('st').style.width=PL.st+'%';$('ult').style.width=PL.ult+'%';$('ult').parentNode.classList.toggle('rdy',PL.ult>=100);$('bh').style.width=Math.max(0,DR.hp/DMAX*100)+'%'}
function flash(m){const e=$('msg');e.textContent=m;e.style.opacity=1;clearTimeout(flash.t);flash.t=setTimeout(()=>e.style.opacity=0,900)}
