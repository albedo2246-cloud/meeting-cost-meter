const $=i=>document.getElementById(i);let iv=null,s=0;
$('b').onclick=()=>{if(iv){clearInterval(iv);iv=null;$('b').textContent='Start meeting';return}
$('b').textContent='Stop';iv=setInterval(()=>{s++;const c=s/3600*$('n').value*$('h').value;$('c').textContent='₹'+c.toFixed(2);$('tm').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)};
