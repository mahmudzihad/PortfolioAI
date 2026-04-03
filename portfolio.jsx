import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════
   CONFIG  —  Replace with your actual Google Drive links
   ═══════════════════════════════════════════════════════ */
const PROFILE_IMG = ""; // https://drive.google.com/file/d/12Nxy6Vp7q-tPRzOlxWX9x7dBniHQwU3P/view?usp=drive_link
const CERT_IMGS   = []; // ["https://drive.google.com/file/d/1GgrXMLmMrKgEtSLBYYiN1QLif9vueGgN/view?usp=drive_link","https://drive.google.com/file/d/1hllpNPt5mmGW0Ffi7VdaDW5Jz_rm6Ycb/view?usp=drive_link", "https://drive.google.com/file/d/1p0OCBb2zsthVTV9ypZBw0_tZiAxUqgwl/view?usp=drive_link", "https://drive.google.com/file/d/1MUB1pvSv661sTssPKk_we1fkzRxaLMpV/view?usp=drive_link", "https://drive.google.com/file/d/13wU3uB6CB7T5aT4zyrXCNUToBShMx9Su/view?usp=drive_link", "https://drive.google.com/file/d/1K-qabYdUsfth_DaL_Vb0IckAwD-RX6pZ/view?usp=drive_link", "https://drive.google.com/file/d/1Q1X9GLo5GRfzyw5A8vtnmWLKM8uJd8BU/view?usp=drive_link", "https://drive.google.com/file/d/17BVaOfbT9uey11gUSj1pfxH58JoNINm1/view?usp=drive_link"]
const DESIGN_IMGS = []; // ["https://drive.google.com/file/d/1GRs-Feuz9ASEGR4RkMQENwcxkVtkenjO/view?usp=drive_link","https://drive.google.com/file/d/1mV2rtrRtp_PglIZ13rs9x4bjWmbBLhTn/view?usp=drive_link", "https://drive.google.com/file/d/1f-Dl5pBer77BjvQeFhl_kVE_Cub3hw9F/view?usp=drive_link"]
const CV_URL      = ""; // https://drive.google.com/file/d/1xCEBC759XmVae7zffrzrdEAamVbQeKOq/view?usp=drive_link
const ADMIN_PASS  = "MRZ@2026"; // change before deploying

/* ═══════════ STATIC DATA ═══════════ */
const CERTS = [
  {ne:"Aspire Leaders Program",       nb:"অ্যাসপায়ার লিডার্স প্রোগ্রাম",    org:"Harvard Business School / Aspire Institute", tag:"Leadership"},
  {ne:"Effective Presentations",      nb:"কার্যকর উপস্থাপনা",                 org:"HP Life",                                    tag:"Communication"},
  {ne:"Introduction to AI",           nb:"কৃত্রিম বুদ্ধিমত্তার পরিচয়",       org:"Microsoft",                                  tag:"Technology"},
];

const SKLS = {
  en:[
    {cat:"Technical",       icon:"⚙️", items:["C Programming","Python ","Arduino","PSpice","ROS (Basic)","MS Excel"]},
    {cat:"Design & Content",icon:"🎨", items:["Graphic Design"]},
    {cat:"Soft Skills",     icon:"🧠", items:["Leadership","Public Speaking","Written Communication","Critical Thinking","Team Collaboration"]},
    {cat:"Languages",       icon:"🌐", items:["Bengali (Native)","English (Professional)"]},
  ],
  bn:[
    {cat:"প্রযুক্তিগত",      icon:"⚙️", items:["C প্রোগ্রামিং","পাইথন ","আরডুইনো","PSpice","ROS (বেসিক)","MS Excel"]},
    {cat:"ডিজাইন ও কন্টেন্ট",icon:"🎨", items:["গ্রাফিক ডিজাইন"]},
    {cat:"সফট স্কিলস",      icon:"🧠", items:["নেতৃত্ব","পাবলিক স্পিকিং","লিখিত যোগাযোগ","সমালোচনামূলক চিন্তা","দলগত কাজ"]},
    {cat:"ভাষা",             icon:"🌐", items:["বাংলা (মাতৃভাষা)","ইংরেজি (পেশাদার)"]},
  ],
};

const HOBS = [
  {icon:"🚴",en:"Cycling",    bn:"সাইক্লিং",   de:"Exploring new roads & staying active",   db:"নতুন পথ আবিষ্কার ও সক্রিয় থাকা"},
  {icon:"✈️",en:"Travelling", bn:"ভ্রমণ",       de:"Discovering places & cultures",           db:"নতুন জায়গা ও সংস্কৃতি আবিষ্কার"},
  {icon:"🌿",en:"Outdooring", bn:"আউটডোর",     de:"Nature, fresh air & open spaces",         db:"প্রকৃতি ও খোলা আকাশ"},
  {icon:"🎵",en:"Singing",    bn:"গান গাওয়া",  de:"Music as creative expression",            db:"সৃজনশীল প্রকাশের মাধ্যম"},
];

const EXPS = [
  {org:"Bangladesh Space Research Society (BSRS)", icon:"🚀",
   re:"Publication Executive", rb:"পাবলিকেশন এক্সিকিউটিভ", p:"Jul 2025 – Present",
   de:"Lead rulebook development for Bangladesh Space Olympiad, Space Camp Dhaka & National Astro Carnival. Manage content for 20,000+ learners and coordinate cross-team publication workflows.",
   db:"Bangladesh Space Olympiad ও Space Camp Dhaka-র রুলবুক তৈরি করছি। ২০,০০০+ শিক্ষার্থীর জন্য কন্টেন্ট সম্পাদনার নেতৃত্ব দিচ্ছি।"},
  {org:"Interactive Cares", icon:"💡",
   re:"Brand Representative", rb:"ব্র্যান্ড রিপ্রেজেন্টেটিভ", p:"Sep 2025 – Present",
   de:"Promote EdTech programs through digital campaigns and university networks. Represent the brand at campus events.",
   db:"ডিজিটাল ক্যাম্পেইনের মাধ্যমে EdTech প্রোগ্রাম প্রচার ও ক্যাম্পাস ইভেন্টে ব্র্যান্ড প্রতিনিধিত্ব করছি।"},
  {org:"Dreams of Bangladesh (Robotics)", icon:"🤖",
   re:"Team Member", rb:"টিম মেম্বার", p:"Dec 2025 – Present",
   de:"Implement navigation logic, sensor handling, and control algorithms for an autonomous rover using ROS and embedded programming.",
   db:"ROS ব্যবহার করে স্বায়ত্তশাসিত রোভারের নেভিগেশন লজিক ও কন্ট্রোল অ্যালগরিদম বাস্তবায়ন করছি।"},
  {org:"Phitron", icon:"💻",
   re:"Campus Ambassador", rb:"ক্যাম্পাস অ্যাম্বাসেডর", p:"Dec 2025 – Present",
   de:"Represent programming education platform on campus. Support new learner onboarding and community growth.",
   db:"প্রোগ্রামিং শিক্ষা প্ল্যাটফর্ম প্রতিনিধিত্ব ও শিক্ষার্থীদের অনবোর্ডিংয়ে সহায়তা করছি।"},
  {org:"InfoGram", icon:"📊",
   re:"Campus Ambassador", rb:"ক্যাম্পাস অ্যাম্বাসেডর", p:"Mar 2026 – Present",
   de:"Advocate for platform tools within the university ecosystem through digital and in-person engagement.",
   db:"বিশ্ববিদ্যালয়ে ডিজিটাল ও সরাসরি যোগাযোগে প্ল্যাটফর্মের সরঞ্জাম সম্পর্কে সচেতনতা তৈরি করছি।"},
  {org:"IEEE Bangladesh Section", icon:"⚡",
   re:"Campus Ambassador", rb:"ক্যাম্পাস অ্যাম্বাসেডর", p:"Aug – Dec 2025",
   de:"Strengthened IEEE's academic presence on campus. Facilitated event promotions and student membership drives.",
   db:"IEEE-এর ক্যাম্পাস উপস্থিতি শক্তিশালী করেছি এবং সদস্যপদ অভিযানে সহায়তা করেছি।"},
];

const CONF = [
  {ne:"IEEE Bangladesh Section Conferences 2025",               nb:"IEEE বাংলাদেশ সেকশন কনফারেন্স ২০২৫",               re:"Volunteer",    rb:"স্বেচ্ছাসেবক"},
  {ne:"International Congress on Artificial Intelligence 2025", nb:"আন্তর্জাতিক কৃত্রিম বুদ্ধিমত্তা কংগ্রেস (ICAI) ২০২৫", re:"Participant", rb:"অংশগ্রহণকারী"},
];

const NAV_IDS = ["home","about","education","skills","experience","hobbies","projects","research","certifications","resume","testimonials","recommendations","showcase","contact","blog"];

/* ═══════════ TRANSLATIONS ═══════════ */
const TR = {
  en:{
    nav:["Home","About","Education","Skills","Experience","Hobbies","Projects","Research","Certifications","Resume","Testimonials","Recommendations","Design Showcase","Contact","Blog"],
    greet:"Hello, I'm", name:"Mahmudur Rahman Zihad",
    tag:"EEE Student  ·  Creative Designer",
    sub:"Turning Ideas into technology and visuals",
    dlCV:"Download CV", cta:"Get in Touch",
    abtT:"About Me",
    abt:"I'm a 2nd-year Electrical and Electronic Engineering student at National Institute of Textile Engineering and Research. Driven by an unwavering passion for merging technology with creative design, I actively lead national STEM publications, contribute to autonomous robotics software, and represent forward-thinking EdTech platforms across university networks. With simultaneous roles in six organizations, I bring structured thinking, strong communication, and a relentless growth mindset to every challenge. From Patuakhali to Dhaka — my journey is fuelled by curiosity, ambition, and a deep commitment to shaping Bangladesh's technological future.",
    eduT:"Education", sklT:"Skills", hobT:"Hobbies & Interests",
    prjT:"Projects",  prjTBA:"Exciting projects are in the pipeline — stay tuned!",
    resT:"Research",  resTBA:"Research in progress. Updates coming soon.",
    cerT:"Certifications", cerTBA:"Certificate images will be added shortly.",
    expT:"Experience", confT:"Conferences & Professional Exposure",
    rvT:"Resume / CV", rvS:"Download my complete resume for a full overview of my background, experience, and skills.",
    tstT:"Testimonials", tstTBA:"Academic certificates will be showcased here soon.",
    recT:"Recommendations", recS:"Worked with me or know me professionally? Leave a recommendation!",
    recNL:"Your Name", recIL:"Brief Introduction", recPL:"Position / Organization", recML:"Your Message", recBtn:"Submit Recommendation",
    dsgT:"Design Showcase", dsgTBA:"Design portfolio images coming soon.",
    conT:"Let's Connect", conS:"Have an opportunity or question? I'd love to hear from you!",
    nLbl:"Your Name", iLbl:"Brief Introduction", pLbl:"Purpose of Contact", mLbl:"Your Message",
    send:"Send Message", sending:"Sending...", sent:"Message Sent ✓",
    eBtn:"Email", cBtn:"Call",
    loc:"Dhaka, Bangladesh", ht:"Patuakhali, Bangladesh",
    blgT:"Blog", blgS:"Coming soon — thoughts on technology, design & student life.",
    inst:"Institution", prog:"Program", yloc:"Location", ht2:"Hometown", langs:"Languages", cur:"Currently",
    admT:"Admin", admPH:"Enter admin password", admLog:"Login", admOut:"Logout",
    admNone:"No pending recommendations.", admAp:"Approve", admRj:"Reject", admPnd:"Pending", admApp:"Approved",
    foot:"Designed & built by Mahmudur Rahman Zihad",
    stats:[{n:"6+",l:"Organizations"},{n:"2nd",l:"Year EEE"},{n:"3+",l:"Certifications"}],
  },
  bn:{
    nav:["হোম","সম্পর্কে","শিক্ষা","দক্ষতা","অভিজ্ঞতা","শখ","প্রজেক্ট","গবেষণা","সার্টিফিকেট","রেজুমে","প্রশংসাপত্র","রেকমেন্ডেশন","ডিজাইন শোকেস","যোগাযোগ","ব্লগ"],
    greet:"হ্যালো, আমি", name:"মাহমুদুর রহমান জিহাদ",
    tag:"ইইই শিক্ষার্থী  ·  ক্রিয়েটিভ ডিজাইনার",
    sub:"ধারণাগুলোকে প্রযুক্তি ও ভিজ্যুয়ালে রূপ দিচ্ছি",
    dlCV:"সিভি ডাউনলোড", cta:"যোগাযোগ করুন",
    abtT:"আমার সম্পর্কে",
    abt:"আমি NITER-এ ইলেকট্রিক্যাল ও ইলেকট্রনিক ইঞ্জিনিয়ারিংয়ের ২য় বর্ষের শিক্ষার্থী। প্রযুক্তি ও সৃজনশীল ডিজাইনের মেলবন্ধন ঘটানোই আমার আবেগ। রোবোটিক্স সফটওয়্যার থেকে জাতীয়স্তরের STEM প্রকাশনা — সবখানেই সক্রিয়। ছয়টি সংগঠনে একযোগে কাজের অভিজ্ঞতায় কাঠামোবদ্ধ চিন্তা ও শক্তিশালী যোগাযোগ দক্ষতা অর্জন করেছি। পটুয়াখালী থেকে ঢাকা — আমার যাত্রা কৌতূহল ও উচ্চাকাঙ্ক্ষায় পরিচালিত।",
    eduT:"শিক্ষা", sklT:"দক্ষতা", hobT:"শখ ও আগ্রহ",
    prjT:"প্রজেক্ট", prjTBA:"চমৎকার প্রজেক্ট আসছে — শীঘ্রই আপডেট হবে!",
    resT:"গবেষণা",   resTBA:"গবেষণা চলমান। শীঘ্রই আপডেট আসবে।",
    cerT:"সার্টিফিকেট", cerTBA:"সার্টিফিকেটের ছবিগুলো শীঘ্রই যুক্ত হবে।",
    expT:"অভিজ্ঞতা", confT:"সম্মেলন ও পেশাগত অভিজ্ঞতা",
    rvT:"রেজুমে / সিভি", rvS:"আমার সম্পূর্ণ রেজুমে ডাউনলোড করুন।",
    tstT:"প্রশংসাপত্র", tstTBA:"একাডেমিক সার্টিফিকেটগুলো শীঘ্রই প্রদর্শিত হবে।",
    recT:"রেকমেন্ডেশন", recS:"আমাকে পেশাগতভাবে চেনেন? রেকমেন্ডেশন দিন!",
    recNL:"আপনার নাম", recIL:"সংক্ষিপ্ত পরিচয়", recPL:"পদবী / প্রতিষ্ঠান", recML:"আপনার বার্তা", recBtn:"রেকমেন্ডেশন পাঠান",
    dsgT:"ডিজাইন শোকেস", dsgTBA:"ডিজাইন পোর্টফোলিওর ছবিগুলো শীঘ্রই আসবে।",
    conT:"যোগাযোগ করুন", conS:"কোনো সুযোগ বা প্রশ্ন? আমাকে জানান!",
    nLbl:"আপনার নাম", iLbl:"সংক্ষিপ্ত পরিচয়", pLbl:"যোগাযোগের উদ্দেশ্য", mLbl:"আপনার বার্তা",
    send:"বার্তা পাঠান", sending:"পাঠানো হচ্ছে...", sent:"পাঠানো হয়েছে ✓",
    eBtn:"ইমেইল", cBtn:"ফোন",
    loc:"ঢাকা, বাংলাদেশ", ht:"পটুয়াখালী, বাংলাদেশ",
    blgT:"ব্লগ", blgS:"শীঘ্রই আসছে — প্রযুক্তি, ডিজাইন ও ছাত্রজীবন নিয়ে ভাবনা।",
    inst:"প্রতিষ্ঠান", prog:"প্রোগ্রাম", yloc:"অবস্থান", ht2:"গ্রামের বাড়ি", langs:"ভাষা", cur:"বর্তমানে",
    admT:"অ্যাডমিন", admPH:"অ্যাডমিন পাসওয়ার্ড", admLog:"লগইন", admOut:"লগআউট",
    admNone:"কোনো পেন্ডিং রেকমেন্ডেশন নেই।", admAp:"অনুমোদন", admRj:"বাতিল", admPnd:"পেন্ডিং", admApp:"অনুমোদিত",
    foot:"ডিজাইন ও নির্মাণ: মাহমুদুর রহমান জিহাদ",
    stats:[{n:"৬+",l:"সংগঠন"},{n:"২য়",l:"বর্ষ ইইই"},{n:"৩+",l:"সার্টিফিকেট"}],
  },
};

/* ═══════════ THEMES ═══════════ */
const DK = {
  bg:"#080A12", card:"rgba(12,16,28,.92)", nav:"rgba(8,10,18,.95)",
  tx:"#F0F4FF",  ts:"#6A7899",
  ac:"#F97316",  ac2:"#22D3EE",
  br:"rgba(249,115,22,.15)", sb:"rgba(249,115,22,.08)",
  ib:"rgba(12,16,28,.88)",   ibb:"rgba(249,115,22,.32)",
  grad:"linear-gradient(135deg,#F97316 0%,#22D3EE 100%)",
  heroGrad:"radial-gradient(ellipse 80% 70% at 70% 40%,rgba(249,115,22,.18) 0%,transparent 65%)",
};
const LT = {
  bg:"#FFF8F3", card:"rgba(255,255,255,.94)", nav:"rgba(255,248,243,.96)",
  tx:"#160E06",  ts:"#927060",
  ac:"#EA580C",  ac2:"#0891B2",
  br:"rgba(234,88,12,.16)", sb:"rgba(234,88,12,.06)",
  ib:"rgba(255,255,255,.92)",   ibb:"rgba(234,88,12,.32)",
  grad:"linear-gradient(135deg,#EA580C 0%,#0891B2 100%)",
  heroGrad:"radial-gradient(ellipse 80% 70% at 70% 40%,rgba(234,88,12,.13) 0%,transparent 65%)",
};

/* ═══════════ SOCIAL ICON SVGS ═══════════ */
const LinkedIn = ({size=24}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="5" fill="#0A66C2"/>
    <path d="M7.5 9.5h-3v9h3v-9zM6 8.25a1.75 1.75 0 1 0 0-3.5 1.75 1.75 0 0 0 0 3.5zM19.5 18.5h-3v-4.5c0-1.1-.4-1.85-1.4-1.85-.76 0-1.2.51-1.4.99-.07.18-.09.43-.09.68v4.68h-3s.04-7.59 0-8.38h3v1.19c.4-.62 1.1-1.5 2.68-1.5 1.96 0 3.21 1.28 3.21 4.03v4.66z" fill="white"/>
  </svg>
);
const Facebook = ({size=24}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect width="24" height="24" rx="5" fill="#1877F2"/>
    <path d="M16 8h-2a1 1 0 0 0-1 1v2h3l-.5 3H13v7h-3v-7H8v-3h2V9a4 4 0 0 1 4-4h2v3z" fill="white"/>
  </svg>
);
const Instagram = ({size=24}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <defs>
      <radialGradient id="ig1" cx="30%" cy="100%" r="140%">
        <stop offset="0%" stopColor="#FFDC80"/>
        <stop offset="25%" stopColor="#FCAF45"/>
        <stop offset="50%" stopColor="#F77737"/>
        <stop offset="65%" stopColor="#F56040"/>
        <stop offset="80%" stopColor="#FD1D1D"/>
        <stop offset="90%" stopColor="#E1306C"/>
        <stop offset="100%" stopColor="#833AB4"/>
      </radialGradient>
    </defs>
    <rect width="24" height="24" rx="6" fill="url(#ig1)"/>
    <rect x="6" y="6" width="12" height="12" rx="3.5" stroke="white" strokeWidth="1.5" fill="none"/>
    <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="1.5" fill="none"/>
    <circle cx="16.5" cy="7.5" r="1" fill="white"/>
  </svg>
);

const SOCIALS = [
  { Icon: LinkedIn,  href: "https://www.linkedin.com/in/mahmudur-rahman-zihad", label: "LinkedIn" },
  { Icon: Facebook,  href: "https://www.facebook.com/share/18VD2oaiH6/",        label: "Facebook" },
  { Icon: Instagram, href: "https://www.instagram.com/mahmud_ziihad",           label: "Instagram" },
];

/* ═══════════ CSS ═══════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
html{scroll-behavior:smooth;-webkit-font-smoothing:antialiased;}
body{overflow-x:hidden;}
.pf{font-family:'Plus Jakarta Sans',sans-serif;transition:background .4s,color .4s;}
.syn{font-family:'Syne',sans-serif;}
@keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-16px);}}
@keyframes floatR{0%,100%{transform:translateY(0) rotate(2deg);}50%{transform:translateY(-12px) rotate(-2deg);}}
@keyframes fadeUp{from{opacity:0;transform:translateY(32px);}to{opacity:1;transform:translateY(0);}}
@keyframes spin{from{transform:rotate(0deg);}to{transform:rotate(360deg);}}
@keyframes spinR{to{transform:rotate(-360deg);}}
@keyframes pulse{0%,100%{opacity:.35;}50%{opacity:1;}}
@keyframes slideIn{from{opacity:0;transform:translateX(-20px);}to{opacity:1;transform:translateX(0);}}
@keyframes orb{0%,100%{transform:scale(1) translate(0,0);}50%{transform:scale(1.15) translate(4%,-3%);}}
@keyframes imgReveal{from{clip-path:inset(100% 0 0 0);}to{clip-path:inset(0% 0 0 0);}}
.fl{animation:float 6s ease-in-out infinite;}
.flr{animation:floatR 7s ease-in-out 1s infinite;}
.pu{animation:pulse 3s ease-in-out infinite;}
.fu1{animation:fadeUp .7s ease-out .05s both;}
.fu2{animation:fadeUp .7s ease-out .18s both;}
.fu3{animation:fadeUp .7s ease-out .30s both;}
.fu4{animation:fadeUp .7s ease-out .44s both;}
.fu5{animation:fadeUp .7s ease-out .58s both;}
.gt{background:linear-gradient(135deg,#F97316,#22D3EE);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.glass{backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);}
.ch{transition:transform .32s cubic-bezier(.34,1.56,.64,1),box-shadow .32s,border-color .28s;}
.ch:hover{transform:translateY(-6px);}
.nl{position:relative;transition:color .2s;background:none;border:none;cursor:pointer;font-family:inherit;}
.nl::after{content:'';position:absolute;bottom:-5px;left:0;width:0;height:2px;background:linear-gradient(90deg,#F97316,#22D3EE);transition:width .3s;border-radius:2px;}
.nl:hover::after,.nl.act::after{width:100%;}
.bp{background:linear-gradient(135deg,#F97316,#22D3EE);position:relative;overflow:hidden;transition:transform .22s,box-shadow .22s,opacity .22s;}
.bp::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,#22D3EE,#F97316);opacity:0;transition:opacity .4s;}
.bp:hover::before{opacity:1;}
.bp:hover{transform:scale(1.04);box-shadow:0 12px 36px rgba(249,115,22,.42);}
.bp>*{position:relative;z-index:1;}
.sk{transition:all .24s;cursor:default;display:inline-block;}
.sk:hover{transform:translateY(-2px) scale(1.06);}
.ic{transition:transform .28s,box-shadow .28s;}
.ic:hover{transform:translateY(-5px) scale(1.1);}
.mm{transition:max-height .4s ease,opacity .3s;max-height:0;overflow:hidden;opacity:0;}
.mm.op{max-height:1000px;opacity:1;}
.imgz{transition:transform .45s ease;will-change:transform;}
.imgz:hover{transform:scale(1.07);}
@media(min-width:768px){.dsknav{display:flex!important;}.hmbtn{display:none!important;}}
@media(max-width:767px){.dsknav{display:none!important;}.hmbtn{display:flex!important;}}
`;

export default function Portfolio() {
  const [dark, setDark]       = useState(true);
  const [lang, setLang]       = useState("en");
  const [menu, setMenu]       = useState(false);
  const [active, setActive]   = useState("home");
  const [contact, setContact] = useState({n:"",i:"",p:"",m:""});
  const [cSt, setCSt]         = useState("idle");
  const [recForm, setRecForm] = useState({n:"",i:"",p:"",m:""});
  const [pending, setPending] = useState([]);
  const [approved,setApproved]= useState([]);
  const [admOpen, setAdmOpen] = useState(false);
  const [admAuth, setAdmAuth] = useState(false);
  const [admPw,   setAdmPw]   = useState("");
  const [admErr,  setAdmErr]  = useState(false);
  const [lightbox,setLightbox]= useState(null);
  const [badgeIdx,setBadgeIdx]= useState(0);

  const t  = TR[lang];
  const th = dark ? DK : LT;

  const BADGES = [
    {icon:"🚀", en:"BSRS",             bn:"BSRS"},
    {icon:"💡", en:"Interactive Cares",bn:"ইন্টারেক্টিভ কেয়ার্স"},
    {icon:"🤖", en:"Robotics",         bn:"রোবোটিক্স"},
    {icon:"💻", en:"Phitron",          bn:"ফিট্রন"},
    {icon:"📊", en:"InfoGram",         bn:"ইনফোগ্রাম"},
    {icon:"⚡", en:"IEEE",             bn:"IEEE"},
  ];

  /* scroll spy */
  useEffect(()=>{
    const fn = () => {
      const sy = window.scrollY + 90;
      for(const id of [...NAV_IDS].reverse()){
        const el = document.getElementById(id);
        if(el && sy >= el.offsetTop){ setActive(id); break; }
      }
    };
    window.addEventListener("scroll", fn, {passive:true});
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* cycling badges */
  useEffect(()=>{
    const t = setInterval(()=> setBadgeIdx(i=>(i+1)%6), 2800);
    return ()=> clearInterval(t);
  },[]);

  const go = id => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMenu(false); };
  const sendContact = e => { e.preventDefault(); setCSt("sending"); setTimeout(()=>setCSt("sent"),2000); };
  const submitRec   = e => {
    e.preventDefault();
    if(!recForm.n || !recForm.m) return;
    setPending(p => [...p, {...recForm, id: Date.now()}]);
    setRecForm({n:"",i:"",p:"",m:""});
    alert(lang==="en" ? "Submitted! Awaiting admin approval." : "জমা হয়েছে! অ্যাডমিনের অনুমোদনের অপেক্ষায়।");
  };
  const approve = id => {
    const r = pending.find(x => x.id===id);
    if(r){ setApproved(a=>[...a,r]); setPending(p=>p.filter(x=>x.id!==id)); }
  };
  const reject = id => setPending(p => p.filter(x => x.id!==id));
  const admLogin = () => {
    if(admPw === ADMIN_PASS){ setAdmAuth(true); setAdmErr(false); }
    else setAdmErr(true);
  };

  /* reusable sub-components */
  const Sec = ({title, sub}) => (
    <div style={{marginBottom:"3.5rem",textAlign:"center"}}>
      <h2 className="syn" style={{fontSize:"clamp(1.9rem,4vw,2.8rem)",fontWeight:800,color:th.tx,marginBottom:".75rem"}}>{title}</h2>
      <div style={{height:"3px",width:"56px",background:th.grad,borderRadius:"3px",margin:"0 auto 1rem"}}/>
      {sub && <p style={{color:th.ts,maxWidth:"500px",margin:"0 auto",lineHeight:1.8,fontSize:".93rem"}}>{sub}</p>}
    </div>
  );

  const TBA = ({txt}) => (
    <div className="glass ch" style={{background:th.card,borderRadius:"22px",padding:"3.5rem 2rem",textAlign:"center",border:`1px solid ${th.br}`}}>
      <div style={{fontSize:"2.5rem",marginBottom:"1rem"}}>🔜</div>
      <span style={{display:"inline-block",padding:"6px 24px",borderRadius:"50px",background:"rgba(249,115,22,.1)",border:"1px solid rgba(249,115,22,.28)",color:th.ac,fontSize:".86rem",fontWeight:600}}>{txt}</span>
    </div>
  );

  const Card = ({children, style={}}) => (
    <div className="glass ch" style={{background:th.card,borderRadius:"20px",border:`1px solid ${th.br}`,padding:"1.8rem",...style}}>{children}</div>
  );

  const inp = {width:"100%",padding:".8rem 1.1rem",borderRadius:"12px",background:th.ib,border:`1.5px solid ${th.ibb}`,color:th.tx,fontFamily:"inherit",fontSize:".9rem",transition:"border-color .3s"};
  const dotStyle = {position:"absolute",left:"-2.1rem",top:"10px",width:"14px",height:"14px",borderRadius:"50%",background:th.grad,boxShadow:"0 0 16px rgba(249,115,22,.6)",flexShrink:0};

  return (
    <div className="pf" style={{background:th.bg,color:th.tx,minHeight:"100vh",overflowX:"hidden"}}>
      <style>{CSS}</style>

      {/* ──────── LIGHTBOX ──────── */}
      {lightbox !== null && (
        <div onClick={()=>setLightbox(null)} style={{position:"fixed",inset:0,zIndex:1000,background:"rgba(0,0,0,.9)",display:"flex",alignItems:"center",justifyContent:"center",padding:"2rem",cursor:"zoom-out"}}>
          <img src={lightbox} alt="preview" style={{maxWidth:"90vw",maxHeight:"88vh",borderRadius:"16px",objectFit:"contain"}}/>
          <button onClick={()=>setLightbox(null)} style={{position:"fixed",top:"1.5rem",right:"1.5rem",background:"rgba(255,255,255,.12)",border:"none",borderRadius:"50%",width:"44px",height:"44px",color:"white",fontSize:"1.3rem",cursor:"pointer"}}>✕</button>
        </div>
      )}

      {/* ──────── ADMIN MODAL ──────── */}
      {admOpen && (
        <div style={{position:"fixed",inset:0,zIndex:900,background:"rgba(0,0,0,.88)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"}}>
          <div className="glass" style={{background:th.card,borderRadius:"24px",padding:"2rem",width:"100%",maxWidth:"560px",border:`1px solid ${th.br}`,maxHeight:"88vh",overflowY:"auto"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem"}}>
              <h3 className="syn" style={{fontWeight:800,color:th.tx,fontSize:"1.1rem"}}>{t.admT} Panel</h3>
              <button onClick={()=>{setAdmOpen(false);setAdmErr(false);setAdmPw("");}} style={{background:"none",border:"none",color:th.ts,fontSize:"1.5rem",cursor:"pointer",lineHeight:1}}>✕</button>
            </div>
            {!admAuth ? (
              <div style={{display:"flex",flexDirection:"column",gap:".9rem"}}>
                <input type="password" placeholder={t.admPH} value={admPw}
                  onChange={e=>setAdmPw(e.target.value)} className="ci"
                  onKeyDown={e=>e.key==="Enter"&&admLogin()} style={{...inp}}/>
                {admErr && <p style={{color:"#EF4444",fontSize:".82rem"}}>Incorrect password.</p>}
                <button onClick={admLogin} className="bp" style={{padding:".85rem",borderRadius:"12px",border:"none",cursor:"pointer",color:"white",fontWeight:700,fontFamily:"inherit",fontSize:".95rem"}}>{t.admLog}</button>
              </div>
            ) : (
              <div>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.2rem"}}>
                  <span style={{color:th.ac,fontWeight:700,fontSize:".9rem"}}>⏳ {t.admPnd} ({pending.length})</span>
                  <button onClick={()=>setAdmAuth(false)} style={{background:"none",border:"none",color:th.ts,fontSize:".82rem",cursor:"pointer",fontFamily:"inherit"}}>{t.admOut}</button>
                </div>
                {pending.length === 0 ? (
                  <p style={{color:th.ts,textAlign:"center",padding:"1.5rem",fontSize:".88rem"}}>{t.admNone}</p>
                ) : pending.map(r=>(
                  <div key={r.id} style={{background:th.bg,borderRadius:"14px",padding:"1.1rem",marginBottom:".85rem",border:`1px solid ${th.br}`}}>
                    <p style={{fontWeight:700,fontSize:".9rem",marginBottom:".2rem",color:th.tx}}>{r.n}</p>
                    <p style={{fontSize:".78rem",color:th.ts,marginBottom:".6rem"}}>{r.i}{r.p ? ` · ${r.p}` : ""}</p>
                    <p style={{fontSize:".87rem",color:th.tx,marginBottom:".9rem",lineHeight:1.75}}>{r.m}</p>
                    <div style={{display:"flex",gap:".6rem"}}>
                      <button onClick={()=>approve(r.id)} className="bp" style={{padding:"5px 18px",borderRadius:"8px",border:"none",cursor:"pointer",color:"white",fontWeight:600,fontSize:".8rem",fontFamily:"inherit"}}>{t.admAp}</button>
                      <button onClick={()=>reject(r.id)} style={{padding:"5px 18px",borderRadius:"8px",border:"1px solid #EF4444",background:"none",cursor:"pointer",color:"#EF4444",fontWeight:600,fontSize:".8rem",fontFamily:"inherit"}}>{t.admRj}</button>
                    </div>
                  </div>
                ))}
                {approved.length > 0 && (
                  <div style={{marginTop:"1.5rem",borderTop:`1px solid ${th.br}`,paddingTop:"1.2rem"}}>
                    <p style={{color:"#22C55E",fontWeight:700,marginBottom:".8rem",fontSize:".88rem"}}>✅ {t.admApp} ({approved.length})</p>
                    {approved.map((r,i)=>(
                      <div key={i} style={{background:th.bg,borderRadius:"10px",padding:".75rem 1rem",marginBottom:".5rem",border:`1px solid ${th.br}`}}>
                        <p style={{fontWeight:600,fontSize:".87rem",color:th.tx}}>{r.n}</p>
                        <p style={{fontSize:".76rem",color:th.ts}}>{r.p||r.i}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ──────── NAV ──────── */}
      <nav className="glass" style={{position:"fixed",top:0,left:0,right:0,zIndex:200,background:th.nav,borderBottom:`1px solid ${th.br}`,transition:"background .4s"}}>
        <div style={{maxWidth:"1280px",margin:"0 auto",padding:"0 1.5rem",display:"flex",alignItems:"center",justifyContent:"space-between",height:"72px"}}>

          {/* Logo */}
          <button onClick={()=>go("home")} style={{background:"none",border:"none",cursor:"pointer",padding:0}}>
            <span className="syn gt" style={{fontSize:"1.5rem",fontWeight:800,letterSpacing:".04em"}}>MRZ</span>
          </button>

          {/* Desktop nav links */}
          <div className="dsknav" style={{gap:"1.6rem",alignItems:"center"}}>
            {["home","about","skills","experience","showcase","contact"].map(id=>(
              <button key={id} onClick={()=>go(id)} className={`nl${active===id?" act":""}`}
                style={{color:active===id?th.ac:th.ts,fontSize:".87rem",fontWeight:500,padding:0}}>
                {t.nav[NAV_IDS.indexOf(id)]}
              </button>
            ))}
          </div>

          {/* Controls */}
          <div style={{display:"flex",gap:".75rem",alignItems:"center"}}>
            {/* Language */}
            <button onClick={()=>setLang(l=>l==="en"?"bn":"en")}
              style={{display:"flex",alignItems:"center",gap:"7px",background:dark?"rgba(249,115,22,.1)":"rgba(234,88,12,.07)",border:`1.5px solid rgba(249,115,22,.35)`,borderRadius:"50px",padding:"8px 20px",cursor:"pointer",color:th.ac,fontWeight:700,fontSize:".88rem",fontFamily:"inherit",transition:"all .25s",whiteSpace:"nowrap"}}>
              <span style={{fontSize:"1.05rem"}}>{lang==="en"?"🇧🇩":"🇬🇧"}</span>
              {lang==="en" ? "বাংলা" : "English"}
            </button>
            {/* Theme */}
            <button onClick={()=>setDark(d=>!d)}
              style={{display:"flex",alignItems:"center",gap:"7px",background:dark?"rgba(255,255,255,.07)":"rgba(0,0,0,.04)",border:`1.5px solid ${th.br}`,borderRadius:"50px",padding:"8px 18px",cursor:"pointer",color:th.tx,fontWeight:600,fontSize:".88rem",fontFamily:"inherit",transition:"all .25s"}}>
              <span style={{fontSize:"1.05rem"}}>{dark?"☀️":"🌙"}</span>
              <span style={{color:th.ts}}>{dark?"Light":"Dark"}</span>
            </button>
            {/* Hamburger */}
            <button className="hmbtn" onClick={()=>setMenu(m=>!m)}
              style={{background:"none",border:`1.5px solid ${th.br}`,borderRadius:"10px",padding:"8px 12px",cursor:"pointer",color:th.tx,fontSize:"1.1rem",alignItems:"center",justifyContent:"center"}}>
              {menu?"✕":"☰"}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mm${menu?" op":""}`} style={{background:th.nav,borderTop:menu?`1px solid ${th.br}`:"none"}}>
          <div style={{padding:".75rem 1.5rem 1.5rem",display:"flex",flexDirection:"column",maxWidth:"1280px",margin:"0 auto"}}>
            {NAV_IDS.map((id,i)=>(
              <button key={id} onClick={()=>go(id)}
                style={{background:"none",border:"none",borderBottom:`1px solid ${th.br}`,cursor:"pointer",color:active===id?th.ac:th.tx,padding:".65rem 0",textAlign:"left",fontFamily:"inherit",fontSize:".95rem",fontWeight:active===id?600:400}}>
                {t.nav[i]}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* ──────── HERO ──────── */}
      <section id="home" style={{position:"relative",minHeight:"100vh",display:"flex",alignItems:"center",paddingTop:"72px",overflow:"hidden"}}>
        {/* ambient orbs */}
        <div style={{position:"absolute",inset:0,background:th.heroGrad,pointerEvents:"none",animation:"orb 20s ease-in-out infinite"}}/>
        <div style={{position:"absolute",top:"-20%",right:"-10%",width:"60vw",height:"60vw",maxWidth:"700px",borderRadius:"50%",background:"radial-gradient(circle,rgba(249,115,22,.08) 0%,transparent 70%)",pointerEvents:"none",animation:"orb 28s ease-in-out 6s infinite reverse"}}/>
        {/* grid */}
        <div style={{position:"absolute",inset:0,backgroundImage:`linear-gradient(rgba(249,115,22,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(249,115,22,.05) 1px,transparent 1px)`,backgroundSize:"60px 60px",pointerEvents:"none"}}/>

        <div style={{maxWidth:"1280px",margin:"0 auto",padding:"4rem 1.5rem 3rem",width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:"3rem",position:"relative",zIndex:1}}>

          {/* Left Text */}
          <div style={{flex:"1 1 300px",maxWidth:"600px",textAlign:"center",margin:"0 auto"}} className="hero-col">
            <div className="fu1">
              <span style={{display:"inline-flex",alignItems:"center",gap:"8px",background:"rgba(249,115,22,.1)",border:"1px solid rgba(249,115,22,.3)",borderRadius:"50px",padding:"5px 18px",fontSize:".8rem",color:th.ac,fontWeight:700,marginBottom:"1.5rem",letterSpacing:".1em",textTransform:"uppercase"}}>
                ⚡ {t.greet}
              </span>
            </div>
            <div className="fu2">
              <h1 className="syn" style={{fontSize:"clamp(2.6rem,7vw,5rem)",fontWeight:800,lineHeight:1.02,marginBottom:"1.2rem",letterSpacing:"-.02em"}}>
                <span className="gt">Mahmudur</span><br/>
                <span style={{color:th.tx}}>Rahman Zihad</span>
              </h1>
            </div>
            <div className="fu3">
              <p style={{fontSize:"clamp(.95rem,2.4vw,1.1rem)",color:th.ac2,fontWeight:500,marginBottom:".6rem",letterSpacing:".02em"}}>{t.tag}</p>
              <p style={{fontSize:"clamp(.88rem,2vw,1rem)",color:th.ts,marginBottom:"2.8rem",lineHeight:1.9,maxWidth:"480px",margin:"0 auto 2.8rem"}}>{t.sub}</p>
            </div>
            <div className="fu4" style={{display:"flex",gap:"1rem",flexWrap:"wrap",marginBottom:"3.5rem",justifyContent:"center"}}>
              <button onClick={()=>go("contact")} className="bp"
                style={{padding:".95rem 2.2rem",borderRadius:"50px",border:"none",cursor:"pointer",color:"white",fontWeight:700,fontSize:"1rem",fontFamily:"inherit"}}>
                <span>⚡ {t.cta}</span>
              </button>
              <a href={CV_URL||"#"} download
                style={{display:"inline-flex",alignItems:"center",gap:".5rem",padding:".95rem 2.2rem",borderRadius:"50px",border:`2px solid ${th.ac}`,color:th.ac,fontWeight:700,fontSize:"1rem",textDecoration:"none",transition:"background .25s",background:"transparent"}}
                onMouseEnter={e=>e.currentTarget.style.background=th.sb}
                onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                ⬇ {t.dlCV}
              </a>
            </div>
            {/* Stats */}
            <div className="fu5" style={{display:"flex",gap:"2.8rem",flexWrap:"wrap",borderTop:`1px solid ${th.br}`,paddingTop:"2rem",justifyContent:"center"}}>
              {t.stats.map(s=>(
                <div key={s.l}>
                  <div className="syn gt" style={{fontSize:"2.1rem",fontWeight:800,lineHeight:1}}>{s.n}</div>
                  <div style={{fontSize:".77rem",color:th.ts,marginTop:".3rem",fontWeight:500,letterSpacing:".04em",textTransform:"uppercase"}}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Photo */}
          <div className="fl" style={{display:"flex",alignItems:"center",justifyContent:"center",flex:"0 0 auto"}}>
            <div style={{position:"relative",width:"clamp(240px,30vw,320px)",height:"clamp(240px,30vw,320px)"}}>
              {/* rotating rings */}
              <div style={{position:"absolute",inset:"-18px",borderRadius:"50%",border:"2px dashed rgba(249,115,22,.25)",animation:"spin 40s linear infinite"}}/>
              <div style={{position:"absolute",inset:"-34px",borderRadius:"50%",border:"1px dashed rgba(34,211,238,.15)",animation:"spinR 28s linear infinite"}}/>
              {/* glow */}
              <div style={{position:"absolute",inset:"-6px",borderRadius:"50%",background:"radial-gradient(circle,rgba(249,115,22,.22) 0%,transparent 70%)",filter:"blur(18px)"}}/>
              {/* photo */}
              <div style={{width:"100%",height:"100%",borderRadius:"50%",overflow:"hidden",border:"3px solid rgba(249,115,22,.5)",boxShadow:"0 0 60px rgba(249,115,22,.28)"}}>
                {PROFILE_IMG ? (
                  <img src={PROFILE_IMG} alt="Mahmudur Rahman Zihad" style={{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"}}/>
                ) : (
                  <div style={{width:"100%",height:"100%",background:"linear-gradient(135deg,#F97316,#22D3EE)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"3.2rem",fontWeight:800,color:"white",fontFamily:"Syne,sans-serif"}}>MRZ</div>
                )}
              </div>
              {/* floating badges */}
              <div className="glass flr" style={{position:"absolute",top:"-10px",right:"-40px",background:"rgba(249,115,22,.15)",border:"1px solid rgba(249,115,22,.35)",borderRadius:"50px",padding:"6px 16px",fontSize:".72rem",fontWeight:700,color:th.ac,whiteSpace:"nowrap",backdropFilter:"blur(12px)"}}>🚀 BSRS</div>
              <div className="glass fl"  style={{position:"absolute",bottom:"-10px",left:"-44px",background:"rgba(34,211,238,.12)",border:"1px solid rgba(34,211,238,.3)",borderRadius:"50px",padding:"6px 16px",fontSize:".72rem",fontWeight:700,color:th.ac2,whiteSpace:"nowrap",backdropFilter:"blur(12px)"}}>🤖 Robotics</div>
            </div>
          </div>
        </div>

        <div className="pu" style={{position:"absolute",bottom:"2.5rem",left:"50%",transform:"translateX(-50%)",color:th.ts,fontSize:"1.6rem",cursor:"pointer"}} onClick={()=>go("about")}>↓</div>
      </section>

      {/* ──────── ABOUT ──────── */}
      <section id="about" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.abtT}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"2rem",alignItems:"start"}}>
            <Card>
              <div style={{fontSize:"2.5rem",marginBottom:"1.2rem"}}>👨‍💻</div>
              <p style={{color:th.ts,lineHeight:1.95,fontSize:".96rem"}}>{t.abt}</p>
            </Card>
            <div style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
              {[
                {icon:"🎓",lbl:t.inst,  val:"National Institute of Textile Engineering and Research"},
                {icon:"📚",lbl:t.prog,  val:"B.Sc. EEE — 2nd Year"},
                {icon:"📍",lbl:t.yloc,  val:t.loc},
                {icon:"🏡",lbl:t.ht2,   val:t.ht},
                {icon:"🌐",lbl:t.langs, val:"Bengali · English"},
              ].map(x=>(
                <div key={x.lbl} className="glass ch" style={{background:th.card,borderRadius:"14px",padding:"1.1rem 1.5rem",border:`1px solid ${th.br}`,display:"flex",alignItems:"center",gap:"1rem"}}>
                  <span style={{fontSize:"1.4rem",flexShrink:0}}>{x.icon}</span>
                  <div>
                    <div style={{fontSize:".7rem",color:th.ts,textTransform:"uppercase",letterSpacing:".09em"}}>{x.lbl}</div>
                    <div style={{fontWeight:600,color:th.tx,fontSize:".9rem",marginTop:".15rem"}}>{x.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ──────── EDUCATION ──────── */}
      <section id="education" style={{padding:"7rem 1.5rem",background:dark?"rgba(249,115,22,.022)":"rgba(234,88,12,.024)"}}>
        <div style={{maxWidth:"900px",margin:"0 auto"}}>
          <Sec title={t.eduT}/>
          <div style={{position:"relative",paddingLeft:"2.4rem"}}>
            <div style={{position:"absolute",left:"6px",top:0,bottom:0,width:"2px",background:th.grad,borderRadius:"2px"}}/>
            <div style={{position:"relative",marginBottom:"2rem"}}>
              <div style={dotStyle}/>
              <Card>
                <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:"1rem",marginBottom:"1.2rem"}}>
                  <div style={{display:"flex",alignItems:"flex-start",gap:"1rem"}}>
                    <span style={{fontSize:"2.2rem",marginTop:".1rem",flexShrink:0}}>🏛️</span>
                    <div>
                      <h3 className="syn" style={{fontWeight:800,fontSize:"1.05rem",color:th.tx,lineHeight:1.3}}>National Institute of Textile Engineering and Research (NITER)</h3>
                      <p style={{color:th.ac,fontWeight:600,fontSize:".93rem",marginTop:".4rem"}}>Bachelor of Science in Electrical and Electronic Engineering</p>
                      <p style={{color:th.ts,fontSize:".8rem",marginTop:".2rem"}}>University of Dhaka Affiliated</p>
                    </div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:".4rem",flexShrink:0,alignItems:"flex-end"}}>
                    <span style={{fontSize:".75rem",color:th.ts,background:th.sb,border:`1px solid ${th.br}`,borderRadius:"12px",padding:"3px 14px",whiteSpace:"nowrap"}}>Dec 2024 – Nov 2028</span>
                    <span style={{fontSize:".74rem",color:"white",background:th.grad,borderRadius:"12px",padding:"3px 14px",whiteSpace:"nowrap"}}>⚡ {t.cur}: 2nd Year</span>
                  </div>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:".5rem"}}>
                  {["EEE","Circuit Theory","Digital Electronics","Signals & Systems","Electromagnetic Fields","C Programming"].map(s=>(
                    <span key={s} className="sk" style={{background:th.sb,border:`1px solid ${th.br}`,borderRadius:"20px",padding:"3px 13px",fontSize:".79rem",color:th.ts}}>{s}</span>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── SKILLS ──────── */}
      <section id="skills" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.sklT}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(240px,1fr))",gap:"1.5rem"}}>
            {SKLS[lang].map(g=>(
              <Card key={g.cat}>
                <div style={{display:"flex",alignItems:"center",gap:".75rem",marginBottom:"1.2rem"}}>
                  <span style={{fontSize:"1.35rem"}}>{g.icon}</span>
                  <h3 className="syn" style={{color:th.ac,fontWeight:700,fontSize:".96rem"}}>{g.cat}</h3>
                </div>
                <div style={{display:"flex",flexWrap:"wrap",gap:".5rem"}}>
                  {g.items.map(s=>(
                    <span key={s} className="sk" style={{background:th.sb,border:`1px solid ${th.br}`,borderRadius:"20px",padding:"4px 14px",fontSize:".81rem",color:th.tx,fontWeight:500}}>{s}</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── EXPERIENCE ──────── */}
      <section id="experience" style={{padding:"7rem 1.5rem",background:dark?"rgba(249,115,22,.022)":"rgba(234,88,12,.024)"}}>
        <div style={{maxWidth:"900px",margin:"0 auto"}}>
          <Sec title={t.expT}/>
          {/* Conferences */}
          <h3 className="syn" style={{color:th.ac,fontWeight:700,marginBottom:"1.1rem",fontSize:".97rem"}}>{t.confT}</h3>
          <div style={{display:"flex",flexDirection:"column",gap:".7rem",marginBottom:"3.5rem"}}>
            {CONF.map(c=>(
              <div key={c.ne} className="glass ch" style={{background:th.card,borderRadius:"12px",padding:"1rem 1.5rem",border:`1px solid ${th.br}`,display:"flex",alignItems:"center",gap:"1rem"}}>
                <span style={{fontSize:"1.2rem",flexShrink:0}}>🎤</span>
                <div>
                  <div style={{fontWeight:600,fontSize:".9rem",color:th.tx}}>{lang==="en"?c.ne:c.nb}</div>
                  <div style={{fontSize:".8rem",color:th.ac,fontWeight:600,marginTop:".2rem"}}>{lang==="en"?c.re:c.rb}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Timeline */}
          <div style={{position:"relative",paddingLeft:"2.4rem"}}>
            <div style={{position:"absolute",left:"6px",top:0,bottom:0,width:"2px",background:th.grad,borderRadius:"2px"}}/>
            {EXPS.map(ex=>(
              <div key={ex.org} style={{position:"relative",marginBottom:"2rem"}}>
                <div style={dotStyle}/>
                <Card>
                  <div style={{display:"flex",flexWrap:"wrap",justifyContent:"space-between",gap:".8rem",marginBottom:".9rem"}}>
                    <div style={{display:"flex",alignItems:"center",gap:".8rem"}}>
                      <span style={{fontSize:"1.55rem",flexShrink:0}}>{ex.icon}</span>
                      <div>
                        <h3 className="syn" style={{fontWeight:700,fontSize:".94rem",color:th.tx}}>{ex.org}</h3>
                        <p style={{color:th.ac,fontSize:".83rem",fontWeight:600,marginTop:".2rem"}}>{lang==="en"?ex.re:ex.rb}</p>
                      </div>
                    </div>
                    <span style={{fontSize:".74rem",color:th.ts,background:th.sb,border:`1px solid ${th.br}`,borderRadius:"12px",padding:"3px 13px",whiteSpace:"nowrap",flexShrink:0,alignSelf:"flex-start"}}>{ex.p}</span>
                  </div>
                  <p style={{fontSize:".87rem",color:th.ts,lineHeight:1.85}}>{lang==="en"?ex.de:ex.db}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── HOBBIES ──────── */}
      <section id="hobbies" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.hobT}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1.5rem"}}>
            {HOBS.map((h,i)=>(
              <Card key={h.en} style={{textAlign:"center",padding:"2.5rem 1.5rem"}}>
                <div style={{fontSize:"2.8rem",marginBottom:"1.1rem",display:"block",animation:`float ${5.5+i*.9}s ease-in-out ${i*1.4}s infinite`}}>{h.icon}</div>
                <h3 className="syn" style={{fontWeight:700,marginBottom:".45rem",color:th.tx,fontSize:"1.02rem"}}>{lang==="en"?h.en:h.bn}</h3>
                <p style={{fontSize:".82rem",color:th.ts,lineHeight:1.7}}>{lang==="en"?h.de:h.db}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── PROJECTS ──────── */}
      <section id="projects" style={{padding:"7rem 1.5rem",background:dark?"rgba(34,211,238,.018)":"rgba(8,145,178,.018)"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.prjT}/><TBA txt={t.prjTBA}/>
        </div>
      </section>

      {/* ──────── RESEARCH ──────── */}
      <section id="research" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.resT}/><TBA txt={t.resTBA}/>
        </div>
      </section>

      {/* ──────── CERTIFICATIONS ──────── */}
      <section id="certifications" style={{padding:"7rem 1.5rem",background:dark?"rgba(249,115,22,.022)":"rgba(234,88,12,.024)"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.cerT}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(230px,1fr))",gap:"1.25rem",marginBottom:"2rem"}}>
            {CERTS.map(c=>(
              <Card key={c.ne} style={{padding:"1.6rem"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:".9rem"}}>
                  <span style={{fontSize:"1.6rem"}}>🏅</span>
                  <span style={{background:"rgba(249,115,22,.1)",border:"1px solid rgba(249,115,22,.25)",borderRadius:"12px",padding:"2px 11px",fontSize:".71rem",color:th.ac,fontWeight:700}}>{c.tag}</span>
                </div>
                <h3 style={{fontWeight:700,fontSize:".91rem",marginBottom:".4rem",color:th.tx}}>{lang==="en"?c.ne:c.nb}</h3>
                <p style={{fontSize:".79rem",color:th.ts,lineHeight:1.5}}>{c.org}</p>
              </Card>
            ))}
          </div>
          {CERT_IMGS.length > 0 ? (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(220px,1fr))",gap:"1rem"}}>
              {CERT_IMGS.map((src,i)=>(
                <div key={i} className="ch" onClick={()=>setLightbox(src)}
                  style={{borderRadius:"14px",overflow:"hidden",border:`1px solid ${th.br}`,aspectRatio:"4/3",cursor:"zoom-in"}}>
                  <img src={src} alt={`Certificate ${i+1}`} className="imgz" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass" style={{background:th.card,borderRadius:"14px",padding:"1.5rem",border:`1px solid ${th.br}`,textAlign:"center"}}>
              <p style={{color:th.ts,fontSize:".85rem"}}>📸 {t.cerTBA}</p>
            </div>
          )}
        </div>
      </section>

      {/* ──────── RESUME ──────── */}
      <section id="resume" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"640px",margin:"0 auto",textAlign:"center"}}>
          <Sec title={t.rvT}/>
          <Card style={{padding:"3.5rem 2rem"}}>
            <div style={{fontSize:"4.5rem",marginBottom:"1.5rem"}}>📄</div>
            <p style={{color:th.ts,marginBottom:"2.2rem",lineHeight:1.85,fontSize:".95rem"}}>{t.rvS}</p>
            <a href={CV_URL||"#"} download="Mahmudur_Rahman_Zihad_Resume.docx"
              className="bp" style={{display:"inline-flex",alignItems:"center",gap:".5rem",padding:"1.05rem 2.6rem",borderRadius:"50px",color:"white",fontWeight:700,fontSize:"1rem",textDecoration:"none"}}>
              <span>⬇ {t.dlCV}</span>
            </a>
          </Card>
        </div>
      </section>

      {/* ──────── TESTIMONIALS ──────── */}
      <section id="testimonials" style={{padding:"7rem 1.5rem",background:dark?"rgba(249,115,22,.022)":"rgba(234,88,12,.024)"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.tstT}/><TBA txt={t.tstTBA}/>
        </div>
      </section>

      {/* ──────── RECOMMENDATIONS ──────── */}
      <section id="recommendations" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.recT} sub={t.recS}/>
          {/* Approved cards */}
          {approved.length > 0 && (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:"1.5rem",marginBottom:"3.5rem"}}>
              {approved.map((r,i)=>(
                <Card key={i} style={{padding:"1.8rem",position:"relative"}}>
                  <div style={{position:"absolute",top:"1.2rem",right:"1.5rem",fontSize:"3rem",opacity:.07,color:th.ac,fontFamily:"Georgia,serif",lineHeight:1}}>"</div>
                  <p style={{color:th.ts,lineHeight:1.9,marginBottom:"1.4rem",fontSize:".9rem"}}>{r.m}</p>
                  <div style={{display:"flex",alignItems:"center",gap:".8rem",borderTop:`1px solid ${th.br}`,paddingTop:"1rem"}}>
                    <div style={{width:"42px",height:"42px",borderRadius:"50%",background:th.grad,display:"flex",alignItems:"center",justifyContent:"center",color:"white",fontWeight:700,fontSize:".9rem",flexShrink:0}}>{r.n[0]?.toUpperCase()}</div>
                    <div>
                      <div style={{fontWeight:700,fontSize:".89rem",color:th.tx}}>{r.n}</div>
                      <div style={{fontSize:".77rem",color:th.ts}}>{r.p||r.i}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
          {/* Submit form */}
          <Card style={{padding:"2.2rem",maxWidth:"600px",margin:"0 auto"}}>
            <h3 className="syn" style={{fontWeight:700,marginBottom:"1.5rem",color:th.ac,fontSize:"1rem"}}>✍ {lang==="en"?"Write a Recommendation":"রেকমেন্ডেশন লিখুন"}</h3>
            <form onSubmit={submitRec} style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
              {[{k:"n",lbl:t.recNL,req:true},{k:"i",lbl:t.recIL,req:false},{k:"p",lbl:t.recPL,req:false}].map(({k,lbl,req})=>(
                <div key={k}>
                  <label style={{display:"block",fontSize:".79rem",color:th.ts,marginBottom:".4rem",fontWeight:500}}>{lbl}{req?" *":""}</label>
                  <input type="text" required={req} value={recForm[k]} className="ci"
                    onChange={e=>setRecForm({...recForm,[k]:e.target.value})} style={{...inp}}/>
                </div>
              ))}
              <div>
                <label style={{display:"block",fontSize:".79rem",color:th.ts,marginBottom:".4rem",fontWeight:500}}>{t.recML} *</label>
                <textarea required rows={4} value={recForm.m} className="ci"
                  onChange={e=>setRecForm({...recForm,m:e.target.value})} style={{...inp,resize:"vertical"}}/>
              </div>
              <button type="submit" className="bp"
                style={{padding:".92rem",borderRadius:"50px",border:"none",cursor:"pointer",color:"white",fontWeight:700,fontFamily:"inherit",fontSize:".95rem"}}>
                <span>✉ {t.recBtn}</span>
              </button>
            </form>
          </Card>
        </div>
      </section>

      {/* ──────── DESIGN SHOWCASE ──────── */}
      <section id="showcase" style={{padding:"7rem 1.5rem",background:dark?"rgba(34,211,238,.018)":"rgba(8,145,178,.018)"}}>
        <div style={{maxWidth:"1260px",margin:"0 auto"}}>
          <Sec title={t.dsgT}/>
          {DESIGN_IMGS.length > 0 ? (
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(290px,1fr))",gap:"1.25rem"}}>
              {DESIGN_IMGS.map((src,i)=>(
                <div key={i} className="ch" onClick={()=>setLightbox(src)}
                  style={{borderRadius:"18px",overflow:"hidden",border:`1px solid ${th.br}`,aspectRatio:"4/3",cursor:"zoom-in"}}>
                  <img src={src} alt={`Design ${i+1}`} className="imgz" style={{width:"100%",height:"100%",objectFit:"cover"}}/>
                </div>
              ))}
            </div>
          ) : <TBA txt={t.dsgTBA}/>}
        </div>
      </section>

      {/* ──────── CONTACT ──────── */}
      <section id="contact" style={{padding:"7rem 1.5rem"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.conT} sub={t.conS}/>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:"2rem"}}>
            {/* Form */}
            <Card>
              <form onSubmit={sendContact} style={{display:"flex",flexDirection:"column",gap:"1rem"}}>
                {[{k:"n",lbl:t.nLbl},{k:"i",lbl:t.iLbl},{k:"p",lbl:t.pLbl}].map(({k,lbl})=>(
                  <div key={k}>
                    <label style={{display:"block",fontSize:".79rem",color:th.ts,marginBottom:".4rem",fontWeight:500}}>{lbl}</label>
                    <input type="text" required value={contact[k]} className="ci"
                      onChange={e=>setContact({...contact,[k]:e.target.value})} style={{...inp}}/>
                  </div>
                ))}
                <div>
                  <label style={{display:"block",fontSize:".79rem",color:th.ts,marginBottom:".4rem",fontWeight:500}}>{t.mLbl}</label>
                  <textarea required rows={4} value={contact.m} className="ci"
                    onChange={e=>setContact({...contact,m:e.target.value})} style={{...inp,resize:"vertical"}}/>
                </div>
                <button type="submit" className="bp" disabled={cSt!=="idle"}
                  style={{padding:".92rem",borderRadius:"50px",border:"none",cursor:cSt!=="idle"?"default":"pointer",color:"white",fontWeight:700,fontFamily:"inherit",fontSize:".95rem",opacity:cSt==="sending"?.65:1}}>
                  <span>{cSt==="idle"?`⚡ ${t.send}`:cSt==="sending"?t.sending:t.sent}</span>
                </button>
              </form>
            </Card>
            {/* Info + socials */}
            <div style={{display:"flex",flexDirection:"column",gap:".85rem"}}>
              {[
                {icon:"✉️",lbl:"Email", val:"mrahmanzihad2022@gmail.com",href:"mailto:mrahmanzihad2022@gmail.com",btn:t.eBtn},
                {icon:"📞",lbl:"Phone", val:"+880 1717-149517",           href:"tel:+8801717149517",              btn:t.cBtn},
                {icon:"📍",lbl:t.yloc,  val:t.loc},
                {icon:"🏡",lbl:t.ht2,   val:t.ht},
              ].map(x=>(
                <div key={x.lbl} className="glass ch" style={{background:th.card,borderRadius:"14px",padding:"1.1rem 1.5rem",border:`1px solid ${th.br}`,display:"flex",alignItems:"center",gap:"1rem"}}>
                  <span style={{fontSize:"1.35rem",flexShrink:0}}>{x.icon}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:".7rem",color:th.ts,textTransform:"uppercase",letterSpacing:".08em"}}>{x.lbl}</div>
                    <div style={{fontWeight:600,fontSize:".87rem",color:th.tx,wordBreak:"break-all",marginTop:".15rem"}}>{x.val}</div>
                  </div>
                  {x.href && (
                    <a href={x.href} className="bp"
                      style={{padding:"5px 16px",borderRadius:"20px",color:"white",fontSize:".78rem",fontWeight:600,textDecoration:"none",whiteSpace:"nowrap",flexShrink:0}}>
                      <span>{x.btn}</span>
                    </a>
                  )}
                </div>
              ))}
              {/* Social icons */}
              <Card style={{padding:"1.6rem"}}>
                <p style={{fontSize:".72rem",color:th.ts,marginBottom:"1rem",textTransform:"uppercase",letterSpacing:".08em"}}>Social Links</p>
                <div style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}>
                  {SOCIALS.map(({Icon,href,label})=>(
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="ic"
                      title={label} style={{display:"flex",alignItems:"center",justifyContent:"center",width:"56px",height:"56px",borderRadius:"14px",background:th.sb,border:`1px solid ${th.br}`,textDecoration:"none"}}>
                      <Icon size={28}/>
                    </a>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── BLOG ──────── */}
      <section id="blog" style={{padding:"7rem 1.5rem",background:dark?"rgba(249,115,22,.022)":"rgba(234,88,12,.024)"}}>
        <div style={{maxWidth:"1100px",margin:"0 auto"}}>
          <Sec title={t.blgT} sub={t.blgS}/><TBA txt={t.blgS}/>
        </div>
      </section>

      {/* ──────── FOOTER ──────── */}
      <footer style={{padding:"2.5rem 1.5rem",borderTop:`1px solid ${th.br}`}}>
        <div style={{maxWidth:"1280px",margin:"0 auto",display:"flex",flexWrap:"wrap",justifyContent:"space-between",alignItems:"center",gap:"1.2rem"}}>
          <div>
            <span className="syn gt" style={{fontWeight:800,fontSize:"1.2rem",letterSpacing:".04em"}}>MRZ</span>
            <p style={{color:th.ts,fontSize:".82rem",marginTop:".3rem"}}>{t.foot}</p>
          </div>
          <div style={{display:"flex",gap:".75rem",alignItems:"center"}}>
            {SOCIALS.map(({Icon,href,label})=>(
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="ic"
                style={{display:"flex",alignItems:"center",justifyContent:"center",width:"42px",height:"42px",borderRadius:"10px",background:th.sb,border:`1px solid ${th.br}`,textDecoration:"none"}}>
                <Icon size={22}/>
              </a>
            ))}
            <button onClick={()=>{setAdmOpen(true);setAdmAuth(false);setAdmPw("");setAdmErr(false);}}
              style={{background:"none",border:"none",color:th.ts,fontSize:".72rem",cursor:"pointer",fontFamily:"inherit",opacity:.4,paddingLeft:".75rem",transition:"opacity .2s"}}
              onMouseEnter={e=>e.target.style.opacity=".85"} onMouseLeave={e=>e.target.style.opacity=".4"}>
              {t.admT}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
