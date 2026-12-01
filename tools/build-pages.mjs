import fs from 'fs';
/* Builds the six pages in site/. Edit the text here, then run:  node tools/build-pages.mjs
   (Header, footer and repeated parts live once in this file.) */
import { fileURLToPath } from 'url';
const OUT = fileURLToPath(new URL('../site/', import.meta.url));
const IMG = 'assets/img/gallery/';
const DOVE = (c = '') => `<svg class="dove ${c}" viewBox="60 40 680 800" aria-hidden="true"><g class="w2"><path fill="#dcebf7" d="M440 470C445 380 500 300 560 250 600 215 640 190 690 165 688 200 670 225 650 240 665 245 668 255 655 270 640 290 625 300 612 312 622 322 610 345 585 358 590 375 570 395 545 405 540 430 520 460 490 480Z"/></g><path fill="#fff" d="M88 660C140 640 200 626 240 606 290 580 330 545 350 515 385 480 440 470 500 470 550 465 590 425 640 424 670 428 690 455 696 478L718 493 680 502C672 515 640 515 612 512 560 560 520 620 465 655 420 675 370 672 330 655 290 665 265 700 258 740 254 780 252 800 240 815 232 812 228 800 222 795 212 800 212 822 195 826 184 815 188 790 184 780 170 785 160 802 145 802 138 790 142 770 138 757 125 760 112 770 100 764 100 745 112 735 112 722 102 722 95 722 90 715 95 705 112 695 112 668 100 668 90 666 88 660Z"/><g class="w1"><path fill="#fff" stroke="#b9d3e8" stroke-width="5" d="M345 515C320 500 300 470 265 462 255 455 250 445 265 440 225 400 212 370 212 348 222 345 232 342 230 328 200 290 180 265 184 248 196 245 194 230 178 190 178 178 182 172 192 172 186 150 186 130 196 112 198 90 196 70 202 60 215 75 225 100 232 130 240 160 262 170 275 190 310 230 360 255 392 285 425 320 430 360 432 400 440 450 460 470 490 480 460 540 400 560 345 515Z"/></g><circle cx="650" cy="462" r="9" fill="#052c52"/></svg>`;
const PP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M6 4h4v16H6zM14 4h4v16h-4z"/><path class="i-play" d="M7 3.5v17L21 12z"/></svg>`;
const HILL = `<svg class="hill" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 190C380 20 1060 20 1450 190V410H-10Z" fill="#c9165f" stroke="#f8d35b" stroke-width="6" vector-effect="non-scaling-stroke"/></svg>`;
/* Sits on the top edge of the home page service times, so it can never cross the text */
const CAP = `<svg class="cap" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 101C380 -26 1060 -26 1450 101Z" fill="#c9165f"/><path d="M-10 99C380 -26 1060 -26 1450 99" fill="none" stroke="#f8d35b" stroke-width="6" vector-effect="non-scaling-stroke"/></svg>`;
const EMBLEM = `<svg class="emblem" viewBox="0 0 600 600" aria-hidden="true"><rect width="600" height="600" fill="#fff"/><g class="e-dome"><path fill="#035fa5" d="M84 300C130 190 210 138 278 128L286 112H318L326 128C394 138 474 190 520 300Z"/><ellipse cx="302" cy="93" rx="29" ry="23" fill="#035fa5"/></g><path fill="#d31c67" d="M0 288H70C180 200 424 200 536 288H600V600H0Z"/><path class="e-arc" pathLength="1" fill="none" stroke="#f8d35b" stroke-width="9" d="M34 352C80 170 524 170 572 352"/><g class="e-book"><path fill="#f8e7a0" stroke="#ddac5d" stroke-width="6" d="M172 345C215 335 262 342 290 356V440C255 424 190 426 136 438ZM432 345C389 335 342 342 314 356V440C349 424 414 426 470 438Z"/></g><path class="e-cross" fill="#ddac5d" stroke="#c79643" stroke-width="3" d="M275 176H329V280H436V334H329V567H275V334H168V280H275Z"/></svg>`;
const win = (x, y, w, h) => `M${x} ${y + h}V${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h}Z`;
/* Traced over assets/img/sanctuary/design.webp, whose pixels are the units here */
const small = [498, 520, 543, 566, 862, 888, 912, 937].map(x => win(x, 387, 14, 43)).join('');
const tall = [[594, 26], [649, 28], [764, 25], [822, 30]].map(([x, w]) => win(x, 374, w, 58)).join('');
const tiers = [0, 1, 2, 3, 4, 5].map(i => `M${48 - i * 9} ${489 + i * 11}H${560 + (5 - i) * 8}`).join('');
const panes = [[172, 374], [172, 406], [212, 374], [212, 404], [1244, 378], [1244, 406], [1284, 378], [1284, 406]].map(([x, y]) => `M${x} ${y}h15v11h-15Z`).join('');
const P = d => `<path class="s" pathLength="1" d="${d}"/>`;
const BLD = `<svg class="bld" viewBox="120 215 1230 480" role="img" aria-label="Line drawing of the new sanctuary that turns into the design picture: a wide gabled roof, a great central arch, side wings, steps and an amphitheatre">
<g data-g="0">${P('M0 372C180 352 300 340 420 334M1020 334C1180 340 1300 352 1406 372')}${P('M0 432C160 420 300 432 440 436M970 436C1120 440 1260 420 1406 428')}${P('M0 650C400 652 1000 654 1406 660M0 678H1406')}</g>
<g data-g="1">${P('M154 424H440L974 436L1354 428')}${P('M706 446L685 596H732L746 446M700 486H742M694 530H738M690 566H734')}${P('M606 650V622C636 600 662 590 682 588M790 650V622C770 600 748 590 730 588M606 650H790')}${P(tiers)}<path class="f" d="M706 446L685 596H732L746 446Z" fill="#f8d35b" fill-opacity=".35"/></g>
<g data-g="2"><path class="f" d="M484 346L617 306H817L966 346V434H484Z" fill="#c9165f"/><path class="f" d="M617 303H818V437H617Z" fill="#8f0f44"/><path class="f" d="M650 437V379A69 69 0 0 1 788 379V437Z" fill="#c9165f"/><path class="f" d="${small + tall}" fill="#f8d35b"/>${P('M361 370L716 267L1082 370')}${P('M361 370L376 374L716 282L1066 374L1082 370')}${P('M484 344V430M966 344V434M442 358L464 428M1000 360L980 432')}${P('M617 304V437M818 304V437')}${P('M650 437V379A69 69 0 0 1 788 379V437M662 340H776M719 310V340M690 318L662 340M748 318L776 340')}${P(small)}${P(tall)}</g>
<g data-g="3"><path class="f" d="M154 372L239 349L349 333H440V428H154ZM1324 372L1176 347L1154 335H1000V432H1324Z" fill="#2567b8" fill-opacity=".75"/>${P('M154 372L239 349L349 333H470M154 372V422M272 370V424M349 336V424')}${P('M1324 372L1176 347L1154 335H974M1324 372V426M1239 372V426M1114 350V428')}${P(panes)}</g>
<g data-g="4"><image class="f" href="assets/img/sanctuary/design.webp" width="1406" height="728"/></g></svg>`;

const NAV = [['index', 'Home'], ['about', 'About'], ['services', 'Services & Ministries'], ['gallery-events', 'Events & Gallery'], ['sanctuary', 'New Sanctuary'], ['contact', 'Contact']];
const page = (id, title, desc, body, preload = '') => fs.writeFileSync(OUT + id + '.html', `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${desc}">
  <meta name="theme-color" content="#035fa5">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${desc}">
  <meta property="og:image" content="assets/img/social.jpg">
  <link rel="icon" href="assets/img/logos/favicon.png">
  <link rel="preload" href="assets/fonts/Rokkitt-300_800.woff2" as="font" type="font/woff2" crossorigin>
${preload}  <link rel="stylesheet" href="assets/css/styles.css">
  <script>document.documentElement.classList.add('js')</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="in">
    <a class="brand" href="index.html"><img class="tck" src="assets/img/logos/tck.png" alt="Thornycroft Chapel Kyaggwe-UCU, home" width="58" height="57"><img class="ucu" src="assets/img/logos/ucu.webp" alt="Uganda Christian University" width="193" height="42"></a>
    <button class="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button>
    <nav class="nav" id="nav" aria-label="Main">
${NAV.map(([h, n]) => `      <a href="${h}.html"${h === id ? ' aria-current="page"' : ''}>${n.replace('&', '&amp;')}</a>`).join('\n')}
      <a class="live" href="https://www.youtube.com/@tckstream/live">Watch live</a>
    </nav>
  </div>
  <div class="thread" aria-hidden="true"><b></b>${DOVE()}</div>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <div>
      <div class="logos"><img src="assets/img/logos/tck.png" alt="" width="84" height="83" loading="lazy"><span class="p"><img src="assets/img/logos/ucu.webp" alt="Uganda Christian University" width="202" height="44" loading="lazy"></span></div>
      <p>Thornycroft Chapel Kyaggwe<br>Uganda Christian University, Mukono</p>
      <p>Chaplaincy offices: <a href="contact.html#bishop-tucker">Bishop Tucker Building</a></p>
    </div>
    <div>
      <h2>Sundays</h2>
      <ul><li>1st Service, 7:30 am at Nkoyoyo Hall</li><li>2nd Service, 9:30 am at Nkoyoyo Hall</li><li>Children’s &amp; Teens Church, 9:30 am at the Bishop Tucker Building</li><li><a href="services.html">See the whole week</a></li><li><a href="contact.html#directions">Directions</a></li></ul>
    </div>
    <div>
      <h2>Stay close</h2>
      <ul><li><a href="https://www.youtube.com/ThornyCroftChapel">YouTube: ThornyCroft Chapel</a></li><li><a href="https://www.youtube.com/@TCKchapel">YouTube: TCKchapel</a></li><li><a href="contact.html#email">Send us an email</a></li><li><a href="about.html#give">Giving</a></li><li><a href="sanctuary.html">The new sanctuary</a></li></ul>
    </div>
  </div>
  <div class="wrap base"><p>Thornycroft Chapel Kyaggwe, the chapel of Uganda Christian University.</p></div>
</footer>
<script src="assets/js/main.js" defer></script>
</body>
</html>
`);
const im = (n, alt, extra = '', s = '') => `<img src="${IMG}${n}${s}.webp"${s ? ` srcset="${IMG}${n}-s.webp 640w, ${IMG}${n}.webp 1280w" sizes="(max-width:960px) 90vw, 40vw"` : ''} alt="${alt}" loading="lazy" ${extra}>`;
const arch = (n, alt, i = 0) => `<div class="arch" data-r="arch" style="--i:${i}">${im(n, alt, '', '-s')}</div>`;

/* Ministries: names come from the chapel. Descriptions are drafts for ministry heads to approve. */
const ART = bg => `<svg class="art" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="300" height="400" fill="${bg}"/>${'<g fill="none" stroke="#f8d35b" stroke-width="3">' + [[40, 250, 60], [120, 190, 60], [200, 250, 60], [0, 330, 60], [80, 330, 60], [160, 330, 60], [240, 330, 60]].map(([x, y, w]) => `<path d="${win(x, y, w, 130)}"/>`).join('') + '</g><path fill="#fff" d="M144 60h12v32h26v12h-26v56h-12v-56h-26V92h26z"/>'}</svg>`;
const MIN = [
  ['children', 'Children’s Ministry', 'Children and teens meet at the Bishop Tucker Building every Sunday at 9:30 am, with songs, stories and Scripture under the trees.', im('children-circle', 'Children holding hands in a big circle on the lawn', '', '-s')],
  ['choir', 'Choir Ministry', 'Robes, drums and voices that lead the chapel in praise. If you sing or play, there is a place for you.', im('choir-robes', 'The chapel choir in purple robes outside a brick hall', '', '-s')],
  ['wardens', 'Wardens Ministry', 'The people who welcome you, find you a seat and keep every service running in good order.', im('family-hall', 'Families and children filling every seat at a Sunday service', '', '-s')],
  ['cell', 'Cell Ministry', 'Small circles that meet to pray, read the Bible and look after one another through the week.', im('circle-lawn', 'A small group sitting in a circle on the lawn', '', '-s')],
  ['alpha', 'Alpha Course', 'An open space to explore the Christian faith, ask honest questions and make friends.', im('alpha-lead', 'Students leading an Alpha session', '', '-s')],
  ['discipleship', 'Discipleship', 'Growing up in Christ together, one open Bible and one table at a time.', im('disc-study', 'Students studying open Bibles around a long table', '', '-s')],
  ['missions', 'Missions', 'Taking the good news beyond the campus gate, and giving students a way to go.', im('mission-team', 'The mission team standing on the lawn in front of a brick building', '', '-s')],
  ['regional', 'Regional & Faculty Fellowships', 'A home from home for students, gathered with others from the same part of the country or the same faculty.', ART('#c9165f')],
  ['youth', 'Youth Ministry', 'Young people meeting under the trees to pray, play and open the Bible together.', im('youth-bench', 'Young people smiling together on benches under the trees', 'style="object-position:88% 50%"', '-s')],
  ['mothers', 'Mothers’ Union & CWF', 'The Mothers’ Union and Christian Women Fellowship: women of the chapel praying, serving and raising families in faith.', im('mu-stage', 'Women of the Mothers’ Union and Christian Women Fellowship in green on stage', '', '-s')],
  ['fathers', 'Fathers’ Union', 'Men of the chapel meeting to learn, pray and strengthen their families.', im('fathers-man-talk', 'Two men on stage at the Fathers’ Union Man to Man talk', '', '-s')],
  ['camps', 'Children and Youth Camps', 'Days away for Scripture, prayer and friendship that last long after everyone goes home.', im('camp-arrive', 'Young people arriving at camp with their bags', '', '-s')]
];
const amp = s => s.replace(/&(?!amp;)/g, '&amp;'), short = n => amp(n.replace(/ Ministry| Course/, '').replace('Regional & Faculty Fellowships', 'Fellowships'));
const VID = JSON.parse(fs.readFileSync(OUT + 'data/videos.json', 'utf8'));
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const vid = v => `<a class="vid" data-yt="${v.id}" data-c="${v.category}" href="https://www.youtube.com/watch?v=${v.id}"><span class="fr"><img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="" loading="lazy" width="480" height="270"><span class="pl"><svg viewBox="0 0 20 22" aria-hidden="true"><path fill="#fff" d="M0 0l20 11L0 22z"/></svg></span></span><span><span class="t">${v.title}</span><span class="d">${[v.speaker, (([y, m, d]) => `${+d} ${MN[m - 1]} ${y}`)(v.date.split('-'))].filter(Boolean).join(', ')}</span></span></a>`;

const MAIL = 'Chaplaincy_admin@ucu.ac.ug';
/* Static week, so the timetable is readable without JavaScript */
const WEEK = `<div class="days">${[['Sunday', ['7:30 to 9:30 am|1st Service|Nkoyoyo Hall', '9:30 to 11:30 am|2nd Service|Nkoyoyo Hall', '9:30 to 11:30 am|Children’s &amp; Teens Church|Bishop Tucker Building']], ['Monday', ['1:00 pm|Lunch Hour Fellowship|UCU Chapel']], ['Tuesday', ['12:00 to 1:00 pm|Community Worship|Nkoyoyo Hall']], ['Wednesday', ['1:00 pm|Lunch Hour Fellowship|UCU Chapel']], ['Thursday', ['12:00 to 1:00 pm|Community Worship|Nkoyoyo Hall']], ['Friday', ['1:00 pm|Lunch Hour Fellowship|UCU Chapel', '7:30 pm|MUCUF Fellowship|Nkoyoyo Hall<br>Last Friday of the month']], ['Saturday', []]].map(([d, l]) => `<div class="day"><h3>${d}</h3>${l.length ? `<ul>${l.map(x => { const [t, n, v] = x.split('|'); return `<li><time>${t}</time><b>${n}</b>${v}</li>`; }).join('')}</ul>` : '<p class="none">No regular gathering</p>'}</div>`).join('')}</div>`;
const phero = (h1, lede, img, alt) => `<section class="phero">${HILL}<div class="wrap"><div><h1>${h1}</h1><p class="lede">${lede}</p></div><div class="disc"><img src="${IMG}${img}.webp" alt="${alt}" width="640" height="640" fetchpriority="high"></div></div></section>`;

const DIRS = `<div class="dirs" id="directions">
  <div class="pick"><h2>Find your way</h2>
    <div class="chips" role="group" aria-label="Choose a venue"><button type="button" aria-pressed="true" data-q="0.3570461,32.7413011">Nkoyoyo Hall</button><button type="button" aria-pressed="false" data-q="0.3547018,32.7404120">Bishop Tucker Building</button><button type="button" aria-pressed="false" data-q="0.3547018,32.7404120">UCU Chapel</button></div>
    <div class="how" data-for="0"><h3>Nkoyoyo Hall</h3><p>Both Sunday services, Community Worship and MUCUF Fellowship. The hall is on Mukono Hill, on the UCU main campus, off Bishop Tucker Road.</p><a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=0.3570461,32.7413011">Directions to Nkoyoyo Hall</a></div>
    <div class="how" id="bishop-tucker" data-for="1"><h3>Bishop Tucker Building</h3><p>The chaplaincy offices, and Children’s and Teens Church on Sundays. Come to the UCU main campus on Mukono Hill, then ask at the gate for the Bishop Tucker Building.</p><a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=Bishop+Tucker+Building+Uganda+Christian+University+Mukono">Directions to Bishop Tucker Building</a></div>
    <div class="how" data-for="2"><h3>UCU Chapel</h3><p>Lunch Hour Fellowships. Come to the UCU main campus on Mukono Hill, then ask at the gate for the chapel.</p><a class="btn" href="https://www.google.com/maps/dir/?api=1&amp;destination=Uganda+Christian+University+Mukono">Directions to UCU Chapel</a></div>
  </div>
  <iframe title="Map of the chosen venue" loading="lazy" src="https://www.openstreetmap.org/export/embed.html?bbox=32.7378,0.3544,32.7448,0.3597&amp;layer=mapnik&amp;marker=0.3570461,32.7413011" referrerpolicy="no-referrer-when-downgrade"></iframe>
</div>`;
const DESIGN = (extra) => `<img src="assets/img/sanctuary/design.webp" srcset="assets/img/sanctuary/design-s.webp 820w, assets/img/sanctuary/design.webp 1406w" sizes="(max-width:560px) 210vw, 100vw" alt="Design picture of the new sanctuary: a wide gabled roof over a great arch, with side wings, steps and an amphitheatre" width="1406" height="728" ${extra}>`;
/* ---------- Home ---------- */
const SL = [['drums', 'A choir member in purple robes smiling at the drums'], ['family', 'Families and children filling the hall on a Sunday'], ['friends', 'Three smiling teenagers with their arms around each other'], ['prayer', 'A chaplain leading prayer with a hand raised'], ['colour', 'Children covered in bright powder, cheering'], ['mu', 'Women of the Mothers’ Union and Christian Women Fellowship in green']];
const RV = [['choir-joy', 'choir-drums a', 'children-circle', 'mu-steps', 'youth-smiles', 'choir-friends', 'camp-arrive', 'prayer-hands', 'disc-group', 'marrieds-cake'], ['family-hall', 'choir-tshirts a', 'circle-trees', 'fathers-man-talk', 'disc-study', 'choir-men a', 'marrieds-group', 'youth-circle', 'children-palms', 'camp-listen', 'family-lawn', 'teens-lawn', 'mu-stage']];
const RA = { 'camp-arrive': 'Young people arriving at camp', 'camp-listen': 'Young people smiling at a camp session', 'prayer-hands': 'A chaplain and members praying with open hands', 'family-hall': 'Families filling the hall on a Sunday', 'family-lawn': 'Church members talking on the lawn', 'choir-joy': 'Choir members laughing', 'choir-drums': 'A choir drummer in purple robes', 'alpha-laugh': 'Students laughing', 'mu-steps': 'Mothers’ Union and CWF on the chapel steps', 'youth-smiles': 'Young people smiling', 'youth-circle': 'Youth meeting under the trees', 'teens-lawn': 'Teens on the lawn', 'children-palms': 'Children waving palm branches', 'children-circle': 'Children holding hands in a circle', 'mu-stage': 'Mothers’ Union and CWF singing on stage', 'choir-friends': 'Choir friends dressed for a concert', 'alpha-read': 'A student reading', 'disc-group': 'A discipleship group outdoors', 'marrieds-cake': 'Couples cutting a cake', 'alpha-crowd': 'A full Alpha gathering', 'choir-tshirts': 'Choir in Sing for Joy shirts', 'circle-trees': 'Small group under trees', 'fathers-man-talk': 'Man to Man talk at the Fathers’ Union', 'disc-study': 'Bible study table', 'choir-men': 'Men of the choir', 'marrieds-group': 'Couples at the marrieds retreat' };
page('index', 'Thornycroft Chapel Kyaggwe | Uganda Christian University', 'Worship with Thornycroft Chapel Kyaggwe at Uganda Christian University, Mukono. Service times, ministries, sermons and the new sanctuary.', `
<section class="hero">
  <div class="wrap in">
    <div>
      <h1><span>Thornycroft</span><span>Chapel</span><span class="k">Kyaggwe, UCU</span></h1>
      <p class="vis">A mature Christ-centered community equipped to transform society.</p>
      <div class="btns"><a class="btn gold" href="#week">Join us this week</a><a class="btn line" href="gallery-events.html#watch">Watch a message</a></div>
    </div>
    <div class="rose">
      <svg class="ringtext" viewBox="0 0 600 600" aria-hidden="true"><defs><path id="rp" d="M300 300m-274 0a274 274 0 1 1 548 0a274 274 0 1 1-548 0"/></defs><text><textPath href="#rp" textLength="1700">Pastoral care <tspan class="g">✝</tspan> Evangelism <tspan class="g">✝</tspan> Discipleship <tspan class="g">✝</tspan> Pastoral care <tspan class="g">✝</tspan> Evangelism <tspan class="g">✝</tspan> Discipleship <tspan class="g">✝</tspan></textPath></text></svg>
      <div class="pane">${SL.map(([n, a], i) => `<img class="slide${i ? '' : ' on'}" ${i ? `data-src="assets/img/hero/${n}.webp"` : `src="assets/img/hero/${n}.webp" srcset="assets/img/hero/${n}-s.webp 720w, assets/img/hero/${n}.webp 1000w" sizes="(max-width:560px) 100vw, 1000px" fetchpriority="high"`} alt="${a}">`).join('')}${EMBLEM}</div>
      ${DOVE()}
      <button class="hold pp" type="button" aria-label="Pause">${PP}</button>
    </div>
  </div>
  <div class="next">${CAP}<div class="wrap">
    <div class="times"><span class="lab">Sunday services</span><ul><li><b>7:30 am</b> 1st Service, Nkoyoyo Hall</li><li><b>9:30 am</b> 2nd Service, Nkoyoyo Hall</li><li><b>9:30 am</b> Children &amp; Teens, Bishop Tucker Building</li></ul></div>
    <div class="soon"><span class="lab">Every week</span><strong>Join us</strong><span class="w"></span></div><div class="count"></div></div></div>
</section>

<section class="news" aria-labelledby="news-h" hidden><div class="wrap"><h2 id="news-h">Announcements</h2><ul></ul></div></section>

<section class="sec welcome"><div class="wrap">
  <div><h2 data-r>Welcome. There is room here for&nbsp;you.</h2>
    <p class="lede" data-r style="--i:1">Thornycroft Chapel ministers to university students and all God’s people. First year or final year, staff, neighbour or visitor, come as you are and stay as long as you like.</p>
    <ul data-r style="--i:2"><li>Pastoral care when life is heavy</li><li>The good news of Jesus, plainly told</li><li>Discipleship that grows with you</li></ul>
    <div class="btns plain" data-r style="--i:3"><a class="btn" href="about.html">Meet the chapel</a></div></div>
  <div class="trio">${arch('youth-smiles', 'Three young women smiling under a tree')}${arch('alpha-smile', 'A student smiling at an Alpha session', 1)}${arch('choir-joy', 'Choir members laughing together', 2)}</div>
</div></section>

<section class="sec on-blue sunday" id="sunday"><div class="wrap"><h2 data-r>This Sunday</h2>
  <div class="bells">
    <article data-r="arch"><b>7:30</b><span>to 9:30 am</span><h3>1st Service</h3><p>Nkoyoyo Hall</p></article>
    <article data-r="arch" style="--i:1"><b>9:30</b><span>to 11:30 am</span><h3>2nd Service</h3><p>Nkoyoyo Hall</p></article>
    <article data-r="arch" style="--i:2"><b>9:30</b><span>to 11:30 am</span><h3>Children &amp; Teens</h3><p>Bishop Tucker Building</p></article>
  </div>
  ${DIRS}</div></section>

<section class="sec on-sky week" id="week"><div class="wrap">
  <div class="top"><h2 data-r>Seven days, one family</h2><a class="tlink" href="services.html">Services and ministries</a></div>
  ${WEEK}
</div></section>

<section class="river" aria-label="Photos of chapel life">${RV.map(r => `<div class="row">${r.map(x => { const [n, a] = x.split(' '); return `<img${a ? ' class="a"' : ''} src="${IMG}${n}-s.webp" alt="${RA[n]}" loading="lazy">`; }).join('')}</div>`).join('')}</section>

<section class="sec ministries"><div class="wrap">
  <h2 data-r>Twelve doors in</h2>
  <div class="arcade">${MIN.map(([id, n, d, m], i) => `<a class="door${id === 'regional' ? ' m' : ''}" href="services.html#${id}">${m.replace(/alt="[^"]*"/, 'alt=""')}<span class="nm">${short(n)}</span><span class="tx" aria-hidden="true"><b>${amp(n)}</b>${d}</span></a>`).join('')}</div>
</div></section>

<section class="sec on-night watch"><div class="wrap">
  <h2 data-r>Latest from the chapel</h2>
  <div class="grid"><div class="main">${vid(VID[0])}</div><div class="side">${VID.slice(1, 5).map(vid).join('')}</div></div>
  <div class="btns"><a class="btn gold" href="gallery-events.html#watch">All videos</a></div>
</div></section>

<section class="sec on-sky motion"><div class="wrap">
  <div class="top"><h2 data-r>The chapel, moving</h2><button class="pz pp" type="button" aria-label="Pause videos">${PP}</button></div>
  <div class="reels">${[['youth-lawn', 'Youth on the lawn', 'services.html#youth'], ['choir-praise', 'Choir in praise', 'services.html#choir'], ['alpha-reel', 'Alpha in full voice', 'services.html#alpha']].map(([v, n, h]) => `<a href="${h}"><span class="arch"><video muted loop playsinline preload="none" data-poster="assets/video/${v}.webp" aria-label="${n}, silent clip"><source src="assets/video/${v}.mp4" type="video/mp4"></video></span><span class="cap">${n}</span></a>`).join('')}</div>
</div></section>

<section class="vista" data-par>${DESIGN('loading="lazy"')}
  <div class="wrap"><h2 data-r>A sanctuary is rising</h2><p data-r style="--i:1">A new home for worship on the main campus, for 1,000 people at a time.</p><div class="btns"><a class="btn gold" href="sanctuary.html">See the new sanctuary</a></div></div>
</section>`, `  <link rel="preload" as="image" href="assets/img/hero/drums.webp" imagesrcset="assets/img/hero/drums-s.webp 720w, assets/img/hero/drums.webp 1000w" imagesizes="(max-width:560px) 100vw, 1000px">\n`);

/* ---------- About ---------- */
const LEAD = [['PS', 'Rev. Canon Eng. Paul W. Ssembiro', 'University Chaplain', 'Main Campus'], ['MM', 'Rev. Misuseera Mukaddeayigga', 'Assistant Chaplain', 'Main Campus'], ['CO', 'Rev. Caroline Adul Ogweng', 'Assistant Chaplain', 'Kampala Campus'], ['FO', 'Rev. Francis Osire', 'Assistant Chaplain', 'School of Medicine &amp; Dentistry'], ['FS', 'Rev. Dr. Feta Simon', 'Assistant Chaplain', '']];
const LEADS = `<ul class="lead">${LEAD.map(([m, n, r, p]) => `<li><span class="mono" aria-hidden="true">${m}</span><h3>${n}</h3><span>${r}${p ? `<br>${p}` : ''}</span></li>`).join('')}</ul>`;
/* Giving details: copied from the chapel's Giving Options card, 29 Nov 2026 */
const MERCHANT = '1171957', ACCOUNT = '1006 201 407 296';
const GIVE = `<section class="sec on-magenta give" id="give"><div class="wrap">
  <h2 data-r>Giving</h2><p class="lede">Two ways to support the work of the chapel.</p>
  <div class="gives">
    <article class="gv"><h3>Airtel Pay</h3><p>Dial <a class="tlink" href="tel:*185*9%23">*185*9#</a> on your Airtel line and use this merchant code.</p>
      <p class="digits" aria-label="Merchant code ${MERCHANT}">${[...MERCHANT].map(d => `<span aria-hidden="true">${d}</span>`).join('')}</p>
      <div class="btns plain"><button class="btn line" type="button" data-copy="${MERCHANT}">Copy code</button></div></article>
    <article class="gv"><h3>Equity Bank</h3><p>Account name<br><b>Thornycroft Chapel Kyaggwe UCU</b></p>
      <p class="acct"><span class="vh">Account number </span>${ACCOUNT}</p>
      <div class="btns plain"><button class="btn line" type="button" data-copy="${ACCOUNT.replace(/ /g, '')}">Copy account number</button></div></article>
  </div></div></section>`;
page('about', 'About | Thornycroft Chapel Kyaggwe', 'The vision, mission and chaplaincy team of Thornycroft Chapel Kyaggwe at Uganda Christian University.', `
${phero('Who we are', 'The worshipping community of Uganda Christian University, for students and all God’s people.', 'teens-chapel', 'A service inside the vaulted brick chapel, light falling through tall arched windows')}
<section class="sec on-night creed"><div class="wrap">
  <div><h2>Our vision</h2><p>A mature Christ-Centered Community equipped to transform society.</p></div>
  <div><h2>Our mission</h2><p>To minister to university students and all God’s people through pastoral care, evangelism, and discipleship.</p></div>
</div></section>
<section class="sec on-blue values" id="values"><div class="wrap"><h2 data-r>Our core values</h2><ul>${['Christ-Centeredness', 'Diligence', 'Integrity', 'Servanthood', 'Stewardship', 'Christian Love'].map((v, i) => `<li data-r style="--i:${i}">${v}</li>`).join('')}</ul></div></section>
<section class="sec"><div class="wrap"><div class="strands">
  <article>${arch('prayer-raise', 'A chaplain leading prayer with a hand raised')}<h3>Pastoral care</h3><p>Chaplains who listen, pray and walk with you. Write to us, or come to the chaplaincy offices in the Bishop Tucker Building.</p></article>
  <article>${arch('alpha-host', 'Students hosting an Alpha session', 1)}<h3>Evangelism</h3><p>Sharing the good news on campus and beyond it, through Alpha, missions and everyday friendship.</p></article>
  <article>${arch('disc-read', 'Students reading the Bible together', 2)}<h3>Discipleship</h3><p>Learning to follow Jesus together, in cells, around tables and over open Bibles.</p></article>
</div></div></section>
<section class="sec on-sky" id="leadership"><div class="wrap"><h2 data-r>Your chaplains</h2><p class="lede" style="margin-top:20px">The chaplaincy offices are in the Bishop Tucker Building, on the main campus in Mukono. <a class="tlink" href="contact.html#bishop-tucker">Get directions</a></p>${LEADS}</div></section>
<section class="sec"><div class="wrap expect">
  <div class="trio">${arch('choir-men', 'Choir members in purple robes')}${arch('alpha-read', 'A student reading at a chapel gathering', 1)}${arch('family-greet', 'Church members greeting one another outside', 2)}</div>
  <div><h2 data-r>Your first Sunday</h2><dl>
    <dt>Pick a service</dt><dd>The first runs 7:30 am to 9:30 am and the second 9:30 am to 11:30 am, both at Nkoyoyo Hall.</dd>
    <dt>Bring the children</dt><dd>Children’s and Teens Church meets at the Bishop Tucker Building, 9:30 am to 11:30 am.</dd>
    <dt>Come back on Tuesday</dt><dd>Community Worship is every Tuesday and Thursday, 12:00 pm to 1:00 pm at Nkoyoyo Hall.</dd></dl>
    <div class="btns plain"><a class="btn" href="contact.html">Find us</a></div></div>
</div></section>
${GIVE}`);

/* ---------- Services ---------- */
page('services', 'Services & Ministries | Thornycroft Chapel Kyaggwe'.replace('&', '&amp;'), 'Sunday services, community worship, lunch hour fellowships and the ministries of Thornycroft Chapel Kyaggwe.', `
${phero('Worship and belong', 'Sunday services, midweek worship and twelve ministries with room for one more.', 'choir-robes', 'The chapel choir in purple robes')}
<section class="sec on-sky week" id="week"><div class="wrap"><div class="top"><h2>The week</h2></div>${WEEK}</div></section>
<section class="sec" id="ministries"><div class="wrap"><h2 data-r>Find your ministry</h2>
  <div class="mins">${MIN.map(([id, n, d, m], i) => `<article class="min" id="${id}"><div class="arch" data-r="arch" style="--i:${i % 4}">${m}</div><h3>${amp(n)}</h3><p>${d}</p></article>`).join('')}</div></div></section>
<section class="sec kids"><div class="wrap">
  <div><h2 data-r>Let the children come</h2><p class="lede" data-r style="--i:1">Every Sunday from 9:30 to 11:30 am, children and teens have a church of their own: singing, story time and big circles on the grass.</p><div class="btns"><a class="btn" href="contact.html#bishop-tucker">Find the Bishop Tucker Building</a><a class="btn line" href="gallery-events.html#gallery">More photos</a></div></div>
  <div class="trio">${arch('children-story', 'A teacher telling a story to seated children')}${arch('children-circle', 'Children holding hands in a circle on the lawn', 1)}${arch('children-palms', 'Children raising palm branches', 2)}</div>
  <div class="wide" data-r>${im('children-colour', 'Children covered in bright powder, cheering')}</div>
</div></section>
<section class="sec on-night"><div class="wrap"><h2 data-r>Fellowships and retreats</h2>
  <div class="gather">
    <article id="teens">${im('teens-lawn', 'Teens laughing together on the lawn')}<div><h3>Teens Service</h3><p>Children’s and Teens Church, every Sunday from 9:30 to 11:30 am at the Bishop Tucker Building.</p></div></article>
    <article>${im('marrieds-cake', 'Couples cutting a cake together at the marrieds retreat')}<div><h3>Marrieds Retreat</h3><p>Time away for couples to rest, learn and celebrate together.</p></div></article>
    <article>${im('prayer-raise', 'A chaplain leading prayer in the hall')}<div><h3>Lunch Hour Fellowships</h3><p>Every Monday, Wednesday and Friday at 1:00 pm in the UCU Chapel.</p></div></article>
    <article>${im('choir-tshirts', 'Young people in bright Sing for Joy shirts, laughing together on stage', 'style="object-position:50% 62%"')}<div><h3>MUCUF Fellowship</h3><p>Students fill Nkoyoyo Hall on the last Friday of every month at 7:30 pm.</p></div></article>
  </div>
  <div class="btns"><a class="btn gold" href="contact.html">Ask about joining</a></div></div></section>`);

/* ---------- Events and gallery ---------- */
const PICS = [['choir-robes', 'Choir', 'The choir in robes'], ['alpha-laugh', 'Alpha', 'Laughter at an Alpha session'], ['choir-drums', 'Choir', 'Keeping time on the drums'], ['mu-steps', 'Mothers’ Union & CWF', 'On the chapel steps'], ['camp-arrive', 'Children and Youth Camps', 'Bags packed for camp'], ['family-hall', 'Family at church', 'Families on a Sunday'], ['teens-lawn', 'Teens', 'Teens on the lawn'], ['youth-smiles', 'Youth', 'Friends under the trees'], ['prayer-hands', 'Prayer', 'Open hands'], ['camp-listen', 'Children and Youth Camps', 'A session at camp'], ['prayer-raise', 'Prayer', 'Leading in prayer'], ['children-slide', 'Children', 'Play time on the slide'], ['mission-team', 'Missions', 'The mission team'], ['marrieds-cake', 'Marrieds Retreat', 'Couples cutting the cake'], ['choir-joy', 'Choir', 'Sing for Joy'], ['teens-chapel', 'Teens', 'Teens service in the chapel'], ['mu-book', 'Mothers’ Union & CWF', 'Reading together in the service'], ['choir-keys', 'Choir', 'At the keyboard'], ['youth-bible', 'Youth', 'An open Bible'], ['disc-study', 'Discipleship', 'Around the study table'], ['alpha-read', 'Alpha', 'A student reading'], ['fathers-man-talk', 'Fathers’ Union', 'Man to Man talk'], ['fathers-notes', 'Fathers’ Union', 'Taking notes at the Fathers’ Union'], ['choir-tshirts', 'Choir', 'Choir members at a Sing for Joy event'], ['circle-trees', 'Small groups', 'Under the trees'], ['choir-drumkit', 'Choir', 'Behind the drum kit'], ['youth-certs', 'Youth', 'Certificates on the steps'], ['children-circle', 'Children', 'One big circle'], ['children-colour', 'Children', 'Colour and joy'], ['children-palms', 'Children', 'Palm branches in the air'], ['family-lawn', 'Family at church', 'Together on the lawn'], ['camp-notes', 'Children and Youth Camps', 'Writing it down'], ['children-read', 'Children', 'Reading in the sun'], ['mu-line', 'Mothers’ Union & CWF', 'Singing in the hall'], ['prayer-quiet', 'Prayer', 'A quiet moment'], ['alpha-lead', 'Alpha', 'Leading from the front'], ['choir-stage', 'Choir', 'On stage'], ['disc-group', 'Discipleship', 'A discipleship group'], ['chapel-interior', 'Chapel', 'Inside the chapel'], ['teens-friends', 'Teens', 'Three friends'], ['youth-circle', 'Youth', 'A circle under the trees'], ['mu-stage', 'Mothers’ Union & CWF', 'On stage together'], ['children-story', 'Children', 'Story time'], ['children-cake', 'Children', 'Cutting the cake with the children'], ['children-lawn', 'Children', 'Gathered on the mats'], ['chapel-prayer', 'Prayer', 'Heads bowed in the chapel'], ['prayer-word', 'Prayer', 'Praying for the church'], ['youth-night', 'Youth', 'An evening together'], ['children-group', 'Children', 'A small group with a question'], ['children-teach', 'Children', 'A lesson in the garden'], ['alpha-family', 'Alpha', 'The Alpha family'], ['marrieds-group', 'Marrieds Retreat', 'Together at the retreat'], ['alpha-friends', 'Alpha', 'Friends at Alpha'], ['choir-men', 'Choir', 'Men of the choir'], ['fathers-tent', 'Fathers’ Union', 'A Fathers’ Union gathering'], ['family-greet', 'Family at church', 'A warm greeting'], ['camp-hall', 'Children and Youth Camps', 'Listening in the hall'], ['children-chairs', 'Children', 'A lesson on the lawn'], ['teens-circle', 'Teens', 'Seated in a circle'], ['circle-lawn', 'Small groups', 'A cell on the lawn'], ['alpha-group', 'Alpha', 'On their feet'], ['disc-read', 'Discipleship', 'Reading together'], ['choir-friends', 'Choir', 'Dressed for the concert'], ['circle-slope', 'Small groups', 'Meeting in the garden'], ['marrieds-clap', 'Marrieds Retreat', 'Celebrating together'], ['alpha-crowd', 'Alpha', 'A full house']];
page('gallery-events', 'Events &amp; Gallery | Thornycroft Chapel Kyaggwe', 'Upcoming gatherings, sermon and worship videos, and photos from Thornycroft Chapel Kyaggwe.', `
${phero('See it, then come', 'What is coming up, what you missed, and the faces that make the chapel.', 'choir-joy', 'Choir members laughing together')}
<section class="sec" id="events"><div class="wrap"><h2 data-r>Coming up</h2><ul class="up"><li><div></div><div><h3>Every week at the chapel</h3><a class="tlink" href="services.html#week">See the weekly programme</a></div></li></ul></div></section>
<section class="sec on-night" id="watch"><div class="wrap"><h2 data-r>Watch</h2><div class="chips" id="vchips" role="group" aria-label="Filter videos"></div><div class="vgrid">${VID.map(vid).join('')}</div><div class="btns"><a class="btn gold" href="https://www.youtube.com/ThornyCroftChapel">Visit the YouTube channel</a></div></div></section>
<section class="sec" id="gallery"><div class="wrap"><h2 data-r>Gallery</h2><div class="chips" id="pchips" role="group" aria-label="Filter photos"></div>
  <div class="pics">${PICS.map(([n, c, a]) => `<button type="button" data-c="${c.replace('&', '&amp;')}"><img src="${IMG}${n}-s.webp" alt="${a}" loading="lazy"></button>`).join('')}</div></div></section>
<dialog class="lb" aria-label="Photo viewer"><img alt=""><p aria-live="polite"></p><button class="x" aria-label="Close"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M4 4l16 16M20 4L4 20"/></svg></button><button class="pv" aria-label="Previous photo"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M15 4l-8 8 8 8"/></svg></button><button class="nx" aria-label="Next photo"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3"><path d="M9 4l8 8-8 8"/></svg></button></dialog>`);

/* ---------- Sanctuary ---------- */
page('sanctuary', 'The New Sanctuary | Thornycroft Chapel Kyaggwe', 'The new Thornycroft Chapel sanctuary at Uganda Christian University: the vision, the phases and how to stand with the project.', `
<section class="vista top" data-par>${DESIGN('fetchpriority="high"')}
  <div class="wrap"><h1>The new sanctuary</h1><p>A permanent home for worship at the heart of Uganda Christian University.</p></div>
</section>
<section class="build"><div class="wrap">
  <div class="stage"><div>${BLD}<p>Drawn from the design picture of the new sanctuary.</p></div></div>
  <div class="steps">
    <div class="step"><div><h2>It began as a vision</h2><p>A permanent chapel has long been part of who the university wants to be: a campus with a sanctuary at its centre.</p></div></div>
    <div class="step"><div><h2>A stone was laid</h2><p>In August 2025 the Archbishop of the Church of Uganda, the Most Rev. Dr. Stephen Samuel Kaziimba Mugalu, led the groundbreaking on the main campus in Mukono, with Vice Chancellor Prof. Aaron Mushengyezi.</p></div></div>
    <div class="step"><div><h2>Phase one: the sanctuary</h2><p>Walls for 1,000 worshippers, in a space planned to host up to five services. Phase one is projected to cost UGX 3.5 billion.</p></div></div>
    <div class="step"><div><h2>Phase two: room to grow</h2><p>A children’s chapel, a youth centre, clergy offices, counselling rooms and a boardroom.</p></div></div>
    <div class="step"><div><h2>The house on the hill</h2><p>Broad steps, an open amphitheatre and a great arch. The site was chosen so that the cross can be seen as you enter the university gate.</p></div></div>
  </div>
</div></section>
<section class="sec seats"><div class="wrap">
  <div><p class="big">1,000</p><h2 style="font-size:2.6rem">seats, each one a person</h2><p class="lede">Every dot is a place in the new sanctuary. Run your finger along a pew and think of who might sit there.</p></div>
  <canvas role="img" aria-label="One thousand dots arranged in curved pews facing a cross"></canvas>
</div></section>
<section class="sec on-sky"><div class="wrap"><h2 data-r>What phase two adds</h2><ul class="rooms">${['Children’s chapel', 'Youth centre', 'Clergy offices', 'Counselling rooms', 'Boardroom'].map(x => `<li data-r>${x}</li>`).join('')}</ul></div></section>
<section class="sec on-magenta"><div class="wrap fund">
  <div><blockquote class="quote">“This chapel will not only serve UCU students and staff but will also stand as a beacon of faith for generations to come.”</blockquote><p>Archbishop Stephen Kaziimba Mugalu, at the launch</p></div>
  <div><div class="meter"><div class="bar"><i></i></div><dl><div><dt>UGX 600 million</dt><dd>approved by the University Council to start the work</dd></div><div><dt>UGX 3.5 billion</dt><dd>projected cost of phase one</dd></div></dl></div></div>
</div></section>
<section class="sec on-night"><div class="wrap fund">
  <div>${vid(VID.find(v => v.id === 'vBv9ZL0nY9g'))}</div>
  <div><h2 data-r>Stand with us</h2><p class="lede" style="margin-top:22px">The launch called on Ugandans to join hands in support. To pray, give or ask how the work is going, write to the chaplaincy.</p><div class="btns"><a class="btn gold" href="mailto:${MAIL}?subject=The%20new%20sanctuary">Send an email</a><a class="btn line" href="about.html#give">Giving options</a></div></div>
</div></section>
<section style="padding-block:34px"><div class="wrap"><p class="src">Project figures are from <a href="https://standard.ucu.ac.ug/ucu-laucnches-construction-of-new-chapel/">The Standard, UCU, August 2025</a>. Construction was expected to begin after the October handover and finish within two years.</p></div></section>`);

/* ---------- Contact ---------- */
page('contact', 'Contact | Thornycroft Chapel Kyaggwe', 'Email or find Thornycroft Chapel Kyaggwe at Uganda Christian University, Mukono.', `
${phero('Come and say hello', 'Send us an email, visit the chaplaincy offices, or walk in on Sunday.', 'circle-trees', 'A group in conversation under the trees on campus')}
<section class="sec" id="email"><div class="wrap"><h2 data-r>Send us an email</h2>
  <p class="lede" style="margin-top:20px">Ask a question, share a prayer request or find your ministry.</p>
  <a class="mailbig" href="mailto:${MAIL}">${MAIL.replace('_', '_<wbr>').replace('@', '<wbr>@')}</a>
  <div class="btns plain"><a class="btn" href="mailto:${MAIL}?subject=A%20question%20for%20the%20chapel">Ask a question</a><a class="btn line" href="mailto:${MAIL}?subject=Prayer%20request">Ask for prayer</a><a class="btn line" href="mailto:${MAIL}?subject=Joining%20a%20ministry">Join a ministry</a><button class="btn line" type="button" data-copy="${MAIL}">Copy address</button></div></div></section>
<section class="sec on-sky"><div class="wrap">${DIRS}</div></section>
<section class="sec"><div class="wrap ways"><div><h2>Chaplaincy offices</h2><p class="lede" style="margin-top:20px">Find the chaplaincy offices in the Bishop Tucker Building, on the UCU main campus in Mukono. <a class="tlink" href="#bishop-tucker">Get directions</a></p></div><div><h2>Sundays</h2><p class="lede" style="margin-top:20px">1st Service 7:30 am and 2nd Service 9:30 am, both at Nkoyoyo Hall. Children’s and Teens Church 9:30 am at the Bishop Tucker Building.</p></div><div><h2>Online</h2><p class="lede" style="margin-top:20px">Watch on YouTube at <a class="tlink" href="https://www.youtube.com/ThornyCroftChapel">ThornyCroft Chapel</a> and <a class="tlink" href="https://www.youtube.com/@TCKchapel">TCKchapel</a>.</p></div></div></section>`);
console.log('ok');
