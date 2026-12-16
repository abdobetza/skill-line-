/* React-rendered Skill Line app. Generated from the existing page markup. */
const h = React.createElement;
const legacySite = ["\n\n\n",
h("nav",{"id":"navbar","className":"hidden"},"\n  ",h("div",{"className":"nav-inner"},"\n    ",h("a",{"className":"logo","href":"#home"},"🎓 Skill Line"),"\n    ",h("ul",null,"\n      ","\n      ",h("li",null,h("a",{"href":"#home","data-link":"home"},h("span",{"className":"nav-icon"},h("svg",{"viewBox":"0 0 24 24","aria-hidden":"true"},h("path",{"d":"m3 10 9-7 9 7"}),h("path",{"d":"M5 9v12h14V9M9 21v-7h6v7"}))),h("span",{"className":"nav-label"},"Home"))),"\n      ",h("li",null,h("a",{"href":"#services","data-link":"services"},h("span",{"className":"nav-icon"},h("svg",{"viewBox":"0 0 24 24","aria-hidden":"true"},h("rect",{"x":"4","y":"4","width":"6","height":"6","rx":"1"}),h("rect",{"x":"14","y":"4","width":"6","height":"6","rx":"1"}),h("rect",{"x":"4","y":"14","width":"6","height":"6","rx":"1"}),h("rect",{"x":"14","y":"14","width":"6","height":"6","rx":"1"}))),h("span",{"className":"nav-label"},"Services"))),"\n      ",h("li",null,h("a",{"href":"#how","data-link":"how"},h("span",{"className":"nav-icon"},h("svg",{"viewBox":"0 0 24 24","aria-hidden":"true"},h("circle",{"cx":"12","cy":"12","r":"9"}),h("path",{"d":"M12 7v5l3 2"}))),h("span",{"className":"nav-label"},"How It Works"))),"\n      ","\n      ",h("li",null,h("a",{"href":"#request","data-link":"request"},h("span",{"className":"nav-icon"},h("svg",{"viewBox":"0 0 24 24","aria-hidden":"true"},h("path",{"d":"M7 17 17 7M8 7h9v9"}),h("path",{"d":"M5 5v14h14"}))),h("span",{"className":"nav-label"},"Request"))),"\n      ","\n      ",h("li",null,h("a",{"href":"#contact","data-link":"contact"},h("span",{"className":"nav-icon"},h("svg",{"viewBox":"0 0 24 24","aria-hidden":"true"},h("rect",{"x":"3","y":"5","width":"18","height":"14","rx":"2"}),h("path",{"d":"m4 7 8 6 8-6"}))),h("span",{"className":"nav-label"},"Contact"))),"\n      ","\n    "),"\n  "),"\n"),
"\n\n",
h("main",null,"\n\n  \n  ",h("section",{"className":"page hidden","id":"welcome"},"\n    ",h("div",{"className":"form-box welcome-box"},"\n      ",h("div",{"className":"brand"},"🎓 Skill Line"),"\n      ",h("h2",null,"Welcome to Skill Line"),"\n      ",h("p",{"className":"desc welcome-copy"},"A student marketplace to share skills and find the help you need."),"\n      ",h("div",{"className":"welcome-actions"},"\n        ",h("a",{"className":"btn","href":"#login"},"Login"),"\n        ",h("a",{"className":"btn btn-secondary","href":"#register"},"Create Account"),"\n      "),"\n    "),"\n  "),"\n  \n  ",h("section",{"className":"page hidden auth-screen","id":"register"},"\n    ",h("div",{"className":"auth-scene"},"\n      ",h("div",{"className":"auth-glow glow-one"}),h("div",{"className":"auth-glow glow-two"}),"\n      ","\n      ","\n      ",h("div",{"className":"glass-auth-card register-card"},"\n        ",h("a",{"className":"auth-brand","href":"#login"},h("span",{"className":"brand-mark"},"S")," Skill Line"),"\n        ",h("p",{"className":"auth-eyebrow"},"STUDENT COMMUNITY"),"\n        ",h("h1",null,"Create Account"),"\n        ",h("p",{"className":"auth-subtitle"},"Join Skill Line and discover skills, courses, and services around you."),"\n        ",h("nav",{"className":"auth-tabs","aria-label":"Account access"},"\n          ",h("a",{"className":"auth-tab","href":"#login"},"Sign In"),"\n          ",h("a",{"className":"auth-tab is-active","href":"#register","aria-current":"page"},"New Account"),"\n        "),"\n        ",h("form",{"id":"registerForm","noValidate":true},"\n          ",h("label",{"htmlFor":"reg-name"},"Full Name"),"\n          ",h("div",{"className":"auth-input-wrap"},h("span",null,"♙"),h("input",{"type":"text","id":"reg-name","name":"name","placeholder":"Your full name","autocomplete":"name","required":true})),"\n          ",h("label",{"htmlFor":"reg-email"},"Email Address"),"\n          ",h("div",{"className":"auth-input-wrap email-input"},h("span",{"aria-hidden":"true"},"✉"),h("input",{"type":"text","id":"reg-email","name":"email","placeholder":"yourname","autocomplete":"username","inputmode":"email","required":true}),h("span",{"className":"email-domain"},"@gmail.com")),"\n          ",h("div",{"className":"password-fields"},"\n            ",h("div",null,h("label",{"htmlFor":"reg-pass"},"Password"),h("div",{"className":"auth-input-wrap"},h("span",null,"▣"),h("input",{"type":"password","id":"reg-pass","name":"password","placeholder":"At least 6 characters","minLength":"6","autocomplete":"new-password","required":true}))),"\n            ",h("div",null,h("label",{"htmlFor":"reg-confirm"},"Confirm Password"),h("div",{"className":"auth-input-wrap"},h("span",null,"▣"),h("input",{"type":"password","id":"reg-confirm","name":"confirm","placeholder":"Repeat password","minLength":"6","autocomplete":"new-password","required":true}))),"\n          "),"\n          ",h("label",{"className":"terms-row"},h("input",{"type":"checkbox","name":"terms","required":true}),h("span",null,"I agree to the Terms and Privacy Policy")),"\n          ",h("p",{"className":"error"}),"\n          ",h("button",{"className":"auth-submit","type":"submit"},"Create Account ",h("span",null,"→")),"\n        "),"\n        ",h("p",{"className":"auth-switch"},"Already have an account? ",h("a",{"href":"#login"},"Sign in")),"\n      "),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden auth-screen","id":"login"},"\n    ",h("div",{"className":"auth-scene"},"\n      ",h("div",{"className":"auth-glow glow-one"}),h("div",{"className":"auth-glow glow-two"}),"\n      ","\n      ","\n      ",h("div",{"className":"glass-auth-card login-card-v3"},"\n        ",h("a",{"className":"auth-brand","href":"#login"},h("span",{"className":"brand-mark"},"S")," Skill Line"),"\n        ",h("p",{"className":"auth-eyebrow"},"STUDENT COMMUNITY"),"\n        ",h("h1",null,"Welcome Back"),"\n        ",h("p",{"className":"auth-subtitle"},"Sign in to explore skills, courses, and services around you."),"\n        ",h("nav",{"className":"auth-tabs","aria-label":"Account access"},"\n          ",h("a",{"className":"auth-tab is-active","href":"#login","aria-current":"page"},"Sign In"),"\n          ",h("a",{"className":"auth-tab","href":"#register"},"New Account"),"\n        "),"\n        ",h("form",{"id":"loginForm","noValidate":true},"\n          ",h("label",{"htmlFor":"log-email"},"Email Address"),"\n          ",h("div",{"className":"auth-input-wrap email-input"},h("span",{"aria-hidden":"true"},"✉"),h("input",{"type":"text","id":"log-email","name":"email","placeholder":"yourname","autocomplete":"username","inputmode":"email","required":true}),h("span",{"className":"email-domain"},"@gmail.com")),"\n          ",h("label",{"htmlFor":"log-pass"},"Password"),"\n          ",h("div",{"className":"auth-input-wrap"},h("span",null,"▣"),h("input",{"type":"password","id":"log-pass","name":"password","placeholder":"Enter your password","autocomplete":"current-password","required":true})),"\n          ",h("p",{"className":"error"}),"\n          ",h("button",{"className":"auth-submit","type":"submit"},"Sign In ",h("span",null,"→")),"\n        "),"\n        ",h("p",{"className":"auth-switch"},"New to Skill Line? ",h("a",{"href":"#register"},"Create an account")),"\n      "),"\n    "),"\n  "),"\n  \n  ",h("section",{"className":"page hidden","id":"home"},"\n    ",h("div",{"className":"wrap"},"\n      ",h("div",{"className":"hero"},"\n        ",h("h1",null,"Welcome to Skill Line"),"\n        ",h("p",null,"Your campus marketplace for sharing skills and finding reliable student services."),"\n        ",h("div",{"className":"search-box"},"\n          ",h("input",{"type":"text","id":"heroSearch","placeholder":"Search for a service..."}),"\n          ",h("button",{"type":"button","id":"heroBtn"},"Search"),"\n        "),"\n      "),"\n      ",h("section",{"className":"dashboard-home"},"\n        ",h("div",{"className":"dashboard-header"},"\n          ",h("div",null,"\n            ",h("p",{"className":"dashboard-kicker"},"SKILL LINE OVERVIEW"),"\n            ",h("h2",{"id":"dashboardWelcome"},"Welcome back"),"\n          "),"\n          ",h("div",{"className":"dashboard-actions"},"\n            ",h("a",{"className":"btn btn-secondary","href":"#services"},"Browse Services"),"\n            ",h("a",{"className":"btn","href":"#add"},"+ Offer a Service"),"\n          "),"\n        "),"\n        ",h("div",{"className":"grid dashboard-stats"},"\n          ",h("article",{"className":"card stat-card"},h("div",{"className":"stat-icon"},"◇"),h("p",{"className":"stat-label"},"Available Services"),h("strong",{"id":"statServices"},"0"),h("span",{"className":"stat-note"},"Listed across Skill Line")),"\n          ",h("article",{"className":"card stat-card"},h("div",{"className":"stat-icon"},"＋"),h("p",{"className":"stat-label"},"Your Listings"),h("strong",{"id":"statMyServices"},"0"),h("span",{"className":"stat-note"},"Services you have offered")),"\n          ",h("article",{"className":"card stat-card"},h("div",{"className":"stat-icon"},"▦"),h("p",{"className":"stat-label"},"Categories"),h("strong",{"id":"statCategories"},"0"),h("span",{"className":"stat-note"},"Areas to learn and share")),"\n          ",h("article",{"className":"card stat-card"},h("div",{"className":"stat-icon"},"♙"),h("p",{"className":"stat-label"},"Student Providers"),h("strong",{"id":"statProviders"},"0"),h("span",{"className":"stat-note"},"Students sharing their skills")),"\n          ",h("article",{"className":"card stat-card"},h("div",{"className":"stat-icon"},"★"),h("p",{"className":"stat-label"},"Average Rating"),h("strong",{"id":"statRating"},"0.0"),h("span",{"className":"stat-note"},"Across listed services")),"\n          ",h("article",{"className":"card stat-card"},h("div",{"className":"stat-icon"},"◎"),h("p",{"className":"stat-label"},"Learning Courses"),h("strong",{"id":"statCourses"},"0"),h("span",{"className":"stat-note"},"Courses available to explore")),"\n        "),"\n        ",h("div",{"className":"dashboard-panels"},"\n          ",h("section",{"className":"card chart-panel"},"\n            ",h("div",{"className":"panel-heading"},h("h3",null,"Services by Category"),h("span",null,"Current listings")),"\n            ",h("div",{"className":"category-chart","id":"categoryChart"}),"\n          "),"\n          ",h("section",{"className":"card about-panel"},"\n            ",h("div",{"className":"panel-heading"},h("h3",null,"Skill Line Community"),h("span",null,"Marketplace snapshot")),"\n            ",h("div",{"className":"community-visual"},"\n              ",h("div",{"className":"community-donut"},h("span",{"id":"communityTotal"},"0",h("strong",null,"Listings"))),"\n              ",h("div",{"className":"community-legend"},"\n                ",h("p",null,h("i",{"className":"legend-dot dot-blue"}),"Courses ",h("b",{"id":"communityCourses"},"0")),"\n                ",h("p",null,h("i",{"className":"legend-dot dot-cyan"}),"Services ",h("b",{"id":"communityServices"},"0")),"\n                ",h("p",null,h("i",{"className":"legend-dot dot-orange"}),"Skill areas ",h("b",{"id":"communityAreas"},"0")),"\n              "),"\n            "),"\n            ",h("p",null,"Skill Line helps students share skills, discover useful courses, and find support from their campus community."),"\n          "),"\n        "),"\n      "),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"services"},"\n    ",h("div",{"className":"wrap"},"\n      ",h("h2",{"className":"title"},"All Services"),"\n      ",h("div",{"className":"filters"},"\n        ",h("input",{"type":"text","id":"search","placeholder":"Search by name or category..."}),"\n        ",h("select",{"id":"category"}),"\n      "),"\n      ",h("div",{"className":"grid","id":"list"}),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"details"},"\n    ",h("div",{"className":"wrap"},"\n      ",h("h2",{"className":"title"},"Service Details"),"\n      ",h("div",{"id":"detail"}),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"request"},"\n    ",h("div",{"className":"form-box"},"\n      ",h("h2",null,"Request a Service"),"\n      ",h("form",{"id":"requestForm","noValidate":true},"\n        ",h("label",{"htmlFor":"req-service"},"Service"),"\n        ",h("select",{"id":"req-service","name":"service","required":true}),"\n        ",h("label",{"htmlFor":"req-name"},"Your Name"),"\n        ",h("input",{"type":"text","id":"req-name","name":"name","required":true}),"\n        ",h("label",{"htmlFor":"req-msg"},"Message"),"\n        ",h("textarea",{"id":"req-msg","name":"message","rows":"4","required":true}),"\n        ",h("button",{"type":"submit"},"Send Request"),"\n        ",h("p",{"className":"success hidden"},"✅ Your request has been sent successfully!"),"\n      "),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"profile"},"\n    ",h("div",{"className":"wrap"},"\n      ",h("h2",{"className":"title"},"My Profile"),"\n      ",h("div",{"className":"card profile-card profile-card-vertical"},"\n        ",h("label",{"className":"photo-upload","htmlFor":"profilePhotoInput"},"\n          ",h("img",{"id":"profilePhotoPreview","className":"profile-photo hidden","alt":"Profile photo"}),"\n          ",h("span",{"id":"profileInitials","className":"profile-avatar"},"S"),"\n          ",h("span",{"className":"photo-upload-text"},"＋ Add a profile photo"),"\n        "),"\n        ",h("input",{"id":"profilePhotoInput","className":"photo-file-input","type":"file","accept":"image/*"}),"\n        ",h("h2",{"id":"profileName"},"Student"),"\n        ",h("p",{"id":"profileEmail","className":"profile-email"}),"\n        ",h("div",{"className":"profile-divider"}),"\n        ",h("h3",{"className":"password-heading"},"Change Password"),"\n        ",h("form",{"id":"changePasswordForm","noValidate":true},"\n          ",h("label",{"htmlFor":"new-password"},"New Password"),"\n          ",h("input",{"type":"password","id":"new-password","name":"newPassword","minLength":"6","required":true}),"\n          ",h("label",{"htmlFor":"confirm-new-password"},"Confirm New Password"),"\n          ",h("input",{"type":"password","id":"confirm-new-password","name":"confirmNewPassword","minLength":"6","required":true}),"\n          ",h("p",{"className":"error"}),"\n          ",h("p",{"className":"success hidden"},"Password updated successfully."),"\n          ",h("button",{"type":"submit"},"Update Password"),"\n        "),"\n        ",h("p",{"className":"member-badge"},"Skill Line Member"),"\n      "),"\n    "),"\n  "),"\n  \n  ",h("section",{"className":"page hidden","id":"about"},"\n    ",h("div",{"className":"wrap"},"\n      ",h("h2",{"className":"title"},"About Us"),"\n      ",h("div",{"className":"card"},"\n        ",h("p",null,"Skill Line is a marketplace built for students of Borg El Arab Technological University. Students can offer their skills and find help from classmates in one place."),"\n      "),"\n      ",h("h2",{"className":"title"},"Our Team"),"\n      ",h("div",{"className":"grid"},"\n        ",h("div",{"className":"card team-card"},h("div",{"className":"team-initials"},"AE"),h("h3",null,"Abdelrhman Elsayed"),h("p",{"className":"desc"},"Head Skill Line Team")),"\n        ",h("div",{"className":"card team-card"},h("div",{"className":"team-initials"},"SM"),h("h3",null,"Saad Mohamed"),h("p",{"className":"desc"},"Skill Line Team")),"\n      ",h("div",{"className":"card team-card"},h("div",{"className":"team-initials"},"ZM"),h("h3",null,"Ziad Mahmoud"),h("p",{"className":"desc"},"Skill Line Team"))),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"contact"},"\n    ",h("div",{"className":"form-box"},"\n      ",h("h2",null,"Contact Us"),"\n      ",h("form",{"id":"contactForm","noValidate":true},"\n        ",h("label",{"htmlFor":"con-name"},"Name"),"\n        ",h("input",{"type":"text","id":"con-name","name":"name","required":true}),"\n        ",h("label",{"htmlFor":"con-email"},"Email"),"\n        ",h("input",{"type":"email","id":"con-email","name":"email","required":true}),"\n        ",h("label",{"htmlFor":"con-msg"},"Message"),"\n        ",h("textarea",{"id":"con-msg","name":"message","rows":"4","required":true}),"\n        ",h("button",{"type":"submit"},"Send"),"\n        ",h("p",{"className":"success hidden"},"✅ Your message has been sent!"),"\n      "),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"how"},"\n    ",h("div",{"className":"wrap"},"\n      ",h("h2",{"className":"title"},"How It Works"),"\n      ",h("div",{"className":"grid"},"\n        ",h("div",{"className":"card"},h("div",{"className":"step-num"},"1"),h("h3",null,"Search"),h("p",{"className":"desc"},"Browse services or search by name or category.")),"\n        ",h("div",{"className":"card"},h("div",{"className":"step-num"},"2"),h("h3",null,"Details"),h("p",{"className":"desc"},"Check the service name, description and price.")),"\n        ",h("div",{"className":"card"},h("div",{"className":"step-num"},"3"),h("h3",null,"Request"),h("p",{"className":"desc"},"Send a request using the request form.")),"\n        ",h("div",{"className":"card"},h("div",{"className":"step-num"},"4"),h("h3",null,"Get it done"),h("p",{"className":"desc"},"Send a request and agree on the service details with the student.")),"\n      "),"\n    "),"\n  "),"\n\n  \n  ",h("section",{"className":"page hidden","id":"add"},"\n    ",h("div",{"className":"form-box"},"\n      ",h("h2",null,"Offer a Service"),"\n      ",h("form",{"id":"addForm","noValidate":true},"\n        ",h("label",{"htmlFor":"add-title"},"Service Name"),"\n        ",h("input",{"type":"text","id":"add-title","name":"title","required":true}),"\n        ",h("label",{"htmlFor":"add-cat"},"Category"),"\n        ",h("select",{"id":"add-cat","name":"category","required":true}),"\n        ",h("label",{"htmlFor":"add-price"},"Price (EGP)"),"\n        ",h("input",{"type":"number","id":"add-price","name":"price","min":"1","required":true}),"\n        ",h("label",{"htmlFor":"add-desc"},"Description"),"\n        ",h("textarea",{"id":"add-desc","name":"description","rows":"3","required":true}),"\n        ",h("button",{"type":"submit"},"Add Service"),"\n        ",h("p",{"className":"success hidden"},"✅ Service added! You can see it in the Services page."),"\n      "),"\n    "),"\n  "),"\n\n"),
"\n\n",
h("footer",null," Skill line - by Abdelrhman Elsayed "),
"\n\n\n\n  \n"];

function LampIntro({ onPulled }) {
  const [lit, setLit] = React.useState(false);
  const [pulling, setPulling] = React.useState(false);
  const pull = () => {
    if (pulling) return;
    setPulling(true);
    setLit(true);
    window.setTimeout(onPulled, 1050);
  };
  return h('section', { className: 'lamp-intro' + (lit ? ' is-lit' : '') + (pulling ? ' is-pulling' : ''), 'aria-label': 'Skill Line welcome' },
    h('div', { className: 'lamp-room-glow' }),
    h('div', { className: 'lamp-scene' },
      h('div', { className: 'lamp-shade' }),
      h('div', { className: 'lamp-neck' }),
      h('div', { className: 'lamp-stem' }),
      h('div', { className: 'lamp-base' }),
      h('button', { className: 'lamp-pull', type: 'button', onClick: pull, 'aria-label': 'Pull the cord to open Skill Line', disabled: pulling },
        h('span', { className: 'lamp-cord' }),
        h('span', { className: 'lamp-pull-knob' })
      )
    ),
    h('div', { className: 'lamp-intro-copy' },
      h('span', { className: 'lamp-brand-mark' }, 'S'),
      h('p', null, 'Skill Line'),
      h('small', null, 'Pull the cord to begin')
    ),
    h('span', { className: 'lamp-screen-reader-hint' }, 'Pull the lamp cord to continue to login')
  );
}

function readActiveUser() {
  try { return JSON.parse(sessionStorage.getItem('currentUser') || 'null'); }
  catch { return null; }
}

function ProfileMenu({ page }) {
  const [user, setUser] = React.useState(readActiveUser);
  const [open, setOpen] = React.useState(false);
  const menuRef = React.useRef(null);
  React.useEffect(() => {
    const syncUser = () => setUser(readActiveUser());
    const closeOutside = event => { if (menuRef.current && !menuRef.current.contains(event.target)) setOpen(false); };
    const closeOnEscape = event => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('hashchange', syncUser);
    window.addEventListener('skillline:user-updated', syncUser);
    document.addEventListener('click', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('hashchange', syncUser);
      window.removeEventListener('skillline:user-updated', syncUser);
      document.removeEventListener('click', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);
  const name = user && user.name ? user.name : 'Student';
  const initials = name.trim().split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
  const avatar = (large) => user && user.photo
    ? h('img', { className: large ? 'profile-summary-photo' : 'profile-avatar-photo', src: user.photo, alt: '' })
    : h('span', { className: large ? 'profile-summary-initials' : 'profile-avatar-initials', 'aria-hidden': 'true' }, initials);
  const isAuthPage = ['login', 'register', 'welcome'].includes(page);
  return h('div', { className: 'profile-menu' + (user && !isAuthPage ? '' : ' is-guest') + (open ? ' is-open' : ''), ref: menuRef },
    h('button', { className: 'profile-avatar-button', type: 'button', 'aria-label': 'Open profile menu', 'aria-expanded': open, 'aria-controls': 'profileDropdown', onClick: () => setOpen(value => !value) }, avatar(false)),
    h('div', { className: 'profile-dropdown', id: 'profileDropdown' },
      h('div', { className: 'profile-summary' }, avatar(true), h('div', { className: 'profile-summary-text' }, h('strong', { id: 'topProfileName' }, name), h('span', { id: 'topProfileEmail' }, user ? user.email : ''))),
      h('a', { className: 'profile-menu-item', href: '#profile', onClick: () => setOpen(false) },
        h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('circle', { cx: '12', cy: '8', r: '3.5' }), h('path', { d: 'M5 20c.5-3.5 3-5.5 7-5.5s6.5 2 7 5.5' })), h('span', null, 'My Profile')),
      h('a', { className: 'profile-menu-item', href: '#about', onClick: () => setOpen(false) },
        h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('circle', { cx: '12', cy: '12', r: '9' }), h('path', { d: 'M12 11v5M12 8h.01' })), h('span', null, 'About')),
      h('a', { className: 'profile-menu-item logout', href: '#', id: 'logoutBtn', onClick: () => setOpen(false) },
        h('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }, h('path', { d: 'M10 17l5-5-5-5M15 12H3' }), h('path', { d: 'M13 4h6a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6' })), h('span', { className: 'nav-label' }, 'Sign Out'))
    )
  );
}

function pageFromHash() {
  const name = window.location.hash.slice(1).split('?')[0];
  return name || 'login';
}

function App() {
  const [introDone, setIntroDone] = React.useState(false);
  const [page, setPage] = React.useState('login');

  React.useEffect(() => {
    const syncPage = () => setPage(pageFromHash());
    window.addEventListener('hashchange', syncPage);
    if (window.location.hash !== '#login') window.location.hash = 'login';
    const legacy = document.createElement('script');
    legacy.src = 'script.js';
    legacy.onload = () => window.dispatchEvent(new Event('skillline:react-ready'));
    document.body.appendChild(legacy);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);

  React.useEffect(() => {
    const authPage = ['login', 'register', 'welcome'].includes(page);
    document.body.classList.toggle('auth', !introDone || authPage);
    document.body.classList.toggle('app', introDone && !authPage);
    document.querySelectorAll('.page').forEach(section => section.classList.toggle('hidden', section.id !== page));
    const nav = document.getElementById('navbar');
    if (nav) nav.classList.toggle('hidden', !introDone || authPage);
    if (introDone) window.scrollTo(0, 0);
  }, [page, introDone]);

  const enterLogin = () => {
    setPage('login');
    setIntroDone(true);
    if (window.location.hash !== '#login') window.location.hash = 'login';
  };

  return h(React.Fragment, null,
    !introDone && h(LampIntro, { onPulled: enterLogin }),
    h(ProfileMenu, { page }),
    h('div', { id: 'react-site', className: introDone ? 'is-open' : 'is-covered', 'aria-hidden': !introDone }, ...legacySite)
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(h(App));
