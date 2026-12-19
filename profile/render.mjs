import fs from 'node:fs';
import sharp from 'sharp';
import subset from 'subset-font';
import * as logos from 'simple-icons';
import {createHash} from 'node:crypto';
const read=p=>JSON.parse(fs.readFileSync('profile/'+p));
const cfg=read('config.json'),data=fs.existsSync('profile/data/github.json')?read('data/github.json'):null;
const font=fs.readFileSync('node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2');
const [left,top,width,height]=cfg.crop;
const pixels=await sharp('profile/'+cfg.avatar).extract({left,top,width,height}).resize(40,40).greyscale().raw().toBuffer();
const outline='M240 1448 L232 1334 Q209 1361 214 1334 L215 1276 L196 1221 Q189 1226 186 1208 L175 1153 Q171 1140 173 1119 L171 1103 Q158 1087 171 1067 Q158 1053 170 1041 Q154 1019 174 1012 Q153 988 183 982 Q161 963 190 921 Q181 885 201 856 Q188 824 209 810 Q198 788 211 775 L219 732 Q216 718 222 708 Q224 656 246 646 L281 629 L326 616 L390 595 Q401 592 413 580 L428 559 L427 550 Q392 548 392 528 L391 515 L388 506 L384 496 L382 482 L382 470 L379 458 L379 436 Q363 440 357 431 Q350 417 352 393 Q353 382 385 382 L390 351 Q376 366 371 348 L377 332 Q356 324 358 305 Q359 285 378 276 Q383 262 396 261 Q407 246 428 246 L430 242 Q446 233 465 232 Q465 214 484 215 Q492 213 508 226 Q519 220 530 221 L540 226 L551 228 L554 240 Q569 235 580 244 Q600 238 617 256 L621 268 L614 261 L610 267 Q619 270 622 283 L630 280 L635 291 Q657 301 651 325 Q656 344 641 354 L624 361 L621 371 L616 385 Q632 401 615 411 L609 411 L602 430 Q592 465 576 474 L572 502 L572 538 L585 551 L603 570 L629 591 L668 602 L707 617 L804 645 Q825 647 833 710 Q851 734 853 776 Q869 796 868 819 L880 835 Q893 854 881 876 L886 890 Q904 900 903 931 Q916 949 907 962 L914 978 L912 982 L918 984 Q924 1002 915 1022 Q931 1044 916 1058 Q911 1088 891 1098 L858 1116 L782 1186 L775 1177 L756 1181 L791 1395 L741 1416 L740 1448 Z M746 1063 Q746 994 762 944 L780 972 Q776 1014 796 1008 L795 1030 Q772 1044 746 1063Z M293 958 Q295 1006 282 1005 L278 1019 Q292 1037 269 1046 Q281 1053 273 1069 L276 1082 L273 1094 Q282 1113 275 1140 L295 1070 L306 1021Z';
const mask=await sharp(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="'+cfg.crop.join(' ')+'"><path d="'+outline+'"/></svg>')).resize(40,40).ensureAlpha().extractChannel(3).raw().toBuffer();
const letters={K:'11121418141211',A:'0e11111f111111',V:'11111111110a04',I:'1f04040404041f',Y:'11110a04040404',R:'1e11111e141211',S:'0f10100e01011e',U:'1111111111110e'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const dir='profile/cards/';
fs.mkdirSync(dir,{recursive:true});
const cards=[];
const paths={chip:'M5 5h14v14H5z M9 9h6v6H9z M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4',logic:'M2 3h8a9 9 0 0 1 0 18H2z M2 9h5m-5 6h5m12-3h4',wave:'M1 13h5l3-10 5 18 3-10h6',wifi:'M2 9q10-10 20 0 M5 13q7-7 14 0 M9 17q3-3 6 0 M12 20v1',robot:'M3 7h18v14H3z M12 3v4 M8 11v2m8-2v2 M9 17h6 M1 12v4m22-4v4',circuit:'M2 2h20v20H2z M3 8h6l5 5h7 M3 15h6v6 M15 3v5h6',Linkedin:'M4 9v12 M4 3v1 M10 21V9m0 5q0-6 6-5 5 0 5 6v6'};
for(const dark of [true,false]){
 const mode=dark?'dark':'light';
 const [bg,edge,ink,muted,...s]=(dark?'140A0B 2E1A1C FBF3EC C2A6A2 24100F 5A0D12 9A1218 E1141A FF5A5E':'FBF3EC EAD3CC 1E0B0C 7A5E5A F1E2DD F7C6BF F08A80 E1141A 9A0B10').split(' ').map(x=>'#'+x);
 const red=dark?s[4]:'#BB1016';
 let content='',chars='',W,H;
 function rect(x,y,w,h,c,r=4){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
 function anim(body,i=0,style='pop'){return '<g class="'+style+'" style="animation-delay:'+Math.round(i)+'ms">'+body+'</g>'}
 function txt(x,y,a,size=24,c=ink,anchor='start'){
  chars+=a;return '<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+size+'" text-anchor="'+anchor+'">'+esc(a)+'</text>'
 }
 function icon(key,x,y,size){
  const d=logos['si'+key]?.path;
  return '<g transform="translate('+x+' '+y+') scale('+size/24+')" '+(d?'fill="'+red+'"':'fill="none" stroke="'+red+'" stroke-linecap="round" stroke-width="1.9"')+'><path d="'+(d||paths[key]||paths.chip)+'"/></g>'
 }
 function start(w,h,label,sub=''){
  W=w;H=h;chars='';content=rect(1,1,w-2,h-2,edge,26)+rect(3,3,w-6,h-6,bg,24);
  if(label)content+=rect(32,32,15,15,red,3)+txt(62,48,label,26)+txt(w-32,47,sub,18,muted,'end');
 }
 async function save(id,title,url){
  if(dark)cards.push({id,title,url,w:W,h:H});
  const binary=await subset(font,[...new Set(chars)].sort().join(''),{targetFormat:'woff2'});
  const css='@font-face{font-family:JB;src:url(data:font/woff2;base64,'+binary.toString('base64')+')}text{font-family:JB,monospace}.pop,.flip,.drop,.spark{transform-box:fill-box;transform-origin:center;animation:pop 12s ease-in-out infinite backwards}.flip{animation-name:flip}.drop{animation-name:drop}.spark{animation-name:spark}@keyframes pop{0%,100%{opacity:0;transform:scale(.2)}4%,90%{opacity:1;transform:scale(1)}}@keyframes flip{0%,100%{opacity:0;transform:scaleX(.04)}5%,90%{opacity:1;transform:scaleX(1)}}@keyframes drop{0%,100%{opacity:0;transform:translateY(-17px)}4%,90%{opacity:1;transform:translateY(0)}}@keyframes spark{0%,100%{opacity:0}5%,90%{opacity:1}8%{fill:'+ink+'}}@media(prefers-reduced-motion:reduce){g{animation:none!important}}';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'"><title>'+esc(title)+'</title><style>'+css+'</style>'+content+'</svg>';
  fs.writeFileSync(dir+id+'-'+mode+'.svg',svg);
 }
 start(1280,420);
 const tone=(dark?'ffdfd8 ffafa5 f87572 e53840 b11e26 80151e 641320':'fff2df ffc3aa ff8276 e14243 ae2026 70131a 320910').split(' ').map(t=>'#'+t);
 for(let y=0;y<40;y++)for(let x=0;x<40;x++){
  const val=pixels[y*40+x],empty=mask[y*40+x]<115;
  const shade=tone[Math.min(6,Math.max(0,Math.floor((224-val)/32)))];
  content+=anim(rect(30+x*9,30+y*9,7.9,7.9,empty?s[0]:shade,1.6),16*(x+y));
 }
 content+=txt(433,73,'@'+cfg.user,25,red)+txt(1235,73,'01 / PROFILE',19,muted,'end');
 const name=cfg.name.toUpperCase(),step=Math.min(15,804/(6*name.length-1));
 for(let y=0;y<7;y++)for(let x=0;x<6*name.length-1;x++){
  const ch=letters[name[Math.floor(x/6)]],on=ch&&x%6<5&&(parseInt(ch.slice(2*y,2*y+2),16)&(16>>(x%6)));
  const square=c=>rect(434+x*step,113+y*step,step-2,step-2,c,2);
  content+=square(s[(x*37+y*53+x*y*3)%17<3?1:0]);
  if(on)content+=anim(square(red),x*21+100,'spark');
 }
 content+=anim(txt(433,262,cfg.role,43)+txt(433,310,cfg.focus,32)+txt(433,364,cfg.location,26,muted),540);
 await save('header',cfg.name+' | '+cfg.role+' | '+cfg.focus+' | '+cfg.location,cfg.portfolio);
 start(1280,382,'git log --graph','02 / ABOUT');
 cfg.bio.forEach(([date,line],i)=>{
  const y=104+i*64,hash=createHash('sha1').update(line).digest('hex').slice(0,7);
  content+=anim((i<3?rect(47,y,4,66,s[2]):'')+rect(39,y-10,20,20,red)+txt(82,y+8,hash,23,red)+txt(207,y+8,line,25)+txt(1234,y+8,date,22,muted,'end')+(i?'':txt(845,y+8,'(HEAD → main)',21,red)),i*260,'drop');
 });
 content+=txt(207,350,cfg.school,23,muted);
 await save('about',cfg.bio.map(a=>a.join(' ')).join(' • ')+' | '+cfg.school);
 start(1280,396,'Tools & hardware','03 / STACK');
 cfg.stack.forEach(([label,key],i)=>{
  const x=32+153*(i%8),y=78+155*Math.floor(i/8);
  content+=anim(rect(x,y,143,143,s[0],15)+icon(key,x+46,y+26,50)+txt(x+71,y+114,label,Math.min(20,209/label.length),ink,'middle'),i*86,'flip');
 });
 await save('stack',cfg.stack.map(a=>a[0]).join(', '));
 const sample=data?'':'Sample data';
 const counts=data?.stats||[18,3,1,5,4],max=Math.max(...counts,1);
 start(630,366,'GitHub activity',sample||'04 / STATS');
 const metrics=['Commits','PRs','Issues','Stars','Repos'];
 counts.forEach((v,i)=>{
  const n=Math.round(9*Math.log1p(v)/Math.log1p(max)),x=75+120*i;
  for(let j=0;j<9;j++)for(let k=0;k<4;k++)content+=anim(rect(x-38+k*20,268-j*18,16,14,j<n?s[Math.min(4,2+Math.floor(j/4))]:s[0],3),i*130+j*71,'drop');
  content+=anim(txt(x,257-18*n,v,25,ink,'middle'),i*130+530)+txt(x,316,metrics[i],21,ink,'middle');
 });
 content+=txt(315,348,'First three metrics cover the past year',16,muted,'middle');
 await save('stats',sample+' '+metrics.map((m,i)=>m+' '+counts[i]).join(', '));
 start(630,366,'Code by language',sample||'05 / BYTES');
 const langs=Object.entries(data?.languages||{JavaScript:45,CSS:32,HTML:23}).sort((a,b)=>b[1]-a[1]);
 if(langs.length>6)langs.push(['Other',langs.splice(5).reduce((n,p)=>n+p[1],0)]);
 const sum=langs.reduce((n,p)=>n+p[1],0);
 let prev=0,total=0;
 const colors=[red,dark?'#f6b098':'#f38673',dark?'#a32937':'#7e121d','#bf6576','#a68672',ink];
 langs.forEach(([lang,size],i)=>{
  total+=size;const next=Math.round(total*100/sum);
  content+=rect(321,110+i*38,17,17,colors[i])+txt(352,126+i*38,lang.slice(0,14),20)+txt(598,126+i*38,(next-prev)+'%',21,muted,'end');
  for(let j=prev;j<next;j++)content+=anim(rect(32+(j%10)*26,82+26*Math.floor(j/10),22,22,colors[i]),j*15);
  prev=next;
 });
 if(!langs.length)content+=txt(32,180,'No public language data yet',23);
 await save('languages',sample+' Language mix by bytes '+langs.map(([l,n])=>l+' '+Math.round(n*100/sum)+'%').join(', '));
 start(1280,340,'Contribution calendar',sample||'06 / LAST YEAR');
 const calendar=data?.calendar,days=calendar?calendar.weeks.flatMap(w=>w.contributionDays):Array.from({length:365},(_,i)=>({weekday:i%7,date:'',contributionCount:(i*31%17)%4}));
 let best=0,run=0,end=0,now=0;
 days.forEach((d,i)=>{run=d.contributionCount?run+1:0;if(run>best){best=run;end=i}if(i===days.length-2)now=run});
 if(run)now=run;
 const contributions=calendar?.totalContributions??days.reduce((n,d)=>n+d.contributionCount,0);
 const first=end-best+1,cols=Math.ceil((days.length+days[0].weekday)/7),unit=865/cols;
 days.forEach((d,i)=>{
  const x=34+Math.floor((i+days[0].weekday)/7)*unit,y=118+d.weekday*unit,n=d.contributionCount;
  content+=anim(rect(x,y,unit-3,unit-3,s[n?Math.min(4,1+Math.floor(Math.log2(n))):0],3),i*3);
  if(i>=first&&i<=end)content+=anim(rect(x,y,unit-3,unit-3,ink,3),1130+700*(i-first)/best,'spark');
 });
 content+=txt(34,98,days[0].date,20,muted)+txt(890,98,days.at(-1).date,20,muted,'end');
 content+=txt(34,276,best?'Longest streak   '+days[first].date+'  →  '+days[end].date:'No active days',22);
 ['Contributions','Current streak','Longest streak'].forEach((label,i)=>{content+=anim(txt(940,107+i*73,label,22,muted)+txt(1240,108+i*73,[contributions,now,best][i],27,red,'end'),270*i)});
 if(data)content+=txt(940,302,data.followers+' followers',20,muted);
 await save('streak',sample+' '+contributions+' contributions, current streak '+now+' day'+(now===1?'':'s')+', longest '+best+' day'+(best===1?'':'s'));
 start(1280,81,'Selected projects','07 / BUILDS');await save('work','Selected projects',cfg.portfolio+'#projects');
 for(const [i,[name,desc,tag,other,url]] of cfg.projects.entries()){
  start(630,242,name,url.includes('github.com/')?'Repo ↗':'Portfolio ↗');
  const lines=[''];for(const word of desc.split(' ')){if(lines.at(-1).length+word.length>39)lines.push('');lines[lines.length-1]=(lines.at(-1)+' '+word).trim()}
  lines.forEach((line,j)=>content+=anim(txt(32,97+j*31,line,23,muted),160+j*120,'drop'));
  content+=anim(rect(33,196,15,15,red)+txt(61,211,tag+'  /  '+other,21),640);
  await save('project-'+i,name+' — '+desc,url);
 }
 for(const [i,[name,url,key]] of cfg.links.entries()){
  start(300,94);content+=anim(icon(key,29,27,40)+txt(89,56,name,27)+txt(250,54,'↗',23,muted),i*140,'flip');
  await save('link-'+i,name,url);
 }
 start(1280,116);
 content+=txt(33,67,'$ git push origin main',25)+txt(1240,67,'Everything up-to-date',23,red,'end');
 for(let i=0;i<26;i++)content+=anim(rect(410+i*19,48,15,19,red,3),i*65);
 await save('footer','git push origin main — Everything up-to-date');
}
function picture(card,mode){
 const {id,title,url,w}=card,src=theme=>dir+id+'-'+theme+'.svg';
 const pic='<picture>'+(mode?'':'<source media="(prefers-color-scheme: dark)" srcset="'+src('dark')+'">')+'<img width="'+(w===300?23:w===630?49:100)+'%" src="'+src(mode||'light')+'" alt="'+esc(title).replaceAll('"','&quot;')+'"></picture>';
 return url?'<a href="'+esc(url)+'">'+pic+'</a>':pic;
}
function layout(mode){
 let pos=0;
 return [1,1,1,2,1,1,2,2,4,1].map(n=>'<p align="center">'+cards.slice(pos,pos+=n).map(c=>picture(c,mode)).join(' ')+'</p>').join('\n\n')
}
const link='<p align="center"><a href="'+cfg.portfolio+'"><b>Explore my engineering portfolio ↗</b></a> · <a href="'+cfg.portfolio+'?tour=1">Play the one-minute tour</a></p>';
fs.writeFileSync('README.md',layout().replace('</p>','</p>\n\n'+link)+'\n');
fs.writeFileSync('preview.html','<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Kaviyarasu S | GitHub</title><style>body{margin:0;font:16px system-ui}section{padding:20px 10px}main{max-width:890px;margin:auto}a{color:#408bdd}p{margin:10px 0}img{vertical-align:middle}</style>'+['dark','light'].map(m=>'<section style="background:'+(m==='dark'?'#0d1117':'white')+'"><main>'+layout(m).replace('</p>','</p>'+link)+'</main></section>').join(''));
