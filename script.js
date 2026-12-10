// 1. Dark / light theme, remembered between visits
const root = document.documentElement;
const btn = document.getElementById("theme");

function setTheme(t) {
  root.setAttribute("data-theme", t);
  btn.textContent = t === "dark" ? "Light" : "Dark";
  try { localStorage.setItem("theme", t); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
btn.addEventListener("click", () => setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark"));

// 2. Footer year updates itself
document.getElementById("year").textContent = new Date().getFullYear();

// 3. Highlight the nav link of the section you are viewing
const links = document.querySelectorAll("nav a");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));

// 4. Scale the live previews so they always fill their card
function fitPreviews() {
  document.querySelectorAll(".view").forEach((v) => {
    const f = v.querySelector("iframe");
    f.style.transform = "scale(" + v.clientWidth / 1280 + ")";
  });
}
fitPreviews();
addEventListener("resize", fitPreviews);

// 5. Back-to-top arrow
const topBtn = document.getElementById("top");
addEventListener("scroll", () => topBtn.classList.toggle("show", scrollY > 400), { passive: true });
topBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
