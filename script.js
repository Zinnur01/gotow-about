/* global document */
// Фрагменты данных трёх демо-сайтов: оформление, первый экран и порядок блоков.
const SITES = {
  coffee: {
    name: "Зерно и пар",
    alt: "Сайт кофейни «Зерно и пар»",
    data: {
      theme: {
        mode: "light",
        accent: "#b4532a",
        fonts: "lora-golos",
        radius: "small",
        frame: "none",
        photos: "color",
      },
      hero: {
        headline: "Кофе, ради которого *встают*",
        variant: "split",
      },
      blocks: [
        "services:list",
        "gallery:bento",
        "about",
        "reviews:cards",
        "lead:split",
        "contacts:split",
        "cta:plain",
      ],
    },
  },
  barber: {
    name: "Ровно",
    alt: "Сайт барбершопа «Ровно»",
    data: {
      theme: {
        mode: "dark",
        accent: "#ff7a1a",
        fonts: "oswald-inter",
        radius: "none",
        frame: "grid",
        photos: "mono",
      },
      hero: {
        headline: "Стрижём *ровно*",
        variant: "split",
      },
      blocks: [
        "ticker",
        "services:table",
        "gallery:tiles",
        "about",
        "reviews:tiles",
        "lead:split",
        "contacts:split",
      ],
    },
  },
  nails: {
    name: "Лак и точка",
    alt: "Сайт студии маникюра «Лак и точка»",
    data: {
      theme: {
        mode: "light",
        accent: "#c94f7c",
        fonts: "nunito",
        radius: "pill",
        frame: "none",
        photos: "color",
      },
      hero: {
        headline: "Аккуратно до *кончиков*",
        variant: "split",
      },
      blocks: [
        "services:list",
        "gallery:bento",
        "about",
        "reviews:cards",
        "lead:split",
        "contacts:split",
        "cta:plain",
      ],
    },
  },
};

const $ = (selector) => document.querySelector(selector);

/** JSON с подсветкой значений, без innerHTML. */
function code(value, indent = "") {
  if (typeof value !== "object") {
    const b = document.createElement("b");
    b.textContent = JSON.stringify(value);
    return [b];
  }
  const list = Array.isArray(value);
  const inner = indent + "  ";
  const rows = Object.entries(value).flatMap(([key, item], i, all) => [
    inner + (list ? "" : `${key}: `),
    ...code(item, inner),
    i < all.length - 1 ? ",\n" : "\n",
  ]);
  return [list ? "[\n" : "{\n", ...rows, indent + (list ? "]" : "}")];
}

function show(id) {
  const site = SITES[id];
  document.body.dataset.site = id;
  $("[data-code]").replaceChildren(...code(site.data));
  $("[data-shot]").src = `img/${id}.webp`;
  $("[data-shot]").alt = site.alt;
  $("[data-name]").textContent = `«${site.name}»`;
  $("[data-demo]").href = `https://demo-${id}.gotow.ru`;
}
for (const input of document.querySelectorAll("[name=site]"))
  input.addEventListener("change", () => show(input.value));
// После «Назад» браузер помнит выбор.
show($("[name=site]:checked").value);
