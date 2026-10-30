/* ================= CONFIG =================
 * SHOW_PHONE: set to true to show the phone number in the Contact section.
 * Example:  const SHOW_PHONE = true;
 * It is false by default so the number stays off the public site.
 */
const SHOW_PHONE = false;
const PHONE = "437-545-6100";

/* Certifications & training, grouped by status.
 * To add an item back, uncomment it (or add a new object) in the right group.
 * status: "completed" (certificates) | "training" (learning modules) | "progress"
 */
const CERTS = [
  { status: "completed", title: "Technical Support Fundamentals", issuer: "Google (Coursera)", date: "Oct 2026" },
  { status: "training", title: "Deploy Azure infrastructure by using JSON ARM templates", issuer: "Microsoft Learn", date: "Oct 25, 2026",
    note: "Completed, including hands-on deployment exercises.", fine: "Training module, not a Microsoft certification." },
  { status: "progress", title: "Junior IT Analyst Program", issuer: "NPower Canada", date: "Started Oct 2026",
    areas: ["Windows & Linux administration fundamentals", "Troubleshooting & technical support", "Networking & TCP/IP", "DNS, DHCP & network configuration", "Hardware & operating systems", "Active Directory concepts", "IT documentation", "Service management & support practices"] },
  { status: "progress", title: "CompTIA A+", issuer: "CompTIA", date: "In progress", note: "Preparing for Core 1 and Core 2 exams" }
];

const GROUPS = { completed: "Completed Certificates", training: "Completed Microsoft Learn Training", progress: "In Progress" };

function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }

function renderCerts() {
  const root = document.getElementById("cert-groups");
  if (!root) return;
  root.innerHTML = Object.entries(GROUPS).map(([key, label]) => {
    const items = CERTS.filter(c => c.status === key);
    if (!items.length) return "";
    return `<div class="cert-group"><h3 class="mono group-title"><span class="chip mono ${key === "progress" ? "prog" : key === "training" ? "train" : "live"}"><i class="dot"></i>${label}</span></h3>
      <div class="cert-list">${items.map(c => `
        <article class="cert reveal">
          <div class="cert-top"><h4>${esc(c.title)}</h4><span class="chip mono">${esc(c.date)}</span></div>
          <p class="org mono">${esc(c.issuer)}</p>
          ${c.note ? `<p class="small">${esc(c.note)}</p>` : ""}
          ${c.fine ? `<p class="fine mono">${esc(c.fine)}</p>` : ""}
          ${c.areas ? `<ul class="tags mono">${c.areas.map(a => `<li>${esc(a)}</li>`).join("")}</ul>` : ""}
        </article>`).join("")}</div></div>`;
  }).join("");
}

function renderPhone() {
  const list = document.getElementById("contact-list");
  if (!SHOW_PHONE || !list) return;
  const li = document.createElement("li");
  li.innerHTML = `<span>phone</span><a href="tel:+1${PHONE.replace(/\D/g, "")}">${PHONE}</a>`;
  list.insertBefore(li, list.children[1]);
}

function setupNav() {
  const btn = document.querySelector(".menu-btn"), links = document.getElementById("nav-links");
  const close = () => { links.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", () => btn.setAttribute("aria-expanded", String(links.classList.toggle("open"))));
  links.querySelectorAll("a").forEach(a => a.addEventListener("click", close));
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  const anchors = [...links.querySelectorAll('a[href^="#"]')];
  if (!anchors.length) return;
  const secs = anchors.map(a => document.querySelector(a.getAttribute("href")));
  const onScroll = () => {
    let cur = secs[0];
    secs.forEach(s => { if (s && scrollY >= s.offsetTop - 120) cur = s; });
    anchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur.id));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
}

function setupReveal() {
  const els = document.querySelectorAll(".reveal");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    els.forEach(e => e.classList.add("show")); return;
  }
  document.documentElement.classList.add("anim");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: 0.08 });
  els.forEach(e => io.observe(e));
}

renderCerts(); renderPhone(); setupNav(); setupReveal();
document.getElementById("year").textContent = new Date().getFullYear();
