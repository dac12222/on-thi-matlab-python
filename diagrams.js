// Crisp inline SVG diagrams for Chapter 4 (MATLAB Plots) & Chapter 6 (Simulink)
window.renderDiagram = function(key) {
  if (!key) return "";

  // Helper for standard 2D MATLAB axes
  function makePlot({ title = "", xMin = 0, xMax = 1, yMin = 0, yMax = 1, xTicks = [], yTicks = [], grid = true, gridDash = "", content = "", w = 360, h = 230, pad = { l: 48, r: 18, t: 28, b: 32 } }) {
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const sx = x => pad.l + ((x - xMin) / (xMax - xMin)) * pw;
    const sy = y => pad.t + ph - ((y - yMin) / (yMax - yMin)) * ph;

    let svg = `<svg viewBox="0 0 ${w} ${h}" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff" rx="6"/>`;
    if (title) {
      svg += `<text x="${pad.l + pw / 2}" y="17" text-anchor="middle" font-size="12" font-weight="600" fill="#111">${title}</text>`;
    }
    svg += `<rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}" fill="#fff" stroke="#222" stroke-width="1"/>`;

    xTicks.forEach(xt => {
      const x = sx(xt.v !== undefined ? xt.v : xt);
      const label = xt.l !== undefined ? xt.l : xt;
      if (grid) svg += `<line x1="${x}" y1="${pad.t}" x2="${x}" y2="${pad.t + ph}" stroke="#999" stroke-width="0.6" ${gridDash ? `stroke-dasharray="${gridDash}"` : ""}/>`;
      svg += `<line x1="${x}" y1="${pad.t + ph}" x2="${x}" y2="${pad.t + ph - 4}" stroke="#222" stroke-width="1"/>`;
      svg += `<text x="${x}" y="${pad.t + ph + 14}" text-anchor="middle" font-size="10" fill="#222">${label}</text>`;
    });
    yTicks.forEach(yt => {
      const y = sy(yt.v !== undefined ? yt.v : yt);
      const label = yt.l !== undefined ? yt.l : yt;
      if (grid) svg += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + pw}" y2="${y}" stroke="#999" stroke-width="0.6" ${gridDash ? `stroke-dasharray="${gridDash}"` : ""}/>`;
      svg += `<line x1="${pad.l}" y1="${y}" x2="${pad.l + 4}" y2="${y}" stroke="#222" stroke-width="1"/>`;
      svg += `<text x="${pad.l - 6}" y="${y + 3}" text-anchor="end" font-size="10" fill="#222">${label}</text>`;
    });

    svg += `<g clip-path="url(#clip_${key})">${typeof content === "function" ? content(sx, sy, pw, ph, pad) : content}</g>`;
    svg += `<defs><clipPath id="clip_${key}"><rect x="${pad.l}" y="${pad.t}" width="${pw}" height="${ph}"/></clipPath></defs>`;
    svg += `</svg>`;
    return svg;
  }

  function makePie(slices, colors, explodes, labels) {
    const w = 320, h = 230, cx = 160, cy = 115, r = 78;
    const total = slices.reduce((a, b) => a + b, 0);
    // MATLAB pie starts at 90 deg (top) and goes counter-clockwise
    let angle = Math.PI / 2;
    let svg = `<svg viewBox="0 0 ${w} ${h}" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect width="${w}" height="${h}" fill="#ffffff" rx="6"/>`;
    slices.forEach((val, idx) => {
      const sweep = (val / total) * Math.PI * 2;
      const start = angle;
      const end = angle + sweep;
      const mid = (start + end) / 2;
      const ex = (explodes && explodes[idx]) ? 10 : 0;
      const ox = cx + ex * Math.cos(mid);
      const oy = cy - ex * Math.sin(mid);
      const x1 = ox + r * Math.cos(start);
      const y1 = oy - r * Math.sin(start);
      const x2 = ox + r * Math.cos(end);
      const y2 = oy - r * Math.sin(end);
      const largeArc = sweep > Math.PI ? 1 : 0;
      svg += `<path d="M ${ox} ${oy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 0 ${x2} ${y2} Z" fill="${colors[idx % colors.length]}" stroke="#222" stroke-width="0.9"/>`;
      const lx = ox + (r + 22) * Math.cos(mid);
      const ly = oy - (r + 18) * Math.sin(mid);
      const lbl = labels ? labels[idx] : `${Math.round((val / total) * 100)}%`;
      svg += `<text x="${lx}" y="${ly + 3}" text-anchor="middle" font-size="10.5" fill="#111">${lbl}</text>`;
      angle = end;
    });
    svg += `</svg>`;
    return svg;
  }

  // Chapter 4 Plots
  if (key === "plot_4_2_11") {
    return makePlot({
      title: "DIEN AP AC", xMin: 0, xMax: 1, yMin: 0, yMax: 1,
      xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], grid: true
    });
  }

  if (key === "plot_4_2_12") {
    return makePlot({
      xMin: 1, xMax: 11, yMin: 0, yMax: 1,
      xTicks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
      yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], grid: true, gridDash: "3,3",
      content: (sx, sy) => `<line x1="${sx(1)}" y1="${sy(0)}" x2="${sx(11)}" y2="${sy(1)}" stroke="#1d4ed8" stroke-width="1.8"/>`
    });
  }

  if (key === "plot_4_3_1") {
    return makePlot({
      xMin: 0, xMax: 160, yMin: -1, yMax: 1,
      xTicks: [0, 20, 40, 60, 80, 100, 120, 140, 160],
      yTicks: [-1, -0.6, -0.2, 0, 0.2, 0.6, 1], grid: true,
      content: (sx, sy) => {
        let pts = [];
        for (let i = 0; i <= 150; i++) {
          const t = -0.1 * i;
          pts.push(`${sx(i + 1).toFixed(1)},${sy(Math.sin(t)).toFixed(1)}`);
        }
        return `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.6" points="${pts.join(" ")}"/>`;
      }
    });
  }

  if (key === "plot_4_3_2") {
    return makePlot({
      xMin: -6, xMax: 6, yMin: -10, yMax: 10,
      xTicks: [-6, -4, -2, 0, 2, 4, 6], yTicks: [-10, -6, -2, 0, 2, 6, 10], grid: true,
      content: (sx, sy) => {
        let bars = `<line x1="${sx(-6)}" y1="${sy(0)}" x2="${sx(6)}" y2="${sy(0)}" stroke="#222" stroke-width="1"/>`;
        for (let y = -5; y <= 5.01; y += 0.4) {
          const h = 2 * y;
          const x = sx(y) - 3.5;
          const top = sy(Math.max(0, h));
          const bot = sy(Math.min(0, h));
          bars += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="7" height="${Math.max(0.5, bot - top).toFixed(1)}" fill="#00008b" stroke="#111" stroke-width="0.4"/>`;
        }
        return bars;
      }
    });
  }

  if (key === "plot_4_3_3") {
    return makePlot({
      xMin: 0.4, xMax: 3.6, yMin: 0, yMax: 9,
      xTicks: [1, 2, 3], yTicks: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], grid: false,
      content: (sx, sy) => {
        const groups = [[1, 2, 3], [2, 5, 6], [7, 6, 9]];
        const colors = ["#00008b", "#86efac", "#7f1d1d"];
        let out = "";
        groups.forEach((g, gi) => {
          const cx = sx(gi + 1);
          g.forEach((val, bi) => {
            const x = cx + (bi - 1) * 18 - 7;
            const top = sy(val);
            out += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="14" height="${(sy(0) - top).toFixed(1)}" fill="${colors[bi]}" stroke="#222" stroke-width="0.7"/>`;
          });
        });
        return out;
      }
    });
  }

  if (key === "plot_4_3_4") {
    return makePlot({
      xMin: 0, xMax: 7, yMin: -1, yMax: 1,
      xTicks: [0, 1, 2, 3, 4, 5, 6, 7], yTicks: [-1, -0.5, 0, 0.5, 1], grid: true,
      content: (sx, sy) => {
        let pts = [], marks = "";
        for (let i = 0; i <= 40; i++) {
          const t = (i * Math.PI) / 20;
          const x = sx(t), y = sy(Math.cos(t));
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          marks += `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11" fill="#dc2626">*</text>`;
        }
        return `<polyline fill="none" stroke="#dc2626" stroke-width="1.2" points="${pts.join(" ")}"/>${marks}`;
      }
    });
  }

  if (key === "plot_4_3_5") {
    return makePlot({
      title: "× 10¹⁵ (trục Y)", xMin: 0, xMax: 7, yMin: -5, yMax: 20,
      xTicks: [0, 1, 2, 3, 4, 5, 6, 7], yTicks: [-5, 0, 5, 10, 15, 20], grid: true,
      content: (sx, sy) => {
        let pts = [], marks = "";
        for (let i = 0; i <= 40; i++) {
          const t = (i * Math.PI) / 20;
          let v = 0;
          if (i === 10) v = 16.3;
          else if (i === 30) v = 5.4;
          const x = sx(t), y = sy(v);
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          marks += `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11" fill="#dc2626">*</text>`;
        }
        return `<polyline fill="none" stroke="#dc2626" stroke-width="1.1" points="${pts.join(" ")}"/>${marks}`;
      }
    });
  }

  if (key === "plot_4_3_9") {
    return makePlot({
      xMin: 0.4, xMax: 4.6, yMin: 0, yMax: 250,
      xTicks: [1, 2, 3, 4], yTicks: [0, 50, 100, 150, 200, 250], grid: false,
      content: (sx, sy) => {
        const vals = [100, 120, 200, 250];
        return vals.map((v, i) => {
          const x = sx(i + 1) - 20;
          const top = sy(v);
          return `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="40" height="${(sy(0) - top).toFixed(1)}" fill="#00008b" stroke="#111" stroke-width="0.7"/>`;
        }).join("");
      }
    });
  }

  if (key === "plot_4_3_10") {
    return makePlot({
      xMin: 0, xMax: 160, yMin: -100, yMax: 250,
      xTicks: [0, 20, 40, 60, 80, 100, 120, 140, 160], yTicks: [-100, -50, 0, 50, 100, 150, 200, 250], grid: true,
      content: (sx, sy) => {
        let pts = [];
        for (let i = 0; i <= 150; i++) {
          const t = -0.1 * i;
          let v = Math.tan(t);
          v = Math.max(-95, Math.min(230, v));
          pts.push(`${sx(i + 1).toFixed(1)},${sy(v).toFixed(1)}`);
        }
        return `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.3" points="${pts.join(" ")}"/>`;
      }
    });
  }

  if (key === "plot_4_3_11") {
    return makePie([25, 25, 50], ["#00008b", "#86efac", "#7f1d1d"]);
  }
  if (key === "plot_4_3_12") {
    return makePie([1, 2, 3, 4], ["#00008b", "#00e5ff", "#facc15", "#7f1d1d"], [0, 1, 0, 1]);
  }
  if (key === "plot_4_3_13") {
    return makePie([12, 20, 15, 25, 78], ["#00008b", "#0284c7", "#86efac", "#f97316", "#7f1d1d"]);
  }
  if (key === "plot_4_3_14") {
    return makePie([1, 4, 3, 2], ["#00008b", "#00e5ff", "#facc15", "#7f1d1d"], [0, 1, 0, 1]);
  }

  if (key === "plot_4_3_15") {
    // 3D detached bar chart isometric schematic
    const y = [[7, 6, 5], [6, 8, 1], [4, 5, 9], [2, 3, 4]];
    const colColors = ["#1d4ed8", "#4ade80", "#991b1b"];
    let svg = `<svg viewBox="0 0 320 210" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect width="320" height="210" fill="#e5e7eb" rx="6"/>`;
    // Floor & back walls
    svg += `<polygon points="75,140 160,185 260,148 175,103" fill="#fff" stroke="#666" stroke-width="0.8"/>`;
    svg += `<polygon points="75,55 175,18 175,103 75,140" fill="#fafafa" stroke="#666" stroke-width="0.8"/>`;
    svg += `<polygon points="175,18 260,63 260,148 175,103" fill="#f3f4f6" stroke="#666" stroke-width="0.8"/>`;
    // Isometric projection helper (r: 0..3, c: 0..2, h: 0..10)
    const proj = (r, c, h) => [
      100 + r * 20 + c * 32,
      138 + r * 11 - c * 11 - h * 7.5
    ];
    for (let c = 2; c >= 0; c--) {
      for (let r = 0; r < 4; r++) {
        const val = y[r][c];
        const [x, yb] = proj(r, c, 0);
        const [, yt] = proj(r, c, val);
        const dx = 12, dy = 6;
        const fill = colColors[c];
        // Front-left face
        svg += `<polygon points="${x},${yt} ${x + dx},${yt + dy} ${x + dx},${yb + dy} ${x},${yb}" fill="${fill}" stroke="#111" stroke-width="0.6"/>`;
        // Front-right face
        svg += `<polygon points="${x + dx},${yt + dy} ${x + 2 * dx},${yt} ${x + 2 * dx},${yb} ${x + dx},${yb + dy}" fill="${fill}" fill-opacity="0.82" stroke="#111" stroke-width="0.6"/>`;
        // Top face
        svg += `<polygon points="${x},${yt} ${x + dx},${yt - dy} ${x + 2 * dx},${yt} ${x + dx},${yt + dy}" fill="${fill}" fill-opacity="0.65" stroke="#111" stroke-width="0.6"/>`;
      }
    }
    svg += `<text x="58" y="65" font-size="10" fill="#111">10</text><text x="62" y="102" font-size="10" fill="#111">5</text><text x="62" y="140" font-size="10" fill="#111">0</text>`;
    svg += `<text x="105" y="176" font-size="10" fill="#111">1  2  3  4</text><text x="195" y="182" font-size="10" fill="#111">1   2   3</text>`;
    svg += `<text x="160" y="199" text-anchor="middle" font-size="10.5" fill="#374151">bar3(y, 'detached') - Ô đầu tiên (221)</text>`;
    svg += `</svg>`;
    return svg;
  }

  if (key === "plot_4_3_16") {
    return makePlot({
      xMin: 0, xMax: 80, yMin: -1.6, yMax: 0,
      xTicks: [0, 10, 20, 30, 40, 50, 60, 70, 80], yTicks: [-1.6, -1.2, -0.8, -0.4, 0], grid: true,
      content: (sx, sy) => {
        let pts = [];
        for (let i = 0; i <= 75; i++) {
          const t = -0.2 * i;
          pts.push(`${sx(i + 1).toFixed(1)},${sy(Math.atan(t)).toFixed(1)}`);
        }
        return `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.6" points="${pts.join(" ")}"/>`;
      }
    });
  }

  if (key === "plot_4_3_17") {
    return makePlot({
      xMin: 0, xMax: 7, yMin: 0, yMax: 2,
      xTicks: [0, 1, 2, 3, 4, 5, 6, 7], yTicks: [0, 0.5, 1, 1.5, 2], grid: true,
      content: (sx, sy) => {
        let pts = [], marks = "";
        for (let i = 0; i <= 40; i++) {
          const t = (i * Math.PI) / 20;
          const v = t <= 1 ? Math.acos(t) : 0;
          const x = sx(t), y = sy(v);
          pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
          marks += `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="middle" font-size="11" fill="#1d4ed8">*</text>`;
        }
        return `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.2" points="${pts.join(" ")}"/>${marks}`;
      }
    });
  }

  if (key === "plot_4_3_18") {
    return makePlot({
      xMin: -6, xMax: 9, yMin: -10, yMax: 20,
      xTicks: [-4, -2, 0, 2, 4, 6, 8], yTicks: [-10, -5, 0, 5, 10, 15, 20], grid: false,
      content: (sx, sy) => {
        let out = `<line x1="${sx(-6)}" y1="${sy(0)}" x2="${sx(9)}" y2="${sy(0)}" stroke="#222" stroke-width="0.9"/>`;
        for (let x = -5; x <= 8.01; x += 0.5) {
          const h = 2 * x;
          const top = sy(Math.max(0, h));
          const bot = sy(Math.min(0, h));
          out += `<rect x="${(sx(x) - 3.8).toFixed(1)}" y="${top.toFixed(1)}" width="7.6" height="${Math.max(0.5, bot - top).toFixed(1)}" fill="#0284c7" stroke="#111" stroke-width="0.4"/>`;
        }
        return out;
      }
    });
  }

  if (key === "plot_4_4_3") {
    let svg = `<svg viewBox="0 0 340 240" class="diagram-svg" xmlns="http://www.w3.org/2000/svg"><rect width="340" height="240" fill="#fff" rx="6"/>`;
    // Top empty axes (2,1,1)
    svg += `<g transform="translate(45,18)"><line x1="0" y1="0" x2="0" y2="85" stroke="#222"/><line x1="0" y1="85" x2="260" y2="85" stroke="#222"/>`;
    svg += `<text x="-6" y="4" text-anchor="end" font-size="9">1</text><text x="-6" y="46" text-anchor="end" font-size="9">0.5</text><text x="-6" y="88" text-anchor="end" font-size="9">0</text>`;
    svg += `<text x="0" y="98" text-anchor="middle" font-size="9">0</text><text x="130" y="98" text-anchor="middle" font-size="9">0.5</text><text x="260" y="98" text-anchor="middle" font-size="9">1</text></g>`;
    // Bottom plotted axes (2,1,2) x=[2 4 6]
    svg += `<g transform="translate(45,132)"><rect width="260" height="82" fill="#fff" stroke="#222"/>`;
    svg += `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.6" points="0,82 130,41 260,0"/>`;
    svg += `<text x="-6" y="4" text-anchor="end" font-size="9">6</text><text x="-6" y="44" text-anchor="end" font-size="9">4</text><text x="-6" y="85" text-anchor="end" font-size="9">2</text>`;
    svg += `<text x="0" y="95" text-anchor="middle" font-size="9">1</text><text x="130" y="95" text-anchor="middle" font-size="9">2</text><text x="260" y="95" text-anchor="middle" font-size="9">3</text></g>`;
    svg += `</svg>`;
    return svg;
  }

  if (key === "plot_4_4_5") {
    return makePlot({
      xMin: 1, xMax: 6, yMin: 1, yMax: 6,
      xTicks: [{ v: 1, l: "10¹" }, { v: 2, l: "10²" }, { v: 3, l: "10³" }, { v: 4, l: "10⁴" }, { v: 5, l: "10⁵" }, { v: 6, l: "10⁶" }],
      yTicks: [{ v: 1, l: "10¹" }, { v: 2, l: "10²" }, { v: 3, l: "10³" }, { v: 4, l: "10⁴" }, { v: 5, l: "10⁵" }, { v: 6, l: "10⁶" }],
      grid: true,
      content: (sx, sy) => {
        let minor = "";
        for (let dec = 1; dec < 6; dec++) {
          for (let m = 2; m <= 9; m++) {
            const v = dec + Math.log10(m);
            minor += `<line x1="${sx(v).toFixed(1)}" y1="${sy(6)}" x2="${sx(v).toFixed(1)}" y2="${sy(1)}" stroke="#cbd5e1" stroke-width="0.5"/>`;
            minor += `<line x1="${sx(1)}" y1="${sy(v).toFixed(1)}" x2="${sx(6)}" y2="${sy(v).toFixed(1)}" stroke="#cbd5e1" stroke-width="0.5"/>`;
          }
        }
        return minor + `<line x1="${sx(1)}" y1="${sy(1)}" x2="${sx(6)}" y2="${sy(6)}" stroke="#1d4ed8" stroke-width="1.8"/>`;
      }
    });
  }

  if (key === "plot_4_4_7") {
    let svg = `<svg viewBox="0 0 360 220" class="diagram-svg" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="220" fill="#f3f4f6" rx="6"/>`;
    // Bottom-left subplot(2,2,3): x=[2 4 8]
    svg += `<g transform="translate(36,115)"><rect width="128" height="82" fill="#fff" stroke="#333"/>`;
    svg += `<polyline fill="none" stroke="#0284c7" stroke-width="1.6" points="0,82 64,54.7 128,0"/>`;
    svg += `<text x="-5" y="4" text-anchor="end" font-size="9">8</text><text x="-5" y="31" text-anchor="end" font-size="9">6</text><text x="-5" y="58" text-anchor="end" font-size="9">4</text><text x="-5" y="84" text-anchor="end" font-size="9">2</text>`;
    svg += `<text x="0" y="95" text-anchor="middle" font-size="9">1</text><text x="64" y="95" text-anchor="middle" font-size="9">2</text><text x="128" y="95" text-anchor="middle" font-size="9">3</text></g>`;
    // Right full-height empty subplot(1,2,2)
    svg += `<g transform="translate(206,18)"><rect width="128" height="179" fill="#fff" stroke="none"/><line x1="0" y1="0" x2="0" y2="179" stroke="#333"/><line x1="0" y1="179" x2="128" y2="179" stroke="#333"/>`;
    svg += `<text x="-5" y="4" text-anchor="end" font-size="9">1</text><text x="-5" y="92" text-anchor="end" font-size="9">0.5</text><text x="-5" y="181" text-anchor="end" font-size="9">0</text>`;
    svg += `<text x="0" y="192" text-anchor="middle" font-size="9">0</text><text x="64" y="192" text-anchor="middle" font-size="9">0.5</text><text x="128" y="192" text-anchor="middle" font-size="9">1</text></g>`;
    svg += `</svg>`;
    return svg;
  }

  if (key === "plot_4_4_9") {
    return makePie([1, 2, 3], ["#00008b", "#86efac", "#7f1d1d"], [0, 0, 0], ["%dongdien- I1", "%dongdien- I3", "%dongdien- I2"]);
  }

  if (key === "plot_4_4_12") {
    let svg = `<svg viewBox="0 0 360 210" class="diagram-svg" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="210" fill="#fff" rx="6"/>`;
    // Left empty subplot(1,2,1)
    svg += `<g transform="translate(36,18)"><line x1="0" y1="0" x2="0" y2="165" stroke="#222"/><line x1="0" y1="165" x2="128" y2="165" stroke="#222"/>`;
    svg += `<text x="-5" y="4" text-anchor="end" font-size="9">1</text><text x="-5" y="86" text-anchor="end" font-size="9">0.5</text><text x="-5" y="168" text-anchor="end" font-size="9">0</text>`;
    svg += `<text x="0" y="179" text-anchor="middle" font-size="9">0</text><text x="64" y="179" text-anchor="middle" font-size="9">0.5</text><text x="128" y="179" text-anchor="middle" font-size="9">1</text></g>`;
    // Right plotted subplot(1,2,2) x=[2 4 8]
    svg += `<g transform="translate(206,18)"><rect width="128" height="165" fill="#fff" stroke="#222"/>`;
    svg += `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.6" points="0,165 64,110 128,0"/>`;
    svg += `<text x="-5" y="4" text-anchor="end" font-size="9">8</text><text x="-5" y="58" text-anchor="end" font-size="9">6</text><text x="-5" y="113" text-anchor="end" font-size="9">4</text><text x="-5" y="168" text-anchor="end" font-size="9">2</text>`;
    svg += `<text x="0" y="179" text-anchor="middle" font-size="9">1</text><text x="64" y="179" text-anchor="middle" font-size="9">2</text><text x="128" y="179" text-anchor="middle" font-size="9">3</text></g>`;
    svg += `</svg>`;
    return svg;
  }

  if (key === "plot_4_4_14") {
    let svg = `<svg viewBox="0 0 360 225" class="diagram-svg" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="225" fill="#fff" rx="6"/>`;
    // Top-right empty subplot(2,2,2)
    svg += `<g transform="translate(198,16)"><line x1="0" y1="0" x2="0" y2="78" stroke="#222"/><line x1="0" y1="78" x2="128" y2="78" stroke="#222"/>`;
    svg += `<text x="-5" y="4" text-anchor="end" font-size="9">1</text><text x="-5" y="42" text-anchor="end" font-size="9">0.5</text><text x="-5" y="81" text-anchor="end" font-size="9">0</text>`;
    svg += `<text x="0" y="91" text-anchor="middle" font-size="9">0</text><text x="64" y="91" text-anchor="middle" font-size="9">0.5</text><text x="128" y="91" text-anchor="middle" font-size="9">1</text></g>`;
    // Bottom wide subplot(2,1,2) x=[2 4 6]
    svg += `<g transform="translate(40,124)"><rect width="286" height="78" fill="#fff" stroke="#222"/>`;
    svg += `<polyline fill="none" stroke="#1d4ed8" stroke-width="1.6" points="0,78 143,39 286,0"/>`;
    svg += `<text x="-5" y="4" text-anchor="end" font-size="9">6</text><text x="-5" y="42" text-anchor="end" font-size="9">4</text><text x="-5" y="81" text-anchor="end" font-size="9">2</text>`;
    svg += `<text x="0" y="92" text-anchor="middle" font-size="9">1</text><text x="143" y="92" text-anchor="middle" font-size="9">2</text><text x="286" y="92" text-anchor="middle" font-size="9">3</text></g>`;
    svg += `</svg>`;
    return svg;
  }

  // Chapter 6 Simulink Blocks
  if (key === "sim_blocks_1") {
    return `<svg viewBox="0 0 420 92" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="92" fill="#fff" rx="6"/>
      <g transform="translate(26,16)">
        <rect width="42" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <polyline points="6,32 21,32 21,10 36,10" fill="none" stroke="#111" stroke-width="1.5"/>
        <polygon points="42,16 48,20 42,24" fill="none" stroke="#111"/>
        <text x="21" y="56" text-anchor="middle" font-size="11.5" fill="#111">Step</text>
      </g>
      <g transform="translate(122,16)">
        <polygon points="4,4 44,20 4,36" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="18" y="24" text-anchor="middle" font-size="12" fill="#111">1</text>
        <text x="22" y="56" text-anchor="middle" font-size="11.5" fill="#111">Gain</text>
      </g>
      <g transform="translate(216,16)">
        <rect width="42" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <rect x="7" y="7" width="28" height="16" fill="#f1f5f9" stroke="#111" stroke-width="1"/>
        <text x="21" y="56" text-anchor="middle" font-size="11.5" fill="#111">Scope</text>
      </g>
      <g transform="translate(306,16)">
        <rect width="78" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="39" y="16" text-anchor="middle" font-size="11" fill="#111">1</text>
        <line x1="18" y1="21" x2="60" y2="21" stroke="#111" stroke-width="1"/>
        <text x="39" y="34" text-anchor="middle" font-size="11" fill="#111">s+1</text>
        <text x="39" y="56" text-anchor="middle" font-size="11.5" fill="#111">Transfer Fcn</text>
      </g>
    </svg>`;
  }

  if (key === "sim_blocks_2") {
    return `<svg viewBox="0 0 420 96" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="96" fill="#fff" rx="6"/>
      <g transform="translate(30,16)">
        <rect width="44" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="22" y="16" text-anchor="middle" font-size="11">1</text>
        <line x1="13" y1="21" x2="31" y2="21" stroke="#111" stroke-width="1"/>
        <text x="22" y="34" text-anchor="middle" font-size="11">s</text>
        <text x="22" y="56" text-anchor="middle" font-size="11.5">Integrator</text>
      </g>
      <g transform="translate(132,16)">
        <rect width="46" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="23" y="24" text-anchor="middle" font-size="11.5">du/dt</text>
        <text x="23" y="56" text-anchor="middle" font-size="11.5">Derivative</text>
      </g>
      <g transform="translate(236,16)">
        <rect width="42" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="12" y="17" font-size="13">+</text>
        <text x="12" y="34" font-size="13">+</text>
        <text x="21" y="56" text-anchor="middle" font-size="11.5">Add</text>
      </g>
      <g transform="translate(332,16)">
        <rect width="44" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="22" y="25" text-anchor="middle" font-size="13">eᵘ</text>
        <text x="22" y="56" text-anchor="middle" font-size="11">Math</text>
        <text x="22" y="69" text-anchor="middle" font-size="11">Function</text>
      </g>
    </svg>`;
  }

  if (key === "sim_blocks_3") {
    return `<svg viewBox="0 0 430 92" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="430" height="92" fill="#fff" rx="6"/>
      <g transform="translate(28,16)">
        <rect width="44" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <line x1="5" y1="20" x2="39" y2="20" stroke="#999" stroke-width="0.8"/>
        <path d="M 6,20 Q 14,2 22,20 T 38,20" fill="none" stroke="#111" stroke-width="1.4"/>
        <text x="22" y="56" text-anchor="middle" font-size="11.5">Sine Wave</text>
      </g>
      <g transform="translate(130,16)">
        <rect width="44" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="22" y="25" text-anchor="middle" font-size="13">√u</text>
        <text x="22" y="56" text-anchor="middle" font-size="11.5">Sqrt</text>
      </g>
      <g transform="translate(228,16)">
        <rect width="44" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <line x1="6" y1="10" x2="18" y2="10" stroke="#111" stroke-width="1.2"/>
        <line x1="6" y1="30" x2="18" y2="30" stroke="#111" stroke-width="1.2"/>
        <line x1="18" y1="10" x2="34" y2="20" stroke="#111" stroke-width="1.4"/>
        <line x1="34" y1="20" x2="40" y2="20" stroke="#111" stroke-width="1.2"/>
        <text x="22" y="56" text-anchor="middle" font-size="11.5">Switch</text>
      </g>
      <g transform="translate(322,16)">
        <rect width="62" height="40" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="31" y="24" text-anchor="middle" font-size="11.5">PID(s)</text>
        <text x="31" y="56" text-anchor="middle" font-size="11.5">PID Controller</text>
      </g>
    </svg>`;
  }

  if (key === "sim_subsystem") {
    return `<svg viewBox="0 0 420 170" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="420" height="170" fill="#fff" rx="6"/>
      <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/></marker></defs>
      <!-- Sine Wave -->
      <rect x="44" y="16" width="42" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <path d="M 50,34 Q 58,18 65,34 T 80,34" fill="none" stroke="#111" stroke-width="1.3"/>
      <text x="65" y="65" text-anchor="middle" font-size="10.5">Sine Wave</text>
      <!-- Sine Wave1 -->
      <rect x="44" y="92" width="42" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <path d="M 50,110 Q 58,94 65,110 T 80,110" fill="none" stroke="#111" stroke-width="1.3"/>
      <text x="65" y="141" text-anchor="middle" font-size="10.5">Sine Wave1</text>
      <!-- Subsystem -->
      <rect x="148" y="76" width="84" height="62" fill="#fff" stroke="#111" stroke-width="1.5"/>
      <text x="155" y="114" font-size="10">In1</text>
      <text x="190" y="91" text-anchor="middle" font-size="10">In2</text>
      <text x="226" y="114" text-anchor="end" font-size="10">Out1</text>
      <text x="190" y="153" text-anchor="middle" font-size="11">SubSystem</text>
      <!-- To Workspace -->
      <rect x="292" y="30" width="76" height="34" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <text x="330" y="51" text-anchor="middle" font-size="11">simout</text>
      <text x="330" y="77" text-anchor="middle" font-size="10.5">To Workspace</text>
      <!-- Scope -->
      <rect x="308" y="94" width="42" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <rect x="315" y="100" width="28" height="14" fill="#f1f5f9" stroke="#111" stroke-width="1"/>
      <text x="329" y="143" text-anchor="middle" font-size="10.5">Scope</text>
      <!-- Wires -->
      <polyline points="86,34 190,34 190,74" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="86" y1="110" x2="146" y2="110" stroke="#111" stroke-width="1.3" marker-end="url(#arr)"/>
      <polyline points="232,110 264,110 264,47 290,47" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arr)"/>
      <line x1="264" y1="110" x2="306" y2="110" stroke="#111" stroke-width="1.3" marker-end="url(#arr)"/>
      <circle cx="264" cy="110" r="2.5" fill="#111"/>
    </svg>`;
  }

  if (key === "sim_ctrl_1") {
    return `<svg viewBox="0 0 520 175" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="520" height="175" fill="#fff" rx="6"/>
      <defs><marker id="arr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/></marker></defs>
      <!-- Step -->
      <rect x="14" y="84" width="32" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <polyline points="18,106 30,106 30,90 42,90" fill="none" stroke="#111" stroke-width="1.2"/>
      <text x="30" y="124" text-anchor="middle" font-size="9.5">Step</text>
      <!-- Feedforward Gain -->
      <polygon points="74,24 102,38 74,52" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="84" y="41" text-anchor="middle" font-size="9">K</text>
      <text x="88" y="63" text-anchor="middle" font-size="9">Khau bu</text>
      <!-- Transfer Fcn2 -->
      <rect x="134" y="18" width="96" height="40" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="182" y="33" text-anchor="middle" font-size="9.5">4s²+4s+1</text>
      <line x1="142" y1="38" x2="222" y2="38" stroke="#111" stroke-width="0.9"/>
      <text x="182" y="51" text-anchor="middle" font-size="9.5">0.01s²+0.4s+1</text>
      <text x="182" y="13" text-anchor="middle" font-size="9">Transfer Fcn2</text>
      <!-- Sum 1 -->
      <circle cx="116" cy="98" r="11" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="111" y="101" font-size="10">+</text><text x="115" y="108" font-size="10">-</text>
      <!-- PID -->
      <rect x="186" y="82" width="44" height="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="208" y="102" text-anchor="middle" font-size="11" font-weight="600">PID</text>
      <text x="208" y="126" text-anchor="middle" font-size="9">Discrete PID</text>
      <!-- Sum 2 -->
      <circle cx="272" cy="68" r="11" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="269" y="66" font-size="9.5">+</text><text x="269" y="76" font-size="9.5">+</text>
      <!-- Plant Transfer Fcn -->
      <rect x="314" y="48" width="76" height="40" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="352" y="63" text-anchor="middle" font-size="9.5">1</text>
      <line x1="322" y1="68" x2="382" y2="68" stroke="#111" stroke-width="0.9"/>
      <text x="352" y="81" text-anchor="middle" font-size="9.5">4s²+4s+1</text>
      <text x="352" y="100" text-anchor="middle" font-size="9">Transfer Fcn</text>
      <!-- Scope -->
      <rect x="466" y="54" width="34" height="30" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <rect x="472" y="59" width="22" height="12" fill="#f1f5f9" stroke="#111" stroke-width="0.9"/>
      <text x="483" y="96" text-anchor="middle" font-size="9.5">Scope</text>
      <!-- Connections -->
      <line x1="46" y1="98" x2="104" y2="98" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <polyline points="60,98 60,38 72,38" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <circle cx="60" cy="98" r="2.2" fill="#111"/>
      <line x1="102" y1="38" x2="132" y2="38" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <polyline points="230,38 272,38 272,56" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <line x1="127" y1="98" x2="184" y2="98" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <polyline points="230,98 272,98 272,80" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <line x1="283" y1="68" x2="312" y2="68" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <line x1="390" y1="68" x2="464" y2="68" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <!-- Negative Feedback -->
      <polyline points="424,68 424,154 116,154 116,110" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#arr1)"/>
      <circle cx="424" cy="68" r="2.2" fill="#111"/>
    </svg>`;
  }

  if (key === "sim_ctrl_2") {
    return `<svg viewBox="0 0 500 155" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="500" height="155" fill="#fff" rx="6"/>
      <defs><marker id="arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/></marker></defs>
      <!-- Step -->
      <rect x="16" y="64" width="32" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <polyline points="20,86 32,86 32,70 44,70" fill="none" stroke="#111" stroke-width="1.2"/>
      <text x="32" y="104" text-anchor="middle" font-size="9.5">Step</text>
      <!-- Scope top -->
      <rect x="86" y="14" width="30" height="26" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <rect x="91" y="18" width="20" height="10" fill="#f1f5f9" stroke="#111" stroke-width="0.8"/>
      <text x="101" y="51" text-anchor="middle" font-size="9">Scope</text>
      <!-- Sum -->
      <circle cx="132" cy="78" r="11" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="126" y="81" font-size="10">+</text><text x="131" y="88" font-size="10">-</text>
      <!-- PID -->
      <rect x="172" y="60" width="46" height="36" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="195" y="82" text-anchor="middle" font-size="11" font-weight="600">PID</text>
      <text x="195" y="108" text-anchor="middle" font-size="9">Discrete PID</text>
      <!-- Saturation -->
      <rect x="246" y="62" width="34" height="32" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <line x1="263" y1="65" x2="263" y2="91" stroke="#aaa" stroke-width="0.7"/>
      <line x1="249" y1="78" x2="277" y2="78" stroke="#aaa" stroke-width="0.7"/>
      <polyline points="250,88 256,88 270,68 276,68" fill="none" stroke="#111" stroke-width="1.4"/>
      <text x="263" y="106" text-anchor="middle" font-size="9.5">Saturation</text>
      <!-- Zero-Pole -->
      <rect x="308" y="58" width="84" height="40" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <text x="350" y="73" text-anchor="middle" font-size="9.5">10(s-10)²</text>
      <line x1="316" y1="78" x2="384" y2="78" stroke="#111" stroke-width="0.9"/>
      <text x="350" y="91" text-anchor="middle" font-size="9.5">(s+1)(s-0.3)</text>
      <text x="350" y="110" text-anchor="middle" font-size="9.5">Zero-Pole</text>
      <!-- Scope1 -->
      <rect x="444" y="64" width="32" height="28" fill="#fff" stroke="#111" stroke-width="1.2"/>
      <rect x="449" y="68" width="22" height="11" fill="#f1f5f9" stroke="#111" stroke-width="0.8"/>
      <text x="460" y="104" text-anchor="middle" font-size="9.5">Scope1</text>
      <!-- Wires -->
      <line x1="48" y1="78" x2="120" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <polyline points="72,78 72,27 84,27" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <circle cx="72" cy="78" r="2.2" fill="#111"/>
      <line x1="143" y1="78" x2="170" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <line x1="218" y1="78" x2="244" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <line x1="280" y1="78" x2="306" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <line x1="392" y1="78" x2="442" y2="78" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <polyline points="416,78 416,138 132,138 132,90" fill="none" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
      <circle cx="416" cy="78" r="2.2" fill="#111"/>
    </svg>`;
  }

  // Simulink ODE diagrams: sim_ode_<m>_<b>
  if (key.startsWith("sim_ode_")) {
    const [, , m, b] = key.split("_");
    return `<svg viewBox="0 0 460 155" class="diagram-svg" xmlns="http://www.w3.org/2000/svg">
      <rect width="460" height="155" fill="#fff" rx="6"/>
      <defs><marker id="arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/></marker></defs>
      <!-- Step -->
      <rect x="20" y="24" width="34" height="30" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <polyline points="25,48 37,48 37,30 49,30" fill="none" stroke="#111" stroke-width="1.3"/>
      <text x="37" y="67" text-anchor="middle" font-size="10.5">Step</text>
      <!-- Add (+ -) -->
      <rect x="102" y="28" width="34" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <text x="110" y="42" font-size="12" font-weight="600">+</text>
      <text x="110" y="59" font-size="13" font-weight="600">-</text>
      <text x="119" y="77" text-anchor="middle" font-size="10.5">Add</text>
      <!-- Gain 1/m -->
      <polygon points="184,26 232,46 184,66" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <text x="201" y="50" text-anchor="middle" font-size="10.5">1/${m}</text>
      <text x="204" y="79" text-anchor="middle" font-size="10.5">Gain</text>
      <!-- Integrator -->
      <rect x="288" y="28" width="38" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <text x="307" y="42" text-anchor="middle" font-size="10.5">1</text>
      <line x1="299" y1="46" x2="315" y2="46" stroke="#111" stroke-width="0.9"/>
      <text x="307" y="58" text-anchor="middle" font-size="10.5">s</text>
      <text x="307" y="77" text-anchor="middle" font-size="10.5">Integrator</text>
      <!-- Scope -->
      <rect x="386" y="28" width="38" height="36" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <rect x="392" y="34" width="26" height="14" fill="#f1f5f9" stroke="#111" stroke-width="0.9"/>
      <text x="405" y="77" text-anchor="middle" font-size="10.5">Scope</text>
      <!-- Gain1 b (pointing left) -->
      <polygon points="262,102 220,120 262,138" fill="#fff" stroke="#111" stroke-width="1.3"/>
      <text x="247" y="124" text-anchor="middle" font-size="10.5">${b}</text>
      <text x="242" y="96" text-anchor="middle" font-size="10">Gain1</text>
      <!-- Wires & Labels -->
      <line x1="54" y1="39" x2="100" y2="39" stroke="#111" stroke-width="1.3" marker-end="url(#arr3)"/>
      <text x="77" y="34" text-anchor="middle" font-size="10.5">u</text>
      <line x1="136" y1="46" x2="182" y2="46" stroke="#111" stroke-width="1.3" marker-end="url(#arr3)"/>
      <line x1="232" y1="46" x2="286" y2="46" stroke="#111" stroke-width="1.3" marker-end="url(#arr3)"/>
      <text x="259" y="40" text-anchor="middle" font-size="10.5">vdot</text>
      <line x1="326" y1="46" x2="384" y2="46" stroke="#111" stroke-width="1.3" marker-end="url(#arr3)"/>
      <text x="355" y="40" text-anchor="middle" font-size="10.5">v</text>
      <!-- Feedback wire -->
      <polyline points="356,46 356,120 264,120" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arr3)"/>
      <circle cx="356" cy="46" r="2.5" fill="#111"/>
      <polyline points="220,120 80,120 80,55 100,55" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arr3)"/>
      <text x="89" y="92" font-size="10.5">bv</text>
    </svg>`;
  }

  return "";
};
