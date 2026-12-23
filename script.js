const $ = id => document.getElementById(id);
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);

function thumb(id) {
  const img = el("img", { src: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`, alt: "", loading: "lazy" });
  img.onerror = () => img.remove();
  return img;
}

// Click karne par hi video load hota hai
function card(v) {
  const box = el("article", { className: "card" });
  const btn = el("button", { className: "thumb", ariaLabel: "Play: " + v.title });
  btn.append(thumb(v.id));
  btn.onclick = () => {
    const wrap = el("div", { className: "thumb" });
    wrap.append(el("iframe", {
      src: `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1`,
      title: v.title, allow: "autoplay; encrypted-media; picture-in-picture",
      allowFullscreen: true, referrerPolicy: "strict-origin-when-cross-origin"
    }));
    btn.replaceWith(wrap);
  };
  box.append(btn, el("p", { textContent: v.title }),
    el("a", { href: "https://www.youtube.com/watch?v=" + v.id, target: "_blank", rel: "noopener", textContent: "YouTube par dekhein" }));
  return box;
}

const show = (id, list) => $(id).replaceChildren(...list.map(card));

document.querySelectorAll("[data-sub]").forEach(a => a.href = CHANNEL);
show("featured", [VIDEOS.find(v => v.id === FEATURED) || VIDEOS[0]]);
// Har din (India time) agla video
const day = Math.floor((Date.now() + 19800000) / 86400000);
show("daily", [VIDEOS[day % VIDEOS.length]]);
show("videoGrid", VIDEOS);
show("shortRow", SHORTS);

["Sabhi", ...new Set(VIDEOS.map(v => v.series))].forEach((name, i) => {
  const b = el("button", { textContent: name, ariaPressed: String(i === 0) });
  b.onclick = () => {
    [...$("filters").children].forEach(x => x.ariaPressed = String(x === b));
    show("videoGrid", VIDEOS.filter(v => i === 0 || v.series === name));
  };
  $("filters").append(b);
});

$("playGrid").replaceChildren(...PLAYLISTS.map(p => {
  const a = el("a", { className: "card", href: "https://www.youtube.com/playlist?list=" + p.id, target: "_blank", rel: "noopener" });
  const t = el("span", { className: "thumb" });
  t.append(thumb(p.cover));
  a.append(t, el("p", { textContent: p.title }));
  return a;
}));

if (adsOn) document.querySelectorAll(".ad").forEach(a => a.hidden = false);




$("storyRow").replaceChildren(...STORIES.map(s => {
  const a = el("a", {className: "story", href: s.link, target: "_blank", rel: "noopener"});
  const img = el("img", {src: s.image, alt: "", loading: "lazy"});
  img.onerror = () => img.remove();
  a.append(img, el("span", {textContent: s.title}));
  return a;
}));


show("latest", [VIDEOS[0]]);
