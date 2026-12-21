const USER = "danieldantasdev";
const Q = "https://api.github.com/search/issues?q=";
const URLS = {
  prs: Q + "author:" + USER + "+type:pr&per_page=1",
  issues: Q + "author:" + USER + "+type:issue&per_page=1",
  po: Q + "author:" + USER + "+type:pr+is:open&per_page=1",
  io: Q + "author:" + USER + "+type:issue+is:open&per_page=1",
  commits: "https://api.github.com/search/commits?q=author:" + USER + "&per_page=1",
  repos: "https://api.github.com/search/repositories?q=user:" + USER + "+fork:true&per_page=1",
};

const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const SPACE = { light: "#0B1230", dark: "#070B1E" }, INK = "#FFFFFF", GRAY = "#FFFFFFC7", SUN = "#F5C26B";
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: GRAY, ...o });
const ROOT = { containerBackground: { linear: [SPACE, SPACE] }, tint: "#FFC9E1", color: INK, lineGap: 3, fullBleed: true, padding: 0, ...FULL };
const WIDE = { maxWidth: "infinity" }, LEFT = { ...WIDE, frameAlign: "leading" };

// 1 planet per kind, from the inner orbit out. d: its size in large
const KINDS = [
  { key: "prs", label: "PRs", long: "Pull requests", color: "#FFC9E1", d: 12, speed: 0.17, off: 0.1 },
  { key: "issues", label: "Issues", long: "Issues", color: "#FFFFFF", d: 10, speed: 0.11, off: 0.55 },
  { key: "commits", label: "Commits", long: "Commits", color: "#9C8CFF", d: 16, speed: 0.07, off: 0.3 },
  { key: "repos", label: "Repos", long: "Repositórios públicos", color: SUN, d: 10, speed: 0.05, off: 0.8 },
];
const fmt = (ctx, n) => (n == null ? "–" : n >= 10000 ? new Intl.NumberFormat(ctx.locale, { maximumSignificantDigits: 3 }).format(n / 1000) + "k" : new Intl.NumberFormat(ctx.locale).format(n));

const get = async name => {
  const r = await fetch(URLS[name], { headers: { Accept: "application/vnd.github+json" } });
  if (!r.ok) throw new Error("HTTP " + r.status + " for " + name + ": " + (await r.text()).slice(0, 200));
  const d = await r.json();
  if (typeof d?.total_count !== "number") throw new Error("Bad reply for " + name);
  return d;
};
const has = c => c && c.commits != null;
const val = (c, key) => (has(c) ? c[key] : null);

// THE SKY. The planets move every 4 hours, each at its own speed, back and forth along the parts of its orbit that stay clear of the words
const SLOT = 4 * 3600000;
const dice = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const clear = (x, y, pr, W, H, avoid) => x - pr >= 22 && y - pr >= 22 && x + pr <= W - 22 && y + pr <= H - 22 &&
  !avoid.some(([x0, y0, x1, y1]) => x + pr > x0 - 6 && x - pr < x1 + 6 && y + pr > y0 - 6 && y - pr < y1 + 6);
const dot = (x, y, d, fill, o = {}) => Circle({ fill, width: d, height: d, offset: { x: x - d / 2, y: y - d / 2 }, ...o });
const sky = (ctx, W, H, sx, sy, sunD, radii, scale, avoid) => {
  const slot = Math.floor(ctx.now / SLOT), kids = [], rnd = dice(7 + Math.round(W + H));
  for (let i = 0; i < 14; i++) {
    const x = rnd() * W, y = rnd() * H;
    if (clear(x, y, 2, W, H, avoid) && Math.hypot(x - sx, y - sy) > sunD / 2 + 10) kids.push(dot(x, y, i % 3 ? 2 : 3, { color: INK, opacity: 0.55 }));
  }
  [...new Set(radii)].forEach(r => kids.push(Circle({ stroke: { color: INK, opacity: 0.11 }, lineWidth: 1.2, width: 2 * r, height: 2 * r, offset: { x: sx - r, y: sy - r } })));
  kids.push(dot(sx, sy, sunD, SUN));
  kids.push(Icon("git-branch", { font: sunD > 30 ? 20 : 17, weight: "bold", color: "#4A3200", width: sunD, height: sunD, offset: { x: sx - sunD / 2, y: sy - sunD / 2 }, label: "Sol com um galho do Git" }));
  KINDS.forEach((k, i) => {
    const d = Math.round(k.d * scale), ok = [];
    for (let a = 0; a < 360; a += 3) {
      const x = sx + radii[i] * Math.cos(a * Math.PI / 180), y = sy + radii[i] * Math.sin(a * Math.PI / 180);
      if (clear(x, y, d / 2, W, H, avoid)) ok.push([x, y]);
    }
    if (!ok.length) return;
    const f = (slot * k.speed + k.off) % 1, along = f < 0.5 ? f * 2 : 2 - f * 2, [x, y] = ok[Math.min(ok.length - 1, Math.floor(along * ok.length))];
    kids.push(dot(x, y, d, k.color, { label: "Planeta de " + k.long }));
  });
  return ZStack({ align: "topLeading", width: W, height: H, frameAlign: "topLeading" }, kids);
};

const again = () => Button({ action: "refresh" }, Icon("arrow-clockwise", { label: "Atualizar", font: 17, color: GRAY, width: 32, height: 32, frameAlign: "topTrailing" }));
const corner = btn => ZStack({ padding: 20 }, btn);
const SEARCH = "https://github.com/search?q=";
const LINKS = { prs: SEARCH + "author%3A" + USER + "+is%3Apr&type=pullrequests", issues: SEARCH + "author%3A" + USER + "+is%3Aissue&type=issues", commits: SEARCH + "author%3A" + USER + "&type=commits", repos: "https://github.com/" + USER + "?tab=repositories" };
const total = c => (has(c) ? c.prs + c.issues + c.commits : null);
const detail = (ctx, k, c) => {
  if (!has(c)) return ctx.loadError ? "Sem dados agora" : "Buscando no GitHub";
  if (k.key === "prs") return fmt(ctx, c.po) + (c.po === 1 ? " aberto · " : " abertos · ") + fmt(ctx, c.prs - c.po) + " fechados";
  if (k.key === "issues") return fmt(ctx, c.io) + (c.io === 1 ? " aberta · " : " abertas · ") + fmt(ctx, c.issues - c.io) + " fechadas";
  if (k.key === "repos") return "Seus, incluindo forks";
  return "Em repositórios públicos";
};
const kindRow = (ctx, k, c, h) => Link(LINKS[k.key], HStack({ spacing: 12, height: h, ...LEFT },
  ZStack({ width: 16, height: 16 }, Circle({ fill: k.color, width: Math.min(16, k.d), height: Math.min(16, k.d) })),
  VStack({ align: "leading", spacing: 6, ...LEFT }, t(k.long, 17, "semibold"), second(detail(ctx, k, c), 15, LEFT)),
  t(fmt(ctx, val(c, k.key)), 20, "bold", { fixedSize: true, contentTransition: "numericText" })));
const hero = (ctx, c) => VStack({ align: "leading", spacing: 2 }, second("Contribuições no GitHub", 15), t(fmt(ctx, total(c)), 34, "bold", { contentTransition: "numericText", accentable: true }));
const cell = (ctx, k, c, w) => VStack({ align: "leading", spacing: 2, width: w, frameAlign: "leading" }, second(k.label, 15), t(fmt(ctx, val(c, k.key)), 28, "bold", { contentTransition: "numericText", accentable: true }));
const doneShare = (part, whole) => (whole > 0 ? (whole - part) / whole : 0);
const gauges = (ctx, c) => HStack({ spacing: 16, ...WIDE },
  [["PRs fechados", has(c) ? doneShare(c.po, c.prs) : 0, val(c, "prs")], ["Issues fechadas", has(c) ? doneShare(c.io, c.issues) : 0, val(c, "issues")]].map(([label, v, n]) =>
    HStack({ spacing: 12, ...LEFT },
      Gauge({ value: v, min: 0, max: 1, valueLabel: n ? Math.floor(v * 100) + "%" : "–", style: "circularCapacity", tint: "#FFC9E1" }),
      second(label, 15, { lineLimit: 2 }))));

widget = {
  layout: 2,
  initialState: { c: null },
  refreshMinutes: 60,
  async load(ctx) {
    const names = Object.keys(URLS), all = await Promise.all(names.map(get)), d = {};
    names.forEach((n, i) => (d[n] = all[i]));
    ctx.state.c = { prs: d.prs.total_count, issues: d.issues.total_count, commits: d.commits.total_count, repos: d.repos.total_count, po: d.po.total_count, io: d.io.total_count };
  },
  timeline(ctx) {
    const slot = Math.floor(ctx.now / SLOT);
    return [1, 2, 3, 4, 5, 6].map(i => ({ at: (slot + i) * SLOT + 1000, state: {} }));
  },
  leftOut: { small: ["refresh"] },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const { c } = ctx.state, f = ctx.family, W = ctx.width, H = ctx.height, btn = [W - 56, 16, W - 16, 56];
    if (f === "small") return ZStack({ ...ROOT, align: "topTrailing" },
      sky(ctx, W, H, 116, 70, 28, [34, 34, 34, 34], 0.6, [[0, 0, 140, 40], [0, 40, 98, 86], [0, 86, 128, H]]),
      VStack({ align: "leading", spacing: 0, ...FULL, padding: 20 },
        second("Pull requests", 15), t(fmt(ctx, val(c, "prs")), 34, "bold", { minScale: 0.6, contentTransition: "numericText", accentable: true }),
        Spacer({ minLength: 0 }),
        VStack({ align: "leading", spacing: 4 }, second("Issues " + fmt(ctx, val(c, "issues")), 13), second("Commits " + fmt(ctx, val(c, "commits")), 13), second("Repos " + fmt(ctx, val(c, "repos")), 13))));
    if (f === "medium") return ZStack({ ...ROOT, align: "topTrailing" },
      sky(ctx, W, H, W - 81, 81, 36, [28, 43, 58, 73], 0.85, [[0, 0, 210, H], btn]),
      VStack({ align: "leading", spacing: 12, ...FULL, padding: 20 },
        HStack({ spacing: 8, align: "top" }, cell(ctx, KINDS[0], c, 100), cell(ctx, KINDS[1], c, 80)),
        HStack({ spacing: 8, align: "top" }, cell(ctx, KINDS[2], c, 100), cell(ctx, KINDS[3], c, 80))),
      corner(again()));
    if (f === "extraWide") {
      const cw = (W - 72) / 2;
      return ZStack({ ...ROOT, align: "topTrailing" },
        sky(ctx, W, H, 20 + cw - 36, 74, 30, [20, 32, 44, 56], 0.85, [[0, 0, 232, 86], [0, 144, cw + 30, H], [cw + 40, 0, W, H], btn]),
        HStack({ spacing: 32, align: "top", ...FULL, padding: 20 },
          VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" }, hero(ctx, c), Spacer({ minLength: 16 }), t("Quanto já foi fechado", 17, "semibold", { padding: { bottom: 12 } }), gauges(ctx, c)),
          VStack({ spacing: 0, width: cw, maxHeight: "infinity", padding: { top: 36 } }, KINDS.map(k => kindRow(ctx, k, c, (H - 76) / 4)))),
        corner(again()));
    }
    const big = f === "extraLarge", rowH = big ? 80 : Math.floor((H - 40 - 61 - 16) / 4);
    return ZStack({ ...ROOT, align: "topTrailing" },
      sky(ctx, W, H, W - 96, 54, 28, [22, 29, 36, 43], 0.7, [[0, 0, 232, 86], [0, 94, W, H], btn]),
      VStack({ align: "leading", spacing: 16, ...FULL, padding: 20 },
        hero(ctx, c),
        VStack({ spacing: 0, ...WIDE }, KINDS.map(k => kindRow(ctx, k, c, rowH))),
        big ? VStack({ align: "leading", spacing: 12, ...FULL, frameAlign: "topLeading" }, t("Quanto já foi fechado", 17, "semibold"), gauges(ctx, c)) : null),
      corner(again()));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("git-pull-request", { font: 17, label: "Pull requests" }), Text(fmt(ctx, val(ctx.state.c, "prs")), { font: 17, weight: "semibold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => VStack({ align: "leading", spacing: 0, ...LEFT },
      Text("GitHub", { font: 15, weight: "semibold", lineLimit: 1 }),
      Text(fmt(ctx, val(ctx.state.c, "prs")) + " PRs · " + fmt(ctx, val(ctx.state.c, "issues")) + " issues", { font: 15, lineLimit: 1, minScale: 0.6 }),
      Text(fmt(ctx, val(ctx.state.c, "commits")) + " commits", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })),
    inline: ctx => Text(fmt(ctx, val(ctx.state.c, "prs")) + " PRs · " + fmt(ctx, val(ctx.state.c, "issues")) + " issues"),
  },
};
