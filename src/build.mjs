import {readFileSync as read,writeFileSync as write,mkdirSync} from 'node:fs';
import {projects} from './data.mjs';
import {notes} from './notes.mjs';
import {cover} from './cover.mjs';
const arrow='<svg aria-hidden="true"><use href="#out"/></svg>';
const base='https://thac.fyi', path=i=>'/projects/'+notes[i][0]+'/', get=p=>read(p,'utf8');
const tags=p=>'<div class="tags">'+p.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div>';
const résumé='<a href="/Thac-Resume.pdf" download class="btn resume">Résumé <svg><use href="#down"/></svg></a>';
const photo=i=>'<div class="cover"><img loading="lazy" alt="'+projects[i].title+' public interface" src="/media/'+notes[i][8]+'"></div>';
const cards=projects.map((p,i)=>{
 const badge='<span class="mono">'+notes[i][1]+'</span>';
 return '<a href="'+path(i)+'" data-type="'+p.type+'" class="'+(i<4?'card':'row')+'">'+(i<4?
 (notes[i][8]?photo(i):cover(i))+badge+'<h3>'+p.title+arrow+'</h3><p>'+p.summary+'</p>'+tags(p):
 '<h3>'+p.title+'</h3>'+badge+arrow)+'</a>';
});
const studyLinks=projects.map((p,i)=>'<a href="'+path(i)+'">'+p.title+'</a>').join('');
const nav='<div class="tools"><button id="search" title="Search and commands (Ctrl + K)" aria-label="Search and commands"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><kbd>Ctrl K</kbd></button><button id="theme" aria-label="Switch theme" title="Switch theme"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor"/></svg></button></div>';
const palette='<dialog id="palette" aria-label="Commands and terminal"><div class="bar"><label for="query">›_</label><input id="query" autocomplete="off" spellcheck="false" placeholder="Search or type a command"><button class="close" aria-label="Close commands">×</button></div><output id="reply"></output><div id="options"><button data-cmd="whoami">whoami</button><button data-cmd="projects">projects</button><button data-cmd="skills">skills</button><button data-cmd="contact">contact</button><button data-cmd="theme">theme</button><a href="/projects/portfolio/">Behind the scenes</a><a href="/Thac-Resume.pdf" download>Download résumé</a>'+studyLinks+'</div></dialog>';
const timeline='<section class="wrap section split" id="experience"><h2>Experience<span>.</span></h2><div class="timeline">'+[
 ['Current','DoubleG Studio · Co-founder','I develop the studio website, community tools and multiplayer prototypes.'],
 ['Nov 2024 – Nov 2026','Emergency medical technician','Singapore Civil Defence Force · National Service'],
 ['Diploma internship · 3 months','IT hardware support','I prepared laptops, configured BIOS settings and sanitised devices.'],
 ['2021 – 2024','Nanyang Polytechnic','Diploma in Infocomm & Security · Grade A for my final-year project.'],
 ['Course certificates · 2026','Skills Development Academy','Effective Prompting Fundamentals, Certified AI Prompting Specialist, AI Content Creation for Productivity and Advanced Prompting Strategies.']
 ].map(([date,name,desc])=>'<div><small class="mono">'+date+'</small><h3>'+name+'</h3><p>'+desc+'</p></div>').join('')+résumé+'</div></section>';
const contact='<form id="enquiry"><label>Name<input name="name" maxlength="80" autocomplete="name" required></label><label>Email<input type="email" name="email" autocomplete="email" maxlength="254" required></label><label class="wide">Message<textarea name="message" rows="5" maxlength="3000" required></textarea></label><label hidden>Website<input name="website" tabindex="-1" autocomplete="off"></label><label class="wide receipt"><input type="checkbox" name="receipt"> Email me a confirmation</label><div id="security" class="wide"></div><button class="btn primary" type="submit">Send message '+arrow+'</button><output class="wide" aria-live="polite"></output><small class="wide">Resend delivers your message and contact details to Thac. Cloudflare Turnstile checks for spam.</small></form>';
let home=get('src/home.html').replaceAll('href="#','href="/#').replaceAll('href="/#out','href="#out').replaceAll('href="/#down','href="#down')
 .replace('href="mark.svg"','href="/mark.svg"').replace('src="mark.svg"','src="/mark.svg"')
 .replace('href="style.css"','href="/style.css"').replace('src="work.js"','src="/work.js"')
 .replace('<link rel="stylesheet"','<script src="/theme.js"></script><link rel="stylesheet"')
 .replace('</head>','<link rel="stylesheet" href="/v2.css"><script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\'{"token":"088549bd265b47fcb2315bb48d3a76d0"}\'></script></head>')
 .replace('<a class="btn top"',nav+'<a class="btn top"')
 .replace(/<a class="btn" href="https:\/\/github.com\/ThacG">.*<\/a>/,résumé)
 .replace('</section>','<a class="behind mono" href="/projects/portfolio/">Behind the scenes ↗</a></section>')
 .replace('<div id="projects"></div><div id="more"></div>','<div id="projects">'+cards.slice(0,4).join('')+'</div><div id="more">'+cards.slice(4).join('')+'</div>')
 .replace('aria-label="Filter projects"></div>','aria-label="Filter projects">'+['All','Web','AI','Games'].map((x,i)=>'<button aria-pressed="'+(!i)+'">'+x+'</button>').join('')+'</div>')
 .replace('<div id="stack"></div>','<div id="stack"><div id="technologies"></div><div id="evidence" aria-live="polite"></div></div>')
 .replace('<section id="about"',timeline+'<section id="about"')
 .replace('<section id="contact"','<section class="wrap section"><div class="heading"><h2>On GitHub<span>.</span></h2><a class="btn" href="https://github.com/ThacG">ThacG '+arrow+'</a></div><div id="activity">Loading recent work…</div></section><section id="contact"')
 .replace('<div class="mono">Contact</div>','<div><div class="mono">Contact</div>')
 .replace('</section>\n</main>','</div>'+contact+'</section>\n</main>')
 .replace(/<dialog.*<\/dialog>/,palette)
 .replace('© Thac','© Thac · V2').replace('<a href="https://github.com/ThacG">GitHub','<button class="terminal">›_ Terminal</button><a href="https://github.com/ThacG">GitHub');
function meta(html,title,desc,url,img='share.jpg'){
 return html.replace(/<title>.*<\/title>/,'<title>'+title+'</title>').replace(/<meta name="description".*>/,'<meta name="description" content="'+desc+'"><link rel="canonical" href="'+base+url+'"><meta property="og:type" content="website"><meta property="og:url" content="'+base+url+'"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+desc+'"><meta property="og:image" content="'+base+'/media/'+img+'"><meta name="twitter:card" content="summary_large_image">');
}
write('dist/index.html',meta(home,'Thac — Software Developer in Singapore','Web apps, AI tools and multiplayer games by Thac. Explore live demos, source code and engineering decisions.','/'));
const shell=home.replace(/<main>[\s\S]*?<\/main>/,'<main class="wrap study">BODY</main>').replace('href="/#work">Skip to projects','href="#case">Skip to case study').replace('<script defer src="sculpture.js"></script>','<script defer src="/demos.js"></script>');
const code=get('dist/demos.js');
projects.forEach((p,i)=>{
 const [slug,metric,title,a,b,c,decision,action,img]=notes[i],next=(i+1)%projects.length;
 const steps=[a,b,c].map((x,j)=>'<button aria-pressed="'+(j===0)+'" data-note="'+x.split('|')[1]+'"><small>0'+(j+1)+'</small>'+x.split('|')[0]+'</button>').join('');
 const sample=code.split('// example '+slug+'\n')[1]?.split('// end')[0]||'';
 let body='<a class="back" href="/#work">← All projects</a><section id="case"><div class="status mono">'+p.role+'</div><h1>'+p.title+'</h1><p class="lead">'+p.summary+'</p>'+tags(p)+'<div class="actions"><a class="btn primary" href="#demo">'+(i===5||i===6?'Explore flow':'Try demo')+' ↓</a>'+(p.site?'<a class="btn" href="'+p.site+'">Live site ↗</a>':'')+(p.code?'<a class="btn" href="'+p.code+'">Source ↗</a>':'')+'</div></section>'+
 '<section id="demo" class="demo" data-id="'+slug+'"><div class="mono">'+metric+'</div><h2>'+action+'</h2><div class="sandbox"></div></section>'+
 '<section class="section split"><h2>'+title+'<span>.</span></h2><div><h3>The challenge</h3><p>'+p.problem+'</p><h3>My contribution</h3><p>'+p.solution+'</p><h3>Design decision</h3><p>'+decision+'</p></div></section>'+
 '<section id="flow" class="section"><h2>How it works<span>.</span></h2><div class="flow">'+steps+'</div><p id="explain" aria-live="polite">'+a.split('|')[1]+'</p>'+
 (sample?'<details><summary>View code from this interactive demo</summary><pre><code>'+sample.trim().replaceAll('&','&amp;').replaceAll('<','&lt;')+'</code></pre></details>':'')+'</section>'+
 '<a class="row" href="'+path(next)+'"><h3>Next · '+projects[next].title+'</h3>'+arrow+'</a>';
 mkdirSync('dist'+path(i),{recursive:true});
 write('dist'+path(i)+'index.html',meta(shell.replace('BODY',body),p.title+' — Thac',p.summary,path(i),img));
});
write('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['/',...projects.map((_,i)=>path(i))].map(p=>'<url><loc>'+base+p+'</loc></url>').join('')+'</urlset>');
write('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
