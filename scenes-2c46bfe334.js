const seasonalScenes = {"小寒": [["🧣", 50, 58, 83, "wrap", 0], ["🌬️", 20, 36, 44, "gust", 0]], "大寒": [["🪟", 50, 52, 106, "", 0], ["❄", 41, 42, 36, "frost", 0.0], ["❄", 58, 46, 36, "frost", 0.38], ["❄", 45, 58, 36, "frost", 0.76], ["❄", 60, 61, 36, "frost", 1.1400000000000001]], "立春": [["🟫", 50, 72, 44, "", 0], ["🌱", 50, 54, 84, "sprout", 0]], "雨水": [["☁️", 50, 25, 69, "", 0], ["💧", 35, 32, 27, "drip", 0.0], ["💧", 45, 32, 27, "drip", 0.28], ["💧", 55, 32, 27, "drip", 0.56], ["💧", 65, 32, 27, "drip", 0.8400000000000001], ["◯", 50, 77, 48, "ripple", 0.7]], "惊蛰": [["⚡", 34, 27, 50, "flash", 0], ["🍂", 52, 68, 62, "rustle", 0], ["🐞", 44, 60, 32, "crawl", 0.5]], "春分": [["🌿", 50, 62, 68, "", 0], ["🌸", 50, 44, 83, "unfold", 0]], "清明": [["🪁", 47, 47, 84, "kite", 0], ["☁️", 72, 32, 40, "glide", 0]], "谷雨": [["🌧️", 38, 27, 50, "glide", 0], ["🌾", 32, 62, 55, "sprout", 0.0], ["🌾", 49, 62, 55, "sprout", 0.46], ["🌾", 66, 62, 55, "sprout", 0.92]], "立夏": [["🌿", 52, 52, 94, "", 0], ["🍒", 49, 58, 55, "ripen", 0]], "小满": [["🌾", 50, 55, 105, "bow", 0], ["✧", 65, 38, 32, "glint", 1]], "芒种": [["🌾", 40, 51, 78, "harvest", 0], ["•", 43, 53, 30, "seed", 0.0], ["•", 49, 53, 30, "seed", 0.25], ["•", 55, 53, 30, "seed", 0.5], ["•", 61, 53, 30, "seed", 0.75]], "夏至": [["☀️", 50, 43, 77, "arc", 0], ["🌻", 50, 72, 50, "follow", 0]], "小暑": [["🍉", 52, 57, 84, "", 0], ["🪭", 29, 43, 60, "fan", 0]], "大暑": [["🍧", 50, 52, 88, "melt", 0], ["💧", 54, 59, 23, "drip", 1]], "立秋": [["🌳", 44, 57, 100, "", 0], ["🍂", 52, 38, 35, "firstleaf", 0.5]], "处暑": [["☀️", 48, 44, 70, "cool", 0], ["☁️", 48, 48, 85, "cover", 0]], "白露": [["🍃", 50, 58, 85, "", 0], ["💧", 55, 46, 30, "dew", 0]], "秋分": [["☀️", 32, 50, 59, "balanceup", 0], ["🌙", 68, 50, 59, "balancedown", 0]], "寒露": [["🌾", 46, 55, 91, "", 0], ["💧", 57, 39, 26, "slide", 0]], "霜降": [["🍁", 50, 54, 95, "frostleaf", 0], ["❄", 52, 52, 38, "frost", 1]], "立冬": [["🦔", 45, 65, 57, "nest", 0], ["🍂", 57, 62, 68, "blanket", 0.5]], "小雪": [["🧤", 50, 68, 64, "", 0], ["❄", 48, 33, 37, "land", 0]], "大雪": [["🏠", 50, 58, 87, "", 0], ["❄", 22, 28, 22, "drip", 0.0], ["❄", 33, 28, 22, "drip", 0.19], ["❄", 44, 28, 22, "drip", 0.38], ["❄", 55, 28, 22, "drip", 0.5700000000000001], ["❄", 66, 28, 22, "drip", 0.76], ["❄", 77, 28, 22, "drip", 0.95], ["bank", 50, 76, 100, "pile", 0]], "冬至": [["🥣", 50, 66, 90, "", 0], ["♨", 37, 43, 31, "steam", 0.0], ["♨", 49, 43, 31, "steam", 0.46], ["♨", 61, 43, 31, "steam", 0.92]], "圣诞节": [["🎄", 50, 55, 128, "", 0], ["●", 48, 42, 16, "light", 0.25], ["●", 54, 49, 16, "light", 0.55], ["●", 44, 54, 16, "light", 0.85], ["●", 58, 61, 16, "light", 1.15], ["●", 41, 65, 16, "light", 1.45], ["●", 52, 68, 16, "light", 1.75], ["⭐", 50, 31, 27, "light", 2.3]]};
// Each shot uses a 960 × 600 design space, centred in the viewport.
// Character and object animation share a single stage so hands can meet props.
function drawCalendarStory(ctx,name,t) {
 const clamp=x=>Math.min(1,Math.max(0,x));
 const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
 const action=ease((t-.6)/3.6), finish=ease((t-4)/2.4);
 const ink='#493c48', cream='#fff0d4', coral='#c87973', sage='#81a889', honey='#efc46e';
 function path(d,fill,stroke=ink,width=2){
   const shape=new Path2D(d);if(fill){ctx.fillStyle=fill;ctx.fill(shape)}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.stroke(shape)}
 }
 function ellipse(x,y,rx,ry,fill,rot=0){ctx.beginPath();ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()}
 function line(x,y,X,Y,color,width){path('M'+x+' '+y+'L'+X+' '+Y,null,color,width)}
 function local(x,y,scale,rotate,fn){ctx.save();ctx.translate(x,y);ctx.rotate(rotate);ctx.scale(scale,scale);fn();ctx.restore()}
 function leaf(x,y,size,color,rotation){local(x,y,size,rotation,()=>{path('M0 0Q-28-25-4-51Q17-23 0 0Z',color,'#597157',1.4);path('M0 -2Q-5-24-4-43',null,'#71845e',1.2)})}
 function blossom(x,y,size,color){for(let i=0;i<5;i++){const a=i*1.257;ellipse(x+Math.sin(a)*size*.55,y+Math.cos(a)*size*.55,size*.45,size*.62,color,-a)}ellipse(x,y,size*.26,size*.26,honey)}
 function lamp(x,y,size,lit=true){local(x,y,size,0,()=>{if(lit){ctx.shadowColor='#ffcb78';ctx.shadowBlur=18}
 ellipse(0,0,26,32,lit?'#f0ab66':'#c47867');ctx.shadowBlur=0;path('M-9-29Q-22 0-9 29M9-29Q22 0 9 29',null,'#ffdfa0',2);line(-15,-30,15,-30,'#865747',5);line(-14,30,14,30,'#865747',5);line(0,32,0,46,honey,3)})}
 function cloud(x,y,k){local(x,y,k,0,()=>{path('M-60 10Q-69-9-44-15Q-36-49-8-36Q13-58 34-26Q64-26 63 1Q67 16 46 18H-43Z','#e6eddf','#829b9a',2)})}
 function snowflake(x,y,r){for(let i=0;i<6;i++){let a=i*Math.PI/3;line(x,y,x+r*Math.cos(a),y+r*Math.sin(a),'#eaf8ff',2)}}
 function bowl(x,y,k){local(x,y,k,0,()=>{path('M-66 0Q-58 55 0 55Q54 54 66 0Z','#a2c5c9');ellipse(0,0,66,15,'#efe2b8');path('M-48 25Q0 48 50 24',null,'#668c9a',2)})}
 function steam(x,y){for(let i=0;i<4;i++){const u=(t*.38+i*.25)%1;ctx.globalAlpha=(1-u)*.7;path('M'+(x+i*8)+' '+(y-u*48)+'q-9-10 0-18t1-16',null,'#fff6df',2)}ctx.globalAlpha=1}
 function spark(x,y,r,color){local(x,y,r/10,0,()=>path('M0-12Q2-2 11 0Q2 2 0 12Q-2 2-11 0Q-2-2 0-12Z',color,null))}
 function glow(x,y,r,color){const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)}
 function person(x,y,girl,handX,handY,back=false){
   const sign=girl?-1:1,coat=girl?'#c98179':'#748d9d',scarf=girl?'#e6be78':'#b85f60';
   local(x,y,1,0,()=>{
     ellipse(1,2,36,7,'#39384640');line(-13,-43,-16,-4,'#414353',11);line(13,-43,17,-4,'#414353',11);
     line(-18,-3,-9,-3,'#423c42',8);line(14,-3,25,-3,'#423c42',8);
     if(girl)ellipse(0,-113,25,32,'#52404a');
     path('M-17-108Q0-119 18-108Q26-104 26-77L32-37Q5-29-32-38L-25-88Q-24-101-17-108Z',coat,ink,2.5);
     const dx=handX-x,dy=handY-y;
     path('M'+sign*18+' -99 Q'+sign*28+' '+(dy+9)+' '+dx+' '+dy,null,ink,13);
     path('M'+sign*18+' -99 Q'+sign*28+' '+(dy+9)+' '+dx+' '+dy,null,coat,10);
     ellipse(dx,dy,6,5,'#f3d2b8');path('M'+(-sign*19)+' -99q'+(-sign*14)+' 22 '+(-sign*6)+' 41',null,coat,12);
     ellipse(0,-131,21,25,'#efcbb2');
     if(back)path('M-22-131Q-23-160 0-158Q25-158 23-130L18-112Q2-104-17-115Z',girl?'#57404a':'#47404a');
     else {path('M-22-127Q-28-157-2-157Q23-159 23-132Q8-132 2-144Q-4-131-22-127Z','#4d4047');ellipse(sign*9,-129,2,2,ink);ellipse(sign*13,-122,5,2.5,'#ddac9e')}
     if(girl){ellipse(-15,-144,11,13,'#51404c');line(-20,-143,-13,-139,'#e2b887',3)}
     const coldDay=/寒|冬|雪|圣诞|平安夜|元旦|除夕|春节|元宵|跨年夜/.test(name);
     if(coldDay){
       const wind=2*Math.sin(t*2+x);
       path('M-15-111Q0-104 16-111L17-104Q1-98-15-104Z',scarf,ink,1.2);
       path('M-7-104Q-9-93 '+(-15+wind)+' -86l7 4q12-11 13-22Z',scarf,ink,1.2);
     }else path('M-10-110l9 7 10-7',null,'#ecd6ba',2);
   })
 }
 function couple(gap=58,held=0,back=false){
   const reach=gap*(1-held)*.58;
   person(480-gap,490,false,480-reach,399+held*7,back);
   person(480+gap,490,true,480+reach,399+held*7,back)
 }
 function bench(){path('M302 449h356v13H302Z','#ac8e72');line(326,461,320,510,'#665d55',9);line(633,461,640,510,'#665d55',9)}
 function pine(x,y,k){local(x,y,k,0,()=>{path('M-10-15h20v38h-20Z','#94705b');for(let i=0;i<4;i++){let bottom=-i*39,half=87-i*17;path('M0 '+(bottom-107)+'Q'+(-half*.55)+' '+(bottom-42)+' '+(-half)+' '+bottom+'Q0 '+(bottom+19)+' '+half+' '+bottom+'Q'+(half*.46)+' '+(bottom-52)+' 0 '+(bottom-107)+'Z',['#385e57','#447165','#53816e','#67937b'][i],'#36584e',2)}})}
 function christmasTree(){
   pine(490,462,.85);
   const hang=ease((t-.4)/2.4), lift=ease((t-2.5)/2);
   const baubleX=403+48*hang, baubleY=404-26*hang;
   person(398,495,false,baubleX,baubleY);
   line(baubleX,baubleY,baubleX,baubleY+9,cream,1.4);
   ellipse(baubleX,baubleY+15,8,9,coral);
   // A stool brings the second character within reach of the treetop.
   path('M534 416h55v9h-55ZM540 425h6v62h-6Zm36 0h6v62h-6Z','#a88665');
   const starX=548-58*lift,starY=306-32*lift;
   person(552,414,true,starX,starY+9);
   spark(starX,starY,13,honey);
   for(let i=0;i<30;i++){
     const light=ease((t-4.6-i*.058)/.32);
     if(!light)continue;
     const y=295+i*5.35,x=490+Math.sin(i*.78)*(8+i*1.75);
     glow(x,y,light*14,'#ffdf896b');ellipse(x,y,light*3.8,light*3.8,[honey,coral,'#a2d8c0'][i%3]);
   }
   if(t>4.4)glow(490,274,30*ease((t-4.4)/.65)+1,'#fff0a599');
 }
 function newYearMorning(){
   const open=ease((t-.4)/3.1),sunrise=ease((t-2)/4);
   const dawn=ctx.createLinearGradient(0,130,0,400);dawn.addColorStop(0,'#a8c9d8');dawn.addColorStop(1,'#ffdcac');
   ctx.fillStyle=dawn;ctx.fillRect(288,135,384,258);
   glow(495,348-87*sunrise,70,'#ffdf9088');ellipse(495,348-87*sunrise,23,23,'#fff0b1');
   path('M288 355q70-63 137-24t128-8q54-29 119 6v65H288Z','#90a79a',null);
   const edge=480-159*open;
   for(const sign of [1,-1]){
     ctx.save();if(sign<0){ctx.translate(960,0);ctx.scale(-1,1)}
     path('M285 132H'+(edge+2)+'Q'+(edge-6)+' 249 '+edge+' 387Q'+((edge+285)/2)+' 404 285 389Z','#c99591');
     for(let i=1;i<=4;i++){let x=285+(edge-285)*i/5;path('M'+x+' 136q-5 114 0 246',null,'#b58383',2)}ctx.restore();
   }
   line(278,131,682,131,'#705a53',8);line(280,398,680,398,'#9b795f',10);
   for(const sign of [-1,1]){
     const x=480+sign*(54+67*open),hand=480+sign*(9+145*open);
     person(x,480,sign===1,hand,351+9*Math.sin(open*Math.PI),true);
   }
   if(sunrise>.15)for(let i=0;i<3;i++){const x=432+i*33+sunrise*40,y=239+i%2*16;path('M'+x+' '+y+'q4-4 8 1q4-6 9-3',null,'#627d80',1.7)}
 }
 function midnightCountdown(){
   const approach=ease(t/2),raised=ease((t-2.65)/.85);
   const gap=77-34*approach;
   person(480-gap,489,false,480-(1-approach)*43,405-raised*26,true);
   person(480+gap,489,true,480+(1-approach)*43,405-raised*26,true);
   if(t<3.25){const beat=Math.max(0,t-.25),num=Math.max(1,3-Math.floor(beat));
     ctx.save();ctx.globalAlpha=1-.55*(beat%1);ctx.font='bold 54px CalendarHand, sans-serif';ctx.textAlign='center';ctx.fillStyle='#ffe6b3';ctx.fillText(String(num),480,227);ctx.restore();}
 }
 function spindle(x,y,k){local(x,y,k,0,()=>{path('M-48 8Q-18 0 67-45',null,'#ae945a',3);for(let i=0;i<9;i++){let u=i/9;ellipse(-36+i*11,-2-i*4,8,14,honey,-.8);ellipse(-26+i*11,-i*4+5,6,14,'#d4a353',1.1)}})}
 function garden(mode){
   const ground=440;ellipse(480,ground+8,92,13,'#655d49');
   for(let j=0;j<(mode==='field'?7:1);j++){
     const x=480+(mode==='field'?(j-3)*38:0),h=(mode==='field'?96:162)*ease((t-j*.19)/3.8);
     path('M'+x+' '+ground+'q-10 '+(-h*.47)+' 0 '+(-h),null,'#4b7150',6);
     if(h>4){leaf(x-3,ground-h*.3,h/115,'#8fb776',-.85);leaf(x-3,ground-h*.62,h/138,'#a4bc7c',.95)}
     if(mode==='flower')blossom(x,ground-h,2+37*finish,'#eaa7af');
     if(mode==='field')spindle(x,ground-h,finish*.36+.02)
   }
 }
 function umbrella(x,y,size){
   local(x,y,size,-.08,()=>{path('M0-79v98q0 16-13 10',null,'#685c56',4);path('M-76-18Q-49-82 0-79Q49-80 76-18Q58-29 41-15Q20-29 0-12Q-20-27-39-15Q-58-28-76-18Z','#dca394');path('M0-79Q-25-57-39-15M0-79Q24-57 41-15',null,'#bd8377',2)})
 }
 function branches(){path('M260 462Q347 442 413 375T633 267',null,'#775b49',11);path('M375 411q-4-54 32-85M479 325q51 6 90-15',null,'#806451',6)}
 function bird(x,y,k){local(x,y,k,0,()=>{ellipse(0,0,24,14,'#ad8867');ellipse(16,-11,12,12,'#b39b7d');ellipse(-3,0,14,7,'#746a60',-.3);ellipse(21,-13,2,2,ink);path('m27-11 12 3-12 3Z',honey);line(-8,13,-9,20,ink,2);line(3,13,4,20,ink,2)})}
 function fruit(x,y,k){local(x,y,k,0,()=>{path('M0 0q-2-20 9-29',null,'#665a45',3);leaf(5,-15,.38,greenTone,.9);ellipse(0,11,20,20,'#c96d64');ellipse(-7,4,4,6,'#e99c85')})}
 const greenTone='#88aa77';
 function cup(x,y,k){local(x,y,k,0,()=>{path('M-21-18h40l-4 36h-31Z','#dfbaa0');path('M19-13q24-3 15 15q-6 8-16 5',null,'#ba9582',4);steam(-7,-22)})}
 function cloth(x,y,k,rot){local(x,y,k,rot,()=>{path('M-32-14q34 9 61-3l4 16q-15 6-27 5l17 24-17 9-19-32q-11 1-18-3Z',coral);for(let i=0;i<4;i++)line(8+i*4,35,10+i*4,39,cream,2)})}
 function paper(x,y,k){local(x,y,k,0,()=>{path('M-30-20h60v40h-60Z',cream);path('m-30-19 30 23 30-23',null,'#b29b89',2)})}
 function table(){path('M295 448q180-8 370 0v12H295Z','#b89678');line(322,460,318,525,'#806954',9);line(634,460,640,525,'#806954',9)}
 function kitchen(kind){
   table();
   if(kind==='端午节'){
     const f=1-finish;local(480,408,1,0,()=>{path('M-52 31-8-43q7-12 15 0l44 74Z','#f1dfb4');
     for(let i=0;i<13;i++)ellipse(Math.sin(i*8)*i*2,2+i*2,2,3,'#cfb88c');
     leaf(-47,30,1.6,greenTone,action*1.8+.4);leaf(50,31,1.65,'#638d6c',-2.1+f*1.7)})
   }else if(kind==='中秋节'){
     ellipse(480,435,108,16,'#c8d4cd');ellipse(480,434,87,10,'#f4dfbe');
     for(let i of [-1,1])local(480+i*(4+32*action),409,1,0,()=>{ctx.save();ctx.beginPath();ctx.rect(i<0?-60:0,-40,60,80);ctx.clip();ellipse(0,3,48,28,'#be854d');ellipse(0,-3,48,26,'#e8b971');for(let n=0;n<8;n++)ellipse(Math.cos(n*.785)*22,-3+Math.sin(n*.785)*11,9,5,'#d29856',n*.785);ctx.restore();ellipse(0,1,5,18,'#915638');ellipse(0,1,3,10,'#f2ad4d')});
     glow(620,139,70,'#ffde9d70');ellipse(620,139,29,29,'#ffe2ab')
   }else{bowl(480,402,1.2);for(let i=0;i<5;i++){let u=ease((t-i*.37)/2);ellipse(432+i*23,346+49*u,12,9,cream)}steam(469,380)}
 }
 switch(name){
 case '生日':{
   const light=ease((t-.4)/1.6), blow=ease((t-5.2)/.9);
   const candleX=480,candleY=344;
   person(390,493,false,416+44*light,403-53*light+46*finish);
   person(570-19*blow,493,true,542-13*blow,401,true);
   table();
   ellipse(480,442,76,10,'#dfcbb7');
   path('M422 392q0-12 58-12t58 12v42q-57 15-116 0Z','#e5a293');
   path('M422 392q0-13 58-13t58 13q-5 11-15 4-8 17-19 4-9 11-20 0-12 10-21-2-11 10-19-1-12 8-22-5Z',cream);
   for(let i=0;i<6;i++)ellipse(435+i*18,424,3,3,i%2?honey:cream);
   path('M476 385v-40h8v40Z','#9fc8bb');line(480,346,480,341,ink,1.5);
   if(t<2.1){line(417+44*light,401-53*light,429+50*light,391-50*light,'#a48160',2);ellipse(429+50*light,390-50*light,2.5,4,honey)}
   if(t>1.75&&blow<1){const f=ease((t-1.75)/.4)*(1-blow);glow(480,333,30*f+1,'#ffd78388');
     local(candleX,candleY-4,Math.max(.01,f),.06*Math.sin(t*7)-blow*.8,()=>{path('M0 0Q-10-4 1-22Q12-5 0 0Z','#ffba64',null);ellipse(0,-5,2,4,cream)})}
   if(blow>.3){ctx.globalAlpha=.55*(1-ease((t-6)/2));path('M480 340q-13-8-4-17t-2-16',null,'#f3e4d5',2);ctx.globalAlpha=1}
   if(t>6){for(let i=0;i<35;i++){const x=305+(i*79)%350+7*Math.sin(t+i),y=175+(i*43+(t-6)*55)%145;
     local(x,y,1,t+i,()=>{line(-2,0,2,0,[coral,honey,cream,greenTone][i%4],3)})}
     ctx.save();ctx.textAlign='center';ctx.font='bold 33px CalendarHand, serif';ctx.fillStyle='#fff2cb';ctx.shadowColor='#634b59';ctx.shadowBlur=6;ctx.fillText('生日快乐！',480,241);ctx.restore()}
   break}
 case '惊蛰':break;
 case '跨年夜':midnightCountdown();break;
 case '元旦':newYearMorning();break;
 case '圣诞节':christmasTree();break;
 case '国庆节':{
   const rise=ease((t-.3)/3.4);line(476,464,476,226,'#acaaa0',5);ellipse(476,226,5,5,honey);
   const y=376-143*rise,wave=Math.sin(t*3)*4;
   path('M479 '+y+'q26 -9 51 '+wave+'t44 -1v49q-22 6-44 0t-51 -1Z','#c9534d','#ad4d45',1.3);
   spark(494,y+13,6,honey);for(let i=0;i<4;i++)spark(503+Math.sin(i)*5,y+6+i*5,2,honey);
   path('M476 232L440 399',null,'#d5c5ae',1.8);person(410,491,false,441,391+8*Math.sin(t*4)*(1-rise));person(550,491,true,536,399,true);
   break}
 
 case '立春':garden('sprout');break; case '春分':{
   // The blossom is already on a branch; the petals open, then a butterfly lands.
   branches();leaf(478,329,.6,greenTone,1.1);
   const open=ease((t-.4)/2.7);
   local(473,325,1,0,()=>{for(let i=0;i<6;i++){const a=i*Math.PI/3;
     ellipse(Math.sin(a)*open*18,Math.cos(a)*open*18,5+7*open,15,'#e6a4a9',-a)}
     ellipse(0,0,2+open*6,2+open*6,honey)});
   const arrive=ease((t-1.9)/3.8);
   local(606-120*arrive,248+62*arrive+9*Math.sin(t*3)*(1-arrive),.85,-.25,()=>{
     const width=3+9*Math.abs(Math.cos(t*(arrive<1?6:2)));
     ellipse(-width,-3,width,12,'#dcb686',-.4);ellipse(width,-3,width,12,'#dcb686',.4);
     line(0,-7,0,8,'#715c51',2)});

   break}
 case '谷雨':garden('field');break;
 case '雨水':{const u=.62+.55*action,x=452+action*28;person(414,490,false,x,332+22*u);person(555-32*action,490,true,536-29*action,408);umbrella(x,332,u);break;}
 case '清明':{const x=470+112*action,y=370-174*action+9*Math.sin(t*2);person(412,490,false,449,411);person(549,490,true,537,405);path('M449 411Q503 393 '+x+' '+y,null,cream,1.8);local(x,y,.8,.2*Math.sin(t),()=>{path('M0-37 32-4 0 35-32-4Z',coral);path('M0-37v72m-32-39h64',null,cream,2);path('M0 34q14 13 1 24t4 22',null,coral,3)});break}
 case '小寒':{
   const tie=ease((t-1)/3.8);
   ellipse(480,464,44,33,'#e9f1f0');ellipse(480,423,34,31,'#edf4f1');ellipse(480,380,25,24,'#f5f7f0');
   for(const x of [471,489])ellipse(x,376,2.4,2.4,ink);
   path('m480 382 17 3-17 3Z','#d9935a');
   const left=437+22*tie,right=523-22*tie,y=424-19*tie;
   person(405,495,false,left,y);person(555,495,true,right,y);
   path('M'+left+' '+y+'Q480 '+(y+14)+' '+right+' '+y,null,coral,9);
   path('M'+right+' '+y+'q6 15 14 21l-8 4q-9-10-11-22Z',coral);
   if(finish>.1){ellipse(480,420,3,3,ink);ellipse(480,434,3,3,ink)}
   break}
 
 case '大寒':{path('M390 245h180v167H390Z','#a9c3cd');path('M480 245v167m-90-85h180',null,'#927967',8);for(let i=0;i<44;i++){let u=ease((t-i*.055)/2);snowflake(400+(i*47)%158,255+(i*73)%143,u*(4+i%7))}bird(584-45*action,421,.72);break}
 case '冬至':case '中秋节':case '端午节':kitchen(name);break;
 case '立夏':branches();for(let i=0;i<4;i++)fruit(461+36*i,346-i*15+finish*(i===1?80:0),.4+.35*action);bowl(496,430,.65);break;
 case '小满':for(let i=0;i<9;i++)local(360+i*28,455,.85,action*.28+Math.sin(t+i)*.035,()=>{path('M0 0q15-60 5-120',null,greenTone,4);spindle(5,-121,.45+.35*action)});break;
 case '芒种':{
   // Carry seedlings from the bundle and transplant them into a shallow paddy.
   ellipse(481,441,126,20,'#9bbabd');ellipse(481,445,119,13,'#b1cac4');
   path('M346 422h42l-4 24h-33Z','#b59468');
   for(let i=0;i<5;i++){
     const u=ease((t-i*.94)/1.05),x=365+(420+i*29-365)*u,y=427+15*u-37*Math.sin(u*Math.PI);
     line(x,y,x-4,y-21,greenTone,2.6);line(x,y,x+6,y-24,'#799663',2.5);
     if(u>.82&&u<1)ellipse(x,443,9,1.4,'#e6eee4')
   }

   break}
 
 case '夏至':{const x=350+260*action,y=245-67*Math.sin(action*Math.PI);glow(x,y,62,'#ffe6a599');ellipse(x,y,23,23,honey);local(480,447,1,(action-.5)*.48,()=>{line(0,0,0,-117,greenTone,6);blossom(0,-125,31,honey);ellipse(0,-125,13,13,'#885e40')});break}
 case '小暑':person(417,485,false,463,394);person(550,485,true,533,411);local(463,387,.8,Math.sin(t*6)*.33,()=>{line(0,10,0,-20,'#967d65',4);ellipse(0,-39,26,23,'#e8c6a2');path('M-19-48Q0-38 17-50',null,'#c09581',2)});break;
 case '大暑':table();bowl(480,410,.8);for(let i=0;i<3;i++)ellipse(459+i*20,402+action*6,17+action*2,20-action*7,['#e8b1ae',cream,'#adc7b3'][i]);line(486,400,526,365+Math.sin(t*2)*7,'#b4c9cb',5);ellipse(511,422+((t*24)%27),3,5,'#ecc5b8');break;
 case '立秋':branches();leaf(475+action*43,320+action*115,.95,'#ce965d',t*.8);bird(382,406,.75);break;
 case '处暑':{
   const lift=ease(t/2),ring=lift*Math.sin(t*3);
   path('M329 245Q455 229 610 240',null,'#806951',9);
   line(477,236,477,274,'#a88e70',2);
   local(477,274,1,ring*.13,()=>{path('M-27 32Q-26-18 0-18Q28-18 28 32Q0 41-27 32Z','#cae2dc','#649a95',2);
     line(0,28,0,66,'#88775e',2);ellipse(0,37,4,5,honey);
     local(0,64,1,ring*.25,()=>path('M-7 0h15l4 51-18 5Z','#eac8aa'))});
   for(let i=0;i<3;i++){const x=350+(t*43+i*81)%258;leaf(x,325+i*27+7*Math.sin(t+i),.32,greenTone,1.3)}
   break}
 
 case '白露':{leaf(487,445,2.7,greenTone,-.52);const r=2+9*action;ellipse(459,351,r,r*1.13,'#b4dbdf');ellipse(456,347,2.6,3.3,'#f2ffff');break}
 case '寒露':{
   // Migrating geese climb past the reed bed.
   for(let i=0;i<8;i++){const x=330+i*43;path('M'+x+' 475q12-58 3-93',null,'#aa926d',3);ellipse(x+3,379,4,15,'#9f8866')}
   const flight=ease(t/7);
   for(let i=0;i<7;i++){const rank=Math.ceil(i/2),side=i%2?1:-1;
     const x=345+flight*290-rank*29,y=294-101*flight+rank*12*side;
     const wing=Math.sin(t*4.1-i*.75)*9;
     path('M'+(x-15)+' '+(y+wing)+'q9-7 15 '+(-wing)+'q8-9 16 '+wing,null,'#564f4c',2.8)}
   break}
 
 case '秋分':{const a=.18*(1-action);local(480,361,1,a,()=>{line(-95,0,95,0,'#886f5c',5);for(let sign of [-1,1]){line(sign*77,0,sign*77,48,'#af9578',2);bowl(sign*77,51,.44)}ellipse(-77,40,13,13,honey);path('M69 26q-9 22 13 23q-26 8-24-12Z',cream)});path('M480 361l-22 84h44Z','#bc916c');break}
 case '霜降':branches();leaf(478,368,1.55,'#cb9165',.45);for(let i=0;i<20;i++)snowflake(480+i%5*4,326+Math.floor(i/5)*6,ease((t-i*.1)/1.3)*4);break;
 case '立冬':{ellipse(480,446,77,15,'#a57c57');ellipse(423+55*action,425,29,20,'#9e765a');for(let i=0;i<10;i++)path('M'+(401+i*5+55*action)+' 420l4-18 7 17Z','#9e765a');ellipse(450+55*action,425,3,3,ink);leaf(528-finish*46,392+finish*42,1.05,'#ba925d',-.9);break}
 case '小雪':person(423,490,false,471,398);person(544,490,true,526,402);local(471,398,.8,-.3,()=>{ellipse(0,0,16,22,coral);ellipse(-14,1,6,12,coral,-.35)});snowflake(470+15*Math.sin(t*2)*(1-action),255+127*action,10);break;
 case '大雪':{path('M412 352h138v95H412Z','#d4ae86');path('M388 355l92-80 96 80Z','#967c76');path('M389 354l91-80 95 80-8 4-88-66-80 69Z','#edf4f0');path('M442 380h25v29h-25Z','#ffda91');path('M500 381h24v66h-24Z','#84685c');const d=action*12;path('M385 353l95-80 98 79q-20 '+d+'-40-13l-58-44-61 46q-22 19-34 12Z','#f1f7f4',null);for(let i=0;i<17;i++)ellipse(389+i*11,446,15,3+action*(6+i%5),'#f0f5f1');path('M519 305v-16h12v26Z','#977c72');steam(525,290);break}
 case '除夕':{
   const set=ease(t/2.7),serve=ease((t-2)/2.8);
   person(405,492,false,430+19*set,389+38*set);
   person(552,492,true,523-31*serve,393+9*Math.sin(serve*Math.PI));
   table();lamp(368,274,.66,true);bowl(476,406,.83);steam(465,388);bowl(526,432,.36);
   local(430+19*set,389+38*set,.68,1.1*set,()=>{line(-4,0,-4,-45,'#745847',3);line(3,0,3,-45,'#745847',3)});
   const scoop=ease((t-4.9)/2);line(493+scoop*37,395-12*Math.sin(Math.PI*scoop),480+scoop*45,406+scoop*17,'#acafa2',3);
   ellipse(480+scoop*45,406+scoop*17,6,3.5,'#c8c6ad');
   break}
 
 case '春节':{
   const press=ease((t-.6)/2.8);
   path('M395 258h171v211H395Z','#96745f');path('M406 269h148v200H406Z','#b98d71');
   const y=374-37*press;local(480,y,1,.78,()=>path('M-26-26h52v52h-52Z','#bc5954','#d4a363'));
   ctx.textAlign='center';ctx.font='bold 31px serif';ctx.fillStyle=cream;ctx.fillText('福',480,y+11);
   person(420,477,false,457,y+4);person(542,477,true,502,y+5);
   if(finish>.12)spark(511,306,7*Math.sin(finish*Math.PI),honey);
   break}
 case '元宵节':{
   line(340,270,620,270,'#82654f',4);
   for(const [i,x] of [383,480,577].entries()){
     line(x,270,x,299,'#a38a68',2);lamp(x,320,.72,t>.8+i*.9);
     local(x,369+Math.sin(t*2+i)*2,.62,Math.sin(t*2+i)*.07,()=>{path('M-16-27h32v54h-32Z',cream);ctx.fillStyle=ink;ctx.textAlign='center';ctx.font='19px serif';ctx.fillText(['猜','灯','谜'][i],0,7)})
   }
   break}
 
 case '情人节':{
   table();
   const open=ease((t-.4)/1.8),rise=ease((t-2)/2.5);
   path('M424 395h112v51H424Z','#d5ab9f');
   path('M424 395l56 '+(-39*open)+' 56 '+(39*open)+'Z','#f2d6c7');
   local(480,419-rise*52,1,0,()=>{path('M-43-23h86v50h-86Z',cream);blossom(-22,-3,7,coral);for(let i=0;i<3;i++)line(-6,-10+i*8,28-i*4,-10+i*8,'#a98b79',2)});
   path('M424 395l56 28 56-28v51H424Z','#ecc9b7');
   break}
 
 case '妇女节':{
   // One friend photographs the other. The print develops after the shutter.
   const aim=ease(t/1.4),print=ease((t-3.2)/1.6);
   person(412,491,false,449,397-21*aim);person(548,491,true,524,369);
   const y=397-21*aim;
   path('M439 '+(y-10)+'h24v17h-24Z','#777f82');ellipse(459,y-2,6,6,'#3b4655');
   if(t>2.35&&t<2.62)spark(468,y-5,11*Math.sin((t-2.35)/.27*Math.PI),cream);
   if(print>0)local(453,y+8+print*10,print,.08,()=>{path('M-10 0h20v24h-20Z',cream);ellipse(0,9,4,5,'#c59c86');path('M-6 18q6-12 12 0Z',coral)});

   break}
 
 case '母亲节':{
   table();const palette=['#db909f','#e8b6a0','#cc8299'];
   for(let i=0;i<3;i++){const u=ease((t-i*1.25)/1.55);const x=443+i*23+(1-u)*65,y=363+(i%2)*10-(1-u)*46;
     line(x,y,x+8,418-(1-u)*46,greenTone,3);blossom(x,y,13,palette[i]);leaf(x+4,y+30,.25,greenTone,.8)}
   path('M457 399h43q-5 15 3 27q7 19-22 21q-31 1-25-20q8-13 1-28Z','#a8c3bc');
   if(finish>.2)paper(530,435,.35);
   break}
 
 case '植树节':{
   const raise=ease(t/2.6),bind=ease((t-2.7)/2);
   ellipse(481,451,75,13,'#775e47');line(501,449,501,336,'#aa8762',5);
   local(482,448,1,-.55*(1-raise),()=>{path('M0 0q-5-64 0-144',null,'#806547',7);
     for(let i=0;i<6;i++)leaf(0,-64-i*12,.55+(i%2)*.12,greenTone,i%2?.85:-.85)});
   line(482,372,482+19*bind,372,'#d5ad79',4);line(482,371,482+19*bind,378,'#d5ad79',3);
   person(426,485,false,478,380-raise*8);person(551,485,true,505,375);
   break}
 
 case '劳动节':{bench();const x=454+43*action;person(413,484,false,Math.min(x-12,470),394);person(551,484,true,510,395);cup(x,391,.64);break;}
 case '青年节':{const launch=ease((t-1.3)/3.8);person(409,490,false,444+12*ease(t/1.4),389-12*ease(t/1.4));person(551,490,true,535,405);const x=447+12*ease(t/1.4)+159*launch,y=388-12*ease(t/1.4)-106*Math.sin(launch*2);local(x,y,.7,-.2+action*.1,()=>path('M-47-12 43-16-16 24l-5-17Z',cream));break}
 case '儿童节':{const hand=472+44*action;person(415+16*action,490,false,Math.min(hand,476),401);person(552,490,true,Math.max(hand,515),401);for(let i=0;i<3;i++){let x=470+i*18+10*Math.sin(t+i),y=300-i*12-action*52;path('M'+hand+' 401Q'+x+' 352 '+x+' '+(y+23),null,cream,1.5);ellipse(x,y,17,23,[coral,honey,'#8cb9c7'][i])}break}
 case '父亲节':{ellipse(482,413,204,28,'#94b9bc');path('M300 411q180 17 360 0',null,'#a3c7c5',3);local(379+action*171,405+Math.sin(t*2)*3,1,Math.sin(t*2)*.035,()=>{path('M-51-16 55-19 33 7-25 7Z',cream);path('M-32-17 3-54 20-17Z','#d6bab0');path('m3-54 2 37 15 0Z','#efddbc')});break}
 case '教师节':{
   table();const bottom=434;
   path('M400 384q40-8 80 5q40-14 80-5v50q-37-7-80 6q-40-13-80-6Z',cream);
   const progress=ease(t/5.2)*3;
   for(let i=0;i<3;i++){let length=39*clamp(progress-i);if(length)line(416,395+i*9,416+length,395+i*9,'#977f71',1.8)}
   const row=Math.min(2,Math.floor(progress)),x=416+39*clamp(progress-row),y=395+row*9;
   local(x+finish*46,y-finish*9,1,-.2+finish*.8,()=>{line(0,0,19,-27,'#aa826a',4);line(0,0,3,-4,ink,2)});
   if(finish>.4)leaf(534,bottom-11,.39,'#cbb66f',-.7);

   break}
 
 case '万圣夜':{table();glow(480,407,action*85+1,'#ffd78777');for(let i=-2;i<=2;i++)ellipse(480+i*15,403,22,37-Math.abs(i)*3,'#d88b51');path('M473 371q0-19 12-22',null,'#71865a',7);const lit=action>.45?honey:'#885944';path('m455 399 8-11 7 11Zm33 0 7-11 8 11Zm-29 13q20 17 41-2q-17 30-41 2Z',lit);break}
 case '平安夜':{
   table();
   // Wrap an apple with paper and tie the parcel at the table.
   fruit(480,417,.93);
   const fold=ease((t-.7)/3);
   for(const side of [-1,1])local(480+side*23,445,1,-side*fold*.68,()=>{
     path(side<0?'M0 0-48-26-27-49 8-9Z':'M0 0 48-26 27-49-8-9Z','#e6bb97','#b69376',1.5)
   });
   const ribbon=ease((t-3.5)/2);if(ribbon){line(457,431,457+46*ribbon,431,coral,4);local(482,429,ribbon,0,()=>path('M0 0Q-21-17-18-4Q-16 2 0 0Q22-18 18-4Q17 3 0 0Z',coral))}

   break}
 
 }
}


function paintScenery(canvas, name) {
 const ctx = canvas.getContext('2d');
 const night = /生日|跨年夜|国庆节|中秋|元宵|除夕|春节|圣诞|平安夜/.test(name);
 const snow = /雪|寒|冬|圣诞|平安夜|霜/.test(name);
 const wet = /惊蛰|雨水|谷雨|白露|寒露/.test(name);
 const autumn = /秋|处暑|霜降|寒露/.test(name);
 const fireworks = /跨年夜/.test(name);
 const tones = night ? ['#14213c','#4a5474','#987991','#403e5a','#292f48','#192337'] :
   snow ? ['#7997af','#d0deea','#fff0dc','#a3bcc9','#819eae','#536f83'] :
   wet ? ['#657f88','#b5c9bc','#eed5ad','#829986','#576f63','#344e47'] :
   autumn ? ['#94b2ba','#f3d9b6','#f4ba83','#b29b7c','#a17f61','#685e50'] :
   ['#9abcc2','#e4e9cf','#f9ddba','#9db398','#809e82','#496d60'];
 let seed = 171;
 function random(){seed=seed*16807%2147483647;return seed/2147483647}
 const seeds = Array.from({length:210},()=>[random(),random(),random(),random()]);
 const bursts = Array.from({length:7},(_,i)=>({x:120+random()*720,y:80+random()*200,start:i*.83, hue:random()*360,
   sparks:Array.from({length:135},()=>[random()*Math.PI*2,35+random()*112,random()])}));
 const start = performance.now();
 const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
 function dot(x,y,rx,ry,color,rotation=0){
   ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);ctx.fill();
 }
 function stroke(points,color,width){
   ctx.beginPath();ctx.moveTo(...points[0]);for(const point of points.slice(1))ctx.lineTo(...point);
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.stroke();
 }
 function frame(now){
   if(!film.open)return;
   const t=reduced?5.2:(now-start)/1000;
   const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio||1,2);
   if(!w||!h)return;
   if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)}
   const zoom=Math.max(w/960,h/600);
   ctx.setTransform(d*zoom,0,0,d*zoom,d*(w-960*zoom)/2,d*(h-600*zoom)/2);
   const sky=ctx.createLinearGradient(0,0,0,600);tones.slice(0,3).forEach((v,i)=>sky.addColorStop(i/2,v));
   ctx.fillStyle=sky;ctx.fillRect(0,0,960,600);
   const glow=ctx.createRadialGradient(650,180,2,650,180,280);glow.addColorStop(0,night?'#ffdfa342':'#fff4d089');glow.addColorStop(1,'#fff0d000');
   ctx.fillStyle=glow;ctx.fillRect(0,0,960,600);
   for(let j=0;j<3;j++){
     ctx.fillStyle=tones[3+j];ctx.beginPath();ctx.moveTo(0,600);
     for(let x=-5;x<=970;x+=9){const y=350+j*65+35*Math.sin(x/160+j*2+t*.035)+19*Math.cos(x/84+j);ctx.lineTo(x,y)}
     ctx.lineTo(970,600);ctx.fill();
   }
   // Foreground grasses bend along curved blades, with depth set by their width.
   for(const [a,b,c] of seeds.slice(0,85)){
     const x=a*990, y=558+b*48, ht=10+43*c, sway=Math.sin(t*1.5+x)*4;
     ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+3,y-ht*.55,x+12+sway,y-ht);
     ctx.quadraticCurveTo(x+5,y-ht*.25,x+3,y);ctx.fillStyle=night?'#172638':snow?'#a4babe':'#3f6554';ctx.fill();
   }
   for(const [a,b,c,k] of seeds.slice(0,snow?150:65)){
     let x=(a*990+Math.sin(t*.6+b*9)*(snow?18:6))%990;
     let y=(b*650+t*(wet?140:snow?24:8)*(c+.5))%650-25;
     if(wet){stroke([[x,y],[x-3,y+13*c+4]],'#def2e966',1)}
     else if(snow){dot(x,y,1+c*3,1+c*3,'#ffffffae')}
     else if(night){dot(x,b*300,1+c,1+c,'rgba(255,237,180,'+(.3+.22*Math.sin(t*2+k*6))+')')}
     else {dot(x,y,2+c*4,1+c*2,autumn?'#e1ac789e':'#fff3c99e',t*.4+a*8)}
   }
   if(name==='大雪'){
     ctx.fillStyle='#f3f7f6';ctx.beginPath();ctx.moveTo(0,600);
     for(let x=0;x<=970;x+=8)ctx.lineTo(x,594-Math.min(1,t/5)*52+8*Math.sin(x/100));
     ctx.lineTo(970,600);ctx.fill();
   }
   if(name==='惊蛰'){
     const boltAge=t-.85;
     if(boltAge>=0 && boltAge<.48){
       ctx.globalAlpha=(1-boltAge/.48)*.88;ctx.fillStyle='#ffeadf44';ctx.fillRect(0,0,960,600);
       ctx.shadowColor='#fff8cd';ctx.shadowBlur=16;
       stroke([[560,0],[530,47],[548,55],[497,106],[514,106],[472,165]],'#fff5c7',4);
       stroke([[530,47],[502,53],[481,80]],'#fff5c7',2);ctx.shadowBlur=0;ctx.globalAlpha=1;
     }
     // A beetle wakes beneath a curled leaf and crosses the branch.
     ctx.save();ctx.translate(480,386);ctx.rotate(-.16);
     stroke([[-265,45],[-136,30],[30,25],[209,5],[288,-7]],'#604b3c',18);
     stroke([[-260,40],[-133,25],[30,20],[209,0]],'#bc9671',3);
     const progress=Math.min(1,Math.max(0,(t-1.2)/4.8));
     ctx.save();ctx.translate(-85+190*progress,11-19*progress);ctx.scale(1.55,1.55);
     for(let i=0;i<3;i++){const x=-9+i*8,step=Math.sin(t*10+i*2)*3;
       stroke([[x,0],[x-4,10],[x+step,14]],'#433633',1.8);stroke([[x,-3],[x-6,-12],[x+step,-15]],'#433633',1.8)}
     dot(13,0,7,7,'#403b39');dot(0,0,16,11,'#c45437');stroke([[-14,0],[12,0]],'#72382e',1.5);
     for(const [x,y] of [[-7,-4],[-5,5],[4,-5],[6,4]])dot(x,y,2.4,2,'#3b3738');
     stroke([[17,-3],[21,-7],[25,-8]],'#433633',1.3);ctx.restore();
     ctx.save();ctx.translate(-110,19);ctx.rotate(-.35-progress*.48);
     ctx.fillStyle='#bd8a4d';ctx.beginPath();ctx.moveTo(-72,0);ctx.bezierCurveTo(-28,-55,48,-47,93,-9);ctx.bezierCurveTo(40,18,-16,34,-72,0);ctx.fill();
     stroke([[-65,0],[7,-4],[83,-10]],'#82623d',2);
     for(let i=0;i<5;i++)stroke([[-39+i*22,-2-i],[-49+i*24,-17-i]],'#947046',1.5);ctx.restore();ctx.restore();
   }
   if(fireworks){
     ctx.save();ctx.globalCompositeOperation='lighter';
     for(const burst of bursts){const age=t-burst.start-(name==='跨年夜'?2.65:0);if(age<0||age>2.6)continue;
       if(age<.65){const v=age/.65;stroke([[burst.x,530-(530-burst.y)*v],[burst.x,555-(530-burst.y)*v]],'#ffe8b7',2);continue}
       const k=age-.65;
       for(const [ang,vel,shade] of burst.sparks){
         function pos(u){const r=vel*(1-Math.exp(-u*1.6));return [burst.x+Math.cos(ang)*r,burst.y+Math.sin(ang)*r+23*u*u]}
         stroke([pos(Math.max(0,k-.11)),pos(k)],'hsla('+(burst.hue+shade*30)+',95%,75%,'+Math.max(0,1-k/2)+')',1.5);
       }
     }ctx.restore();
   }
   drawCalendarStory(ctx,name,t);
   if(!reduced)sceneryFrame=requestAnimationFrame(frame);
 }
 sceneryFrame=requestAnimationFrame(frame);
}
