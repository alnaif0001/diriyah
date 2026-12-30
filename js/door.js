(function(){
var P=document.getElementById('pd'),F=document.getElementById('pf');if(!P||!F)return;
var C={'أحمر وأصفر':['#4a2a16','#c02f1d','#f2bd2f','#fbf6ea','#1f6a54'],'أخضر':['#3a2313','#1f6a54','#f2bd2f','#fbf6ea','#c02f1d'],'أزرق':['#40250f','#1d4f7c','#f0a52b','#fbf6ea','#b4271b'],'جص':['#6b4526','#fbf6ea','#c02f1d','#f2bd2f','#25160c']};
var M=['دوائر','مثلثات','متعرج','نجوم'],N=document.getElementById('pf-n'),c=0,m=0,G=F.querySelectorAll('.o');
function chips(g,L,f){L.forEach(function(t,i){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=t;b.onclick=function(){f(i);draw()};g.appendChild(b)})}
chips(G[0],Object.keys(C),function(i){c=i});chips(G[1],M,function(i){m=i});
function ring(x,y,r,k){var o='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+k[1]+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r*.8+'" fill="'+k[0]+'"/>';for(var i=0;i<8;i++)o+='<path transform="translate('+x+' '+y+') rotate('+i*45+')" d="M0 0Q'+r*.26+' '+-r*.4+' 0 '+-r*.76+'Q'+-r*.26+' '+-r*.4+' 0 0" fill="'+(i%2?k[2]:k[3])+'"/>';return o+'<circle cx="'+x+'" cy="'+y+'" r="'+r*.16+'" fill="'+k[4]+'"/>'}
function star(x,y,r,k){var q=function(a,s,f){return '<rect x="'+(x-s)+'" y="'+(y-s)+'" width="'+2*s+'" height="'+2*s+'" fill="'+f+'" transform="rotate('+a+' '+x+' '+y+')"/>'};return q(0,r*.7,k[1])+q(45,r*.7,k[2])+q(0,r*.4,k[0])+q(45,r*.4,k[3])+'<circle cx="'+x+'" cy="'+y+'" r="'+r*.16+'" fill="'+k[4]+'"/>'}
function tri(x,y,w,h,k){var o='',n=5,s=w/n,r=3,t=h/r;for(var j=0;j<r;j++)for(var i=0;i<n;i++){var a=x+i*s,b=y+j*t;o+='<path d="M'+a+' '+(b+t)+'L'+(a+s/2)+' '+b+'L'+(a+s)+' '+(b+t)+'Z" fill="'+k[1+(i+j)%3]+'"/><circle cx="'+(a+s/2)+'" cy="'+(b+t*.7)+'" r="3" fill="'+k[0]+'"/>'}return o}
function zig(x,y,w,h,k){var o='';for(var j=0;j<4;j++){var d='',s=w/8;for(var i=0;i<=8;i++)d+=(i?'L':'M')+(x+i*s)+' '+(y+h*(.16+j*.24)+(i%2?-h*.1:h*.1));o+='<path d="'+d+'" fill="none" stroke="'+k[1+j%4]+'" stroke-width="'+h*.07+'"/>'}return o}
function draw(){var k=C[Object.keys(C)[c]],o='<rect width="360" height="520" fill="#fbf6ea"/><rect x="24" y="24" width="312" height="52" fill="'+k[0]+'"/>';
for(var i=0;i<12;i++)o+='<path d="M'+(24+i*26)+' 90L'+(37+i*26)+' 78L'+(50+i*26)+' 90Z" fill="'+k[1+i%2]+'"/>';
o+='<rect x="24" y="96" width="312" height="424" fill="'+k[0]+'"/>';for(i=1;i<4;i++)o+='<path d="M'+(24+78*i)+' 96V520" stroke="#000" stroke-opacity=".28" stroke-width="3"/>';
[106,246,386].forEach(function(y,j){var q=(m+j)%4,h=120;o+='<rect x="36" y="'+y+'" width="288" height="'+h+'" fill="none" stroke="'+k[2]+'" stroke-width="4"/>';
o+=q===0?ring(84,y+60,42,k)+ring(180,y+60,48,k)+ring(276,y+60,42,k):q===1?tri(44,y+8,272,h-16,k):q===2?zig(44,y+8,272,h-16,k):star(84,y+60,44,k)+star(180,y+60,50,k)+star(276,y+60,44,k)});
for(i=0;i<9;i++)o+='<circle cx="'+(40+i*35)+'" cy="236" r="5" fill="#1a0f08"/><circle cx="'+(40+i*35)+'" cy="376" r="5" fill="#1a0f08"/>';
P.innerHTML='<svg viewBox="0 0 360 520">'+o+'<text x="180" y="62" text-anchor="middle" direction="rtl" font-size="32" fill="'+(c===3?k[1]:k[2])+'"></text></svg>';P.querySelector('text').textContent=N.value.trim()||'بابك';
[[G[0],c],[G[1],m]].forEach(function(z){[].forEach.call(z[0].children,function(b,i){b.setAttribute('aria-pressed',i===z[1])})})}
N.oninput=draw;F.onsubmit=function(e){e.preventDefault();var a=c,b=m;while(a===c&&b===m){c=Math.random()*4|0;m=Math.random()*4|0}draw()};draw();
})();
