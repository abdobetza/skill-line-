// ملف JavaScript: يدير الحسابات والصفحات والبحث والنماذج والتخزين المحلي.
/* ========== DATA ========== */
// المجالات المتاحة في المنصة، مع رمز لكل مجال.
const categories = [
  { name: "Tutoring", icon: "📚" },
  { name: "Graphic Design", icon: "🎨" },
  { name: "Printing", icon: "🖨️" },
  { name: "Programming", icon: "💻" },
  { name: "Translation", icon: "🌐" },
  { name: "Photography", icon: "📷" },
  { name: "AI & Data Science", icon: "🤖" },
  { name: "Languages", icon: "🌐" },
  { name: "Video Editing", icon: "🎬" },
  { name: "Writing", icon: "✍️" },
  { name: "Career Guidance", icon: "🧭" },
  { name: "Business", icon: "📈" }
];

// بيانات تجريبية للخدمات والدورات التي تظهر عند فتح الموقع.
const services = [
  { id: 1, name: "Math & Physics Tutoring", category: "Tutoring", price: 150, rating: 4.8, author: "Ahmed Hassan", description: "One-to-one tutoring for first and second level students. Online or on campus." },
  { id: 2, name: "Logo & Brand Design", category: "Graphic Design", price: 300, rating: 4.9, author: "Sara Ali", description: "Professional logo design with 3 concepts and unlimited revisions." },
  { id: 3, name: "Fast Document Printing", category: "Printing", price: 2, rating: 4.5, author: "Omar Khaled", description: "Black and white or color printing per page. Delivery inside the campus." },
  { id: 4, name: "Web Development Help", category: "Programming", price: 200, rating: 4.7, author: "Mona Adel", description: "Learn HTML, CSS and JavaScript step by step with real examples." },
  { id: 5, name: "English to Arabic Translation", category: "Translation", price: 100, rating: 4.6, author: "Youssef Samir", description: "Accurate translation for reports, articles and academic papers." },
  { id: 6, name: "Event Photography", category: "Photography", price: 400, rating: 4.9, author: "Nada Tarek", description: "Photos for campus events, graduation and club activities." },
  { id: 7, name: "Project Binding", category: "Printing", price: 40, rating: 4.4, author: "Hana Mostafa", description: "Spiral and hard binding for graduation projects and reports." },
  { id: 8, name: "Poster & Social Media Design", category: "Graphic Design", price: 180, rating: 4.7, author: "Karim Nabil", description: "Posters and ready-to-publish posts for Facebook and Instagram." },
  { id: 9, name: "Introduction to Artificial Intelligence", category: "AI & Data Science", price: 250, rating: 4.8, author: "Skill Line Tutor", description: "A beginner-friendly course covering AI concepts, tools and practical examples." },
  { id: 10, name: "Python for Data Analysis", category: "AI & Data Science", price: 220, rating: 4.7, author: "Skill Line Tutor", description: "Learn Python basics and use them to organize and analyze data." },
  { id: 11, name: "English Conversation Practice", category: "Languages", price: 100, rating: 4.8, author: "Language Club", description: "Practice everyday English conversation in a supportive student group." },
  { id: 12, name: "Arabic Proofreading", category: "Writing", price: 80, rating: 4.6, author: "Writing Club", description: "Proofreading and editing for reports, presentations and student projects." },
  { id: 13, name: "Short Video Editing", category: "Video Editing", price: 180, rating: 4.7, author: "Media Club", description: "Learn basic editing techniques for short videos and social media content." },
  { id: 14, name: "CV and Career Preparation", category: "Career Guidance", price: 120, rating: 4.8, author: "Career Club", description: "Prepare a clear CV and practice for internship and job interviews." },
  { id: 15, name: "Business Plan Basics", category: "Business", price: 160, rating: 4.6, author: "Business Club", description: "Explore the key parts of a simple business plan and project pitch." }];

// يجمع الخدمات الافتراضية بالخدمات التي أضافها المستخدم وحُفظت في المتصفح.
function getServices() {
  const mine = JSON.parse(localStorage.getItem("myServices")) || [];
  return services.concat(mine);
}

// يعيد الرمز المناسب لاسم المجال.
function catIcon(name) {
  const c = categories.find(x => x.name === name);
  return c ? c.icon : "✨";
}

/* ========== AUTH ========== */
// يقرأ حسابات المستخدمين المحفوظة محليًا في هذا المتصفح.
function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

// ينشئ حسابًا جديدًا ويرفض البريد الإلكتروني المسجل مسبقًا.
function registerUser(name, email, password) {
  const users = getUsers();
  if (users.some(u => u.email === email)) {
    return { ok: false, msg: "This email is already registered" };
  }
  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  return { ok: true };
}

// يتحقق من البريد وكلمة المرور ثم يحفظ المستخدم الحالي للجلسة.
function loginUser(email, password) {
  const user = getUsers().find(u => u.email === email && u.password === password);
  if (!user) return { ok: false, msg: "Wrong email or password" };
  sessionStorage.setItem("currentUser", JSON.stringify(user));
  return { ok: true };
}

// يعيد بيانات المستخدم المسجل دخوله في الجلسة الحالية.
function currentUser() {
  return JSON.parse(sessionStorage.getItem("currentUser") || "null");
}

// ينهي الجلسة ويعيد المستخدم إلى صفحة الدخول.
function logout() {
  sessionStorage.removeItem("currentUser");
  window.location.hash = "login";
}

/* ========== HELPERS ========== */
// يبني HTML لبطاقة خدمة واحدة في صفحة الخدمات.
function cardHTML(s) {
  const short = s.description.length > 80 ? s.description.slice(0, 80) + "..." : s.description;
  return `<div class="card">
    <span class="tag">${catIcon(s.category)} ${s.category}</span>
    <h3>${s.name}</h3>
    <p class="desc">${short}</p>
    <p class="by">by ${s.author} · ⭐ ${s.rating}</p>
    <div class="card-foot">
      <span class="price">${s.price} EGP</span>
      <a class="btn" href="#details?id=${s.id}">View Details</a>
    </div>
  </div>`;
}

// يملأ قائمة اختيار المجالات في النماذج والفلاتر.
function fillCategories(select, firstText) {
  select.innerHTML = `<option value="">${firstText}</option>` +
    categories.map(c => `<option value="${c.name}">${c.name}</option>`).join("");
}

/* ========== PAGES ========== */
// يحدّث الأرقام والرسم البياني في الصفحة الرئيسية.
function renderHome() {
  const user = currentUser();
  const allServices = getServices();
  const myServices = allServices.filter(service => user && service.author === user.name);

  document.getElementById("dashboardWelcome").textContent = user ? `Welcome back, ${user.name}` : "Welcome to Skill Line";
  document.getElementById("statServices").textContent = allServices.length;
  document.getElementById("statMyServices").textContent = myServices.length;
  document.getElementById("statCategories").textContent = categories.length;
  const providers = new Set(allServices.map(service => service.author)).size;
  const average = allServices.reduce((sum, service) => sum + Number(service.rating || 0), 0) / Math.max(1, allServices.length);
  const courses = allServices.filter(service => /course|tutoring|practice|learning|python|artificial intelligence/i.test(service.name)).length;
  document.getElementById("statProviders").textContent = providers;
  document.getElementById("statRating").textContent = average.toFixed(1);
  document.getElementById("statCourses").textContent = courses;
  document.getElementById("communityTotal").innerHTML = `${allServices.length}<strong>Listings</strong>`;
  document.getElementById("communityCourses").textContent = courses;
  document.getElementById("communityServices").textContent = allServices.length - courses;
  document.getElementById("communityAreas").textContent = categories.length;

  const categoryCounts = categories.map(category => ({
    ...category,
    count: allServices.filter(service => service.category === category.name).length
  }));
  const maxCount = Math.max(1, ...categoryCounts.map(category => category.count));
  document.getElementById("categoryChart").innerHTML = categoryCounts.map(category => `
    <div class="chart-row">
      <span class="chart-name">${category.icon} ${category.name}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${(category.count / maxCount) * 100}%"></div></div>
      <strong>${category.count}</strong>
    </div>
  `).join("");
}

// يعرض اسم المستخدم وبريده وصورته أو الأحرف الأولى من اسمه.
function renderProfile() {
  const user = currentUser();
  const name = user ? user.name : "Student";
  document.getElementById("profileName").textContent = name;
  document.getElementById("profileEmail").textContent = user ? user.email : "";
  document.getElementById("profileInitials").textContent = name.trim().split(/\s+/).map(part => part[0]).join("").slice(0, 2).toUpperCase();
  const photo = document.getElementById("profilePhotoPreview");
  const initials = document.getElementById("profileInitials");
  photo.classList.toggle("hidden", !user || !user.photo);
  initials.classList.toggle("hidden", !!(user && user.photo));
  if (user && user.photo) photo.src = user.photo;
}

const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");

// يبحث في الخدمات ويطبق فلتر المجال ثم يعرض النتائج.
function showServices() {
  const q = searchBox.value.toLowerCase().trim();
  const c = categoryBox.value;
  const result = getServices().filter(s =>
    (s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)) &&
    (c === "" || s.category === c)
  );
  document.getElementById("list").innerHTML =
    result.length ? result.map(cardHTML).join("") : "<p>No services found.</p>";
}

// يجهز صفحة الخدمات ويقرأ كلمات البحث من رابط الصفحة.
function renderServices(params) {
  fillCategories(categoryBox, "All Categories");
  searchBox.value = params.get("q") || "";
  categoryBox.value = params.get("cat") || "";
  showServices();
}

// يعرض تفاصيل الخدمة التي يحددها رقمها في الرابط.
function renderDetails(params) {
  const id = Number(params.get("id"));
  const s = getServices().find(x => x.id === id);
  document.getElementById("detail").innerHTML = s
    ? `<div class="card">
        <span class="tag">${catIcon(s.category)} ${s.category}</span>
        <h2>${s.name}</h2>
        <p class="by">by ${s.author} · ⭐ ${s.rating}</p>
        <p class="desc">${s.description}</p>
        <p class="price">Price: ${s.price} EGP</p>
        <div class="card-foot">
          <a class="btn" href="#request?id=${s.id}">Request this service</a>
          <a href="#services">← Back to services</a>
        </div>
      </div>`
    : "<p>Service not found.</p>";
}

// يجهز قائمة الخدمات داخل نموذج الطلب.
function renderRequest(params) {
  const select = document.getElementById("req-service");
  const id = params.get("id");
  select.innerHTML = getServices()
    .map(s => `<option value="${s.id}" ${String(s.id) === id ? "selected" : ""}>${s.name}</option>`)
    .join("");
}

// يجهز قائمة المجالات في نموذج إضافة خدمة.
function renderAdd() {
  fillCategories(document.getElementById("add-cat"), "Choose...");
}

/* ========== ROUTER ========== */
const publicPages = ["welcome", "register", "login"];
const pageNames = ["welcome", "register", "login", "home", "services", "details", "request", "about", "contact", "how", "add", "profile"];

// موجه الصفحات: يختار الصفحة المناسبة ويتأكد من حالة تسجيل الدخول.
function route() {
  const hash = window.location.hash.slice(1);
  const [rawName, query] = hash.split("?");
  const params = new URLSearchParams(query || "");
  let name = pageNames.includes(rawName) ? rawName : "";
  const logged = currentUser() !== null;

  // Redirect rules
  if (name === "") { window.location.hash = logged ? "home" : "login"; return; }
  if (!logged && !publicPages.includes(name)) { window.location.hash = "login"; return; }
  if (logged && publicPages.includes(name)) { window.location.hash = "home"; return; }

  // Show only the current page
  document.querySelectorAll(".page").forEach(p => p.classList.toggle("hidden", p.id !== name));
  document.querySelectorAll(".success").forEach(s => s.classList.add("hidden"));
  document.querySelectorAll(".error").forEach(e => e.textContent = "");

  // Navbar + background
  const isAuth = publicPages.includes(name);
  document.body.classList.toggle("auth", isAuth);
  document.body.classList.toggle("app", !isAuth);
  document.getElementById("navbar").classList.toggle("hidden", isAuth);
  if (logged) {
    document.getElementById("logoutBtn").textContent = "Sign Out";
  }
  document.querySelectorAll("[data-link]").forEach(a => {
    const active = a.dataset.link === name || (name === "details" && a.dataset.link === "services");
    a.classList.toggle("active", active);
  });

  // Render the page content
  if (name === "home") renderHome();
  if (name === "services") renderServices(params);
  if (name === "details") renderDetails(params);
  if (name === "request") renderRequest(params);
  if (name === "add") renderAdd();
  if (name === "profile") renderProfile();

  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
window.addEventListener("load", route);

/* ========== EVENTS ========== */
document.getElementById("logoutBtn").addEventListener("click", function (e) {
  e.preventDefault();
  logout();
});

// Home search
const heroSearch = document.getElementById("heroSearch");
// ينقل كلمة البحث من الصفحة الرئيسية إلى صفحة الخدمات.
function goSearch() {
  window.location.hash = "services?q=" + encodeURIComponent(heroSearch.value.trim());
  heroSearch.value = "";
}
document.getElementById("heroBtn").addEventListener("click", goSearch);
heroSearch.addEventListener("keydown", e => { if (e.key === "Enter") goSearch(); });


// يضغط صورة الملف الشخصي قبل حفظها محليًا لتقليل حجمها.
document.getElementById("profilePhotoInput").addEventListener("change", function (e) {
  const file = e.target.files && e.target.files[0];
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = function () {
    const image = new Image();
    image.onload = function () {
      const maxSize = 480;
      const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      const user = currentUser();
      if (!user) return;
      const updatedUser = { ...user, photo: canvas.toDataURL("image/jpeg", 0.82) };
      sessionStorage.setItem("currentUser", JSON.stringify(updatedUser));
      localStorage.setItem("users", JSON.stringify(getUsers().map(account => account.email === user.email ? updatedUser : account)));
      renderProfile();
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
});
// Services search + filter
searchBox.addEventListener("input", showServices);
categoryBox.addEventListener("change", showServices);

// All forms (validation + actions)
// يتعامل مع إرسال نماذج التسجيل والدخول والملف الشخصي والخدمات.
document.querySelectorAll("form").forEach(form => {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const v = n => form.elements[n].value.trim();
    const err = form.querySelector(".error");
    const ok = form.querySelector(".success");

    // معالجة إنشاء حساب والتحقق من تطابق كلمتي المرور.
    if (form.id === "registerForm") {
      if (v("password") !== v("confirm")) { err.textContent = "Passwords do not match"; return; }
      const r = registerUser(v("name"), v("email"), v("password"));
      if (r.ok) {
        const user = getUsers().find(u => u.email === v("email"));
        sessionStorage.setItem("currentUser", JSON.stringify(user));
        form.reset();
        window.location.hash = "home";
      }
      else err.textContent = r.msg;
      return;
    }

    // تحديث كلمة المرور بعد التأكد من تطابق الجديدة والتأكيد.
    if (form.id === "changePasswordForm") {
      const user = currentUser();
      if (!user) {
        err.textContent = "Please sign in again to update your password.";
        return;
      }
      if (v("newPassword") !== v("confirmNewPassword")) {
        err.textContent = "New passwords do not match";
        return;
      }
      const updatedUser = { ...user, password: v("newPassword") };
      sessionStorage.setItem("currentUser", JSON.stringify(updatedUser));
      localStorage.setItem("users", JSON.stringify(getUsers().map(account => account.email === user.email ? updatedUser : account)));
      form.reset();
      ok.classList.remove("hidden");
      return;
    }

    // معالجة تسجيل الدخول وإظهار الخطأ إذا كانت البيانات غير صحيحة.
    if (form.id === "loginForm") {
      const r = loginUser(v("email"), v("password"));
      if (r.ok) { form.reset(); window.location.hash = "home"; }
      else err.textContent = r.msg;
      return;
    }

    // حفظ الخدمة الجديدة وربطها باسم المستخدم الحالي.
    if (form.id === "addForm") {
      const mine = JSON.parse(localStorage.getItem("myServices")) || [];
      mine.push({
        id: Date.now(), name: v("title"), category: v("category"),
        price: Number(v("price")), rating: "New", author: currentUser().name,
        description: v("description")
      });
      localStorage.setItem("myServices", JSON.stringify(mine));
    }

    // Request / Contact / Add: success message
    ok.classList.remove("hidden");
    form.reset();
  });
});
