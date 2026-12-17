const $ = s => document.querySelector(s);

// Transparent birthday elements in the background
["🎈","🎂","🎁","✨","🎀","🎈","🧁","💜","🎁","🎈"].forEach((c, i) => {
  const s = document.createElement("span");
  s.textContent = c;
  s.style.cssText = `left:${(i * 37) % 85}%;top:${i * 10}%;animation-delay:-${i}s`;
  $("#decor").append(s);
});

// A small, limited burst
function burst(n = 24) {
  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    b.className = "bit";
    b.textContent = ["✦","💜","✨"][i % 3];
    b.style.cssText = `left:${Math.random() * 95}%;color:#f0cf85;animation-delay:${Math.random()}s`;
    document.body.append(b);
    setTimeout(() => b.remove(), 5000);
  }
}

// Music: preloaded, and started directly by the tap
const song = $("#song"), mute = $("#mute");
const label = () => mute.textContent = song.paused ? "Play music" : "Pause music";
song.onplay = song.onpause = label;
$("#open").onclick = () => {
  song.play().catch(label);
  $("#gate").classList.add("gone");
  document.body.classList.remove("locked");
  mute.hidden = false;
  burst();
  startSlider();
};
mute.onclick = () => song.paused ? song.play() : song.pause();

// Photos slide towards the left, and can be swiped
const slider = $("#slider"), slides = [...slider.children], dots = $("#dots");
slides.forEach(() => dots.append(document.createElement("i")));
const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
const current = () => Math.round(slider.scrollLeft / step());
const mark = () => [...dots.children].forEach((d, i) => d.classList.toggle("on", i === current()));
slider.onscroll = mark;
mark();
let touched = 0;
slider.onpointerdown = slider.ontouchend = () => touched = Date.now();
function startSlider() {
  setInterval(() => {
    if (Date.now() - touched < 5000) return;
    slider.scrollTo({ left: ((current() + 1) % slides.length) * step(), behavior: "smooth" });
  }, 3200);
}

$("#envelope").onclick = e => { $("#letter").hidden = false; e.target.hidden = true; };
$("#cake").onclick = () => { $("#wish").textContent = "May every wish come true 💜"; burst(); };
