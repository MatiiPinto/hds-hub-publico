/* =========================================================================
   QuirurBox · Íconos representativos de cajas quirúrgicas
   -------------------------------------------------------------------------
   Drop-in para el sitio HTML/JS (GitHub Pages). No requiere dependencias.

   USO BÁSICO
   ----------
   <script src="quirurbox-iconos.js"></script>
   ...
   const svg = QuirurBox.icono("Caja de Traqueostomia");      // string <svg>
   miHeader.innerHTML = svg;
   miHeader.style.background = QuirurBox.gradiente("Cirugía General");

   API
   ---
   QuirurBox.icono(nombreCaja, { size:96, color:"#fff" })  -> string SVG
   QuirurBox.clave(nombreCaja)                             -> "eye" | "bone" | ...
   QuirurBox.color(especialidad)                           -> "#2563eb"
   QuirurBox.gradiente(especialidad)                       -> "linear-gradient(...)"

   NOTA: los rellenos tonales son blancos translúcidos (duotono), pensados
   para ir en BLANCO sobre el header de color de la especialidad.
   ========================================================================= */
(function (global) {
  "use strict";

  /* --- Color por especialidad --------------------------------------- */
  var ESP = {
    "Cirugía General":       { c: "#2563eb", c2: "#1e3a8a" },
    "Traumatología":         { c: "#f97316", c2: "#c2410c" },
    "Urología":              { c: "#14b8a6", c2: "#0f766e" },
    "Otorrinolaringología":  { c: "#8b5cf6", c2: "#6d28d9" },
    "Laparoscopía":          { c: "#ec4899", c2: "#be185d" },
    "Dental":                { c: "#6366f1", c2: "#4338ca" }
  };
  var ESP_DEFAULT = { c: "#2563eb", c2: "#1e3a8a" };

  /* --- Tonos duotono (blanco en varias opacidades) ------------------ */
  var t1  = { fill: "rgba(255,255,255,.13)" };
  var t2  = { fill: "rgba(255,255,255,.26)" };
  var dot = { fill: "currentColor", stroke: "none" };
  var hi  = { fill: "rgba(255,255,255,.9)", stroke: "none" };
  function P(d, extra) { var o = { d: d }; if (extra) for (var k in extra) o[k] = extra[k]; return ["path", o]; }

  /* --- Biblioteca de pictogramas ------------------------------------ */
  var ICONS = {
    eye: [
      P("M1.5 12S5 5.5 12 5.5 22.5 12 22.5 12 19 18.5 12 18.5 1.5 12 1.5 12Z", t1),
      ["circle", { cx:12, cy:12, r:3.5, fill:t2.fill }],
      ["circle", { cx:12, cy:12, r:1.4, fill:dot.fill, stroke:"none" }],
      ["circle", { cx:13.3, cy:10.7, r:.55, fill:hi.fill, stroke:"none" }],
      P("M3.8 8.3C7 5.7 17 5.7 20.2 8.3")
    ],
    scope: [
      ["rect", { x:2.5, y:3.8, width:10, height:7.2, rx:1.2, fill:t1.fill }],
      ["rect", { x:4.3, y:5.6, width:6.4, height:3.6, rx:.6, fill:t2.fill }],
      P("M7.5 11v2.1M5.4 13.4h4.2"),
      P("M12.5 6.4h3l4 3.4V15"),
      ["circle", { cx:19.5, cy:18, r:2.8, fill:t2.fill }],
      ["circle", { cx:19.5, cy:18, r:.9, fill:dot.fill, stroke:"none" }]
    ],
    abdomen: [
      P("M6 3.5h12a1.5 1.5 0 0 1 1.5 1.5c0 6-1.6 15.5-7.5 15.5S4.5 11 4.5 5A1.5 1.5 0 0 1 6 3.5Z", t1),
      P("M9 5.5h6c.6 0 1 .5 1 1 0 3.5-1 8-4 8s-4-4.5-4-8c0-.5.4-1 1-1Z", t2),
      P("M12 6v9.4"),
      P("M10.3 7.6h3.4M10.3 9.8h3.4M10.3 12h3.4M10.3 14.2h3.4"),
      ["circle", { cx:12, cy:17.4, r:.7, fill:dot.fill, stroke:"none" }]
    ],
    airway: [
      ["rect", { x:9.6, y:3, width:4.8, height:9, rx:1, fill:t1.fill }],
      P("M9.2 3h5.6"),
      P("M10 3v9M14 3v9"),
      P("M10 5.4h4M10 7.2h4M10 9h4"),
      P("M10 12l-3.3 4.2c-1 1.3-1.3 3-.8 4.3"),
      P("M14 12l3.3 4.2c1 1.3 1.3 3 .8 4.3")
    ],
    throat: [
      P("M4 11.5a8 8 0 0 1 16 0"),
      P("M5.6 12.6a6.4 4.8 0 0 0 12.8 0Z", t1),
      ["circle", { cx:8.2, cy:13.4, r:1.2, fill:t2.fill }],
      ["circle", { cx:15.8, cy:13.4, r:1.2, fill:t2.fill }],
      P("M12 9.6v3.4")
    ],
    ear: [
      P("M6 12.2A6 6 0 1 1 17 15c-.9 1.5-2.7 1.5-3.5.2", t1),
      P("M8.5 21c-1.8-1-2.9-2.8-2.9-5.6"),
      P("M9.4 12.4a2.9 2.9 0 1 1 4.4 2.5", t2),
      P("M11.6 12.7a1 1 0 1 1 1.5 1.3")
    ],
    nose: [
      P("M14.5 3.5c-.4 3.2-2.2 5.4-3.8 7.8-1 1.6 0 3 1.8 3 .9 0 1.6-.3 2.3-.9", t1),
      P("M14.5 3.5c-.4 3.2-2.2 5.4-3.8 7.8-1 1.6 0 3 1.8 3"),
      P("M8.2 16.4c2.4 1.3 5.6.7 6.8-1.4"),
      ["circle", { cx:13.3, cy:14.4, r:.7, fill:dot.fill, stroke:"none" }]
    ],
    tooth: [
      P("M6.6 5C8.6 3.2 15.4 3.2 17.4 5c1.6 1.4.9 3.8.5 6.2-.3 1.8-.5 8.6-2 8.6-1.2 0-1-4-1.6-6-.3-1-1.3-1-1.6 0-.6 2-.4 6-1.6 6-1.5 0-1.7-6.8-2-8.6-.4-2.4-1.1-4.8.5-6.2Z", t1),
      P("M7.4 6c1-.9 2.4-1.4 4.6-1.4V11c-.9 0-1.3.6-1.6 1.4C9.4 9 8.2 7.2 7 6.6c.1-.2.2-.4.4-.6Z", t2),
      P("M8 7.6c1.6-1.1 6.4-1.1 8 0")
    ],
    kidney: [
      P("M14.6 4C10 4 7 7.3 7 12s3 8 7.6 8c2.2 0 3.3-1.2 3.3-2.5 0-1.3-1.3-1.8-2.5-2.4-1.2-.7-2.4-1.4-2.4-3.1 0-1.9 1.2-2.6 2.4-3.3 1.2-.7 2.5-1.2 2.5-2.6C17.9 5.1 16.8 4 14.6 4Z", t1),
      P("M13.6 6.2C11 6.8 9.4 9.1 9.4 12s1.6 5.2 4.2 5.8c-1.5-.8-2.4-2.2-2.4-3.6 0-1.1 .6-1.8 1.4-2.2-.8-.4-1.4-1.1-1.4-2.2 0-1.4 .9-2.8 2.4-3.4Z", t2),
      P("M13.4 11.6c-.9.3-1.7-.2-2-1.1")
    ],
    vessel: [
      ["rect", { x:2, y:8.4, width:20, height:7.2, rx:3.4, fill:t1.fill }],
      P("M2 12h4.3l1.9-4.6 3.5 9.6 2.6-7 1.5 2H22"),
      ["circle", { cx:2, cy:12, r:.8, fill:dot.fill, stroke:"none" }],
      ["circle", { cx:22, cy:12, r:.8, fill:dot.fill, stroke:"none" }]
    ],
    bone: [
      P("M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z", t1),
      P("M8.5 15.5l7-7", { stroke:"rgba(255,255,255,.55)", strokeWidth:1 })
    ],
    lungs: [
      P("M12 3.4v7.2"),
      P("M12 10.6c-.9-2-3.2-2.2-4.6-.6C5.8 11.6 5.2 15.2 5.7 18c.4 2.2 2.9 2.5 4 .7 1-1.6 1.3-4.8 1.3-8Z", t1),
      P("M12 10.6c.9-2 3.2-2.2 4.6-.6C18.2 11.6 18.8 15.2 18.3 18c-.4 2.2-2.9 2.5-4 .7-1-1.6-1.3-4.8-1.3-8Z", t1),
      P("M9 14.4c-1 .5-1.6 1.4-1.7 2.6", t2),
      P("M15 14.4c1 .5 1.6 1.4 1.7 2.6", t2),
      P("M10 6.5c-1.2.5-1.9 1.4-2 2.6M14 6.5c1.2.5 1.9 1.4 2 2.6")
    ],
    breast: [
      P("M4 12.5a8 8 0 0 0 16 0Z", t1),
      P("M4 12.5a8 8 0 0 1 16 0"),
      ["circle", { cx:12, cy:13, r:1.9, fill:t2.fill }],
      ["circle", { cx:12, cy:13, r:.6, fill:dot.fill, stroke:"none" }]
    ],
    baby: [
      ["circle", { cx:12, cy:12, r:8.4, fill:t1.fill }],
      ["circle", { cx:9, cy:12.6, r:1.4, fill:t2.fill }],
      ["circle", { cx:15, cy:12.6, r:1.4, fill:t2.fill }],
      ["circle", { cx:9.3, cy:11, r:.85, fill:dot.fill, stroke:"none" }],
      ["circle", { cx:14.7, cy:11, r:.85, fill:dot.fill, stroke:"none" }],
      P("M9.4 14.6c1.6 1.3 3.6 1.3 5.2 0"),
      P("M12 3.6c2 0 2.2 2.2.2 2.4")
    ],
    head: [
      P("M9 20.8v-2.6c-2.6-1-4-3.5-4-6.6a7 7 0 0 1 14 0c0 1-.6 1.4-1.2 1.8-.5.3-.8.5-.8 1.2 0 .6.5.9.5 1.5s-.7.8-1.5.8h-1v3", t1),
      P("M7.8 11a2 2 0 0 1 3.1-1.7M11 12.6a2 2 0 0 0 3.1-.5", t2),
      P("M7.8 11a2 2 0 0 1 3.1-1.7"),
      ["circle", { cx:14.4, cy:12.4, r:.6, fill:dot.fill, stroke:"none" }]
    ],
    suture: [
      P("M3.5 18.5a11 11 0 0 1 11-11", { stroke:"rgba(255,255,255,.55)" }),
      P("M3.5 18.5a11 11 0 0 1 11-11"),
      ["circle", { cx:15.2, cy:6.8, r:1.6, fill:t2.fill }],
      ["circle", { cx:15.2, cy:6.8, r:.5, fill:dot.fill, stroke:"none" }],
      P("M3.8 18.8c1.6-1 2.8.9 4.4 0s1.6-2 3.2-3")
    ],
    saw: [
      P("M15.6 6.8c2.6 0 4.4 1.2 4.4 3.4s-2.2 2.2-3.4 3.4l-2-3.4Z", t1),
      P("M3 8.5h12.5"),
      P("M3 8.5l1.5 2.3L6 8.5l1.5 2.3L9 8.5l1.5 2.3L12 8.5l1.5 2.3L15 8.5"),
      P("M15.5 8.5c2.5 0 4.5 1 4.5 3.2s-2.2 2.2-3.4 3.4")
    ],
    scalpel: [
      P("M20.4 3.6 12 12l-1.6-1.6L18.8 2.4Z", t2),
      P("M20.4 3.6 12 12l-1.6-1.6", hi),
      P("M12 12 4.5 19.5"),
      P("M4.5 19.5 2.6 21.4")
    ],
    tray: [
      P("M2.5 14h19l-1.4 4.4a1.5 1.5 0 0 1-1.4 1.1H5.3a1.5 1.5 0 0 1-1.4-1.1Z", t1),
      P("M2.5 14h19"),
      P("M8 14V6M8 6 6.3 7.6M8 6 9.7 7.6"),
      P("M12 14V4.6"), ["circle", { cx:12, cy:4.2, r:1.1, fill:t2.fill }],
      P("M16 14V7.6"), ["circle", { cx:16, cy:7.2, r:1, fill:t2.fill }]
    ]
  };

  /* --- Reglas: nombre de caja -> pictograma -------------------------
     Ajustes HDS sobre la matriz real de 196 cajas: keywords extra para
     Caja Plastia / Cirugia Valle / Extraccion Puntos (Oftalmología),
     Cortador de Cartilago / Consultas ORL, Trauma Policlinico (Dental),
     Hernioplastia / Trasplante Hepatico y sets de Traumatología.  */
  var RULES = [
    ["eye",    ["catarat","retina","glaucom","pterig","estrabism","vitrect","cornea","corneal","blefaro","chalazi","enuclea","intravitre","conjuntiv","trauma ocular","injerto corn","lasceracion","lagrimal","caja plastia","valle"]],
    ["scope",  ["laparosc","bariatric","optica","coledoscofibro","fibroscop","ureterorenoscop","nefroscop","esofagoscop","endoscopi","trocar","clamp intestinal","artroscop"]],
    ["airway", ["traqueo","laringe","laringea","laringosc","fonocirugia","fono","cuerdas"]],
    ["throat", ["amigdal","adenoid","esofago"]],
    ["ear",    ["timpan","oido","otic","estapedect","meatotom","audi","consultas orl"]],
    ["nose",   ["nasal","nariz","septoplast","tabique","frontal","trefinac","perinasal","sengstaken","taponamiento","cartilago"]],
    ["tooth",  ["dental","periodonc","periodont","endodonc","protesis","operatoria","bucal","maxilo","ortognat","trauma policlinico"]],
    ["kidney", ["renal","nefro","prostat","vasectom","rtu","resectom","uretr","ureter","genital","procuramiento","incontinenc","piso pelvic","trasplante ren"]],
    ["vessel", ["vascular","arteri","aorta","venosa","venas","fistula","carotid","femoral","safenect","denudac","angiograf","dilatador","clavia","clamps aorta","gemini"]],
    ["lungs",  ["torax","toracotom","pleurot","pleural"]],
    ["bone",   ["fragmento","artrod","columna","cadera","tobillo","pie","mano","tornillo","osteotom","cincel","gubias","charnley","humero","codo","muneca","napoleon","menisco","ligamento","microfractura","hombro","shinova","tendon","yeso","revision","corriente","traumatolog"]],
    ["abdomen",["apendicect","gastrect","hernia","hernio","eventrac","coledoco","biliar","colecist","reflujo","estomago","peritoneal","ascitica","proctolog","bocio","abdomen","abdominal","hepatic"]],
    ["breast", ["mama","abdominoplast","lifting","colgajo","reconstruct","plastica basic"]],
    ["baby",   ["parto"]],
    ["head",   ["cabeza","cuello","anexa hueso"]],
    ["suture", ["sutura","curacion","puntos"]],
    ["saw",    ["amputacion","onisectom"]],
    ["scalpel",["cirugia menor","menor","procedimiento","aseo","comando","mosquito","resano","valvas","separador","pinzas","magill","microcirugia","general"]]
  ];

  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function clave(nombre) {
    var n = norm(nombre);
    for (var i = 0; i < RULES.length; i++) {
      var kws = RULES[i][1];
      for (var j = 0; j < kws.length; j++) if (n.indexOf(kws[j]) !== -1) return RULES[i][0];
    }
    return "tray";
  }

  /* --- Serialización a SVG string ----------------------------------- */
  function attrStr(o) {
    var out = [];
    for (var k in o) {
      var name = k.replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); });
      out.push(name + '="' + o[k] + '"');
    }
    return out.join(" ");
  }
  function icono(nombre, opts) {
    opts = opts || {};
    var size = opts.size || 96;
    var color = opts.color || "#fff";
    var parts = ICONS[clave(nombre)] || ICONS.tray;
    var inner = parts.map(function (p) { return "<" + p[0] + " " + attrStr(p[1]) + "/>"; }).join("");
    return '<svg viewBox="0 0 24 24" width="' + size + '" height="' + size +
      '" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"' +
      ' style="display:block;color:' + color + '">' + inner + "</svg>";
  }

  function color(esp)     { return (ESP[esp] || ESP_DEFAULT).c; }
  function gradiente(esp) { var e = ESP[esp] || ESP_DEFAULT; return "linear-gradient(150deg," + e.c + "," + e.c2 + ")"; }

  global.QuirurBox = {
    icono: icono,
    clave: clave,
    color: color,
    gradiente: gradiente,
    especialidades: ESP
  };
})(typeof window !== "undefined" ? window : this);

// Íconos v3 (24-12-2026): zona del cuerpo + instrumento. Copia de _DEV/hub_v2/iconos_cajas.js; 1.QuirurBox.html usa el estilo 3.
// Tres piezas dibujadas a mano en cuadrícula de 48: zona del cuerpo (A), instrumento (I) y cuerpo completo (E).
// Capas: m = masa · l = línea de detalle · t = tubo (trazo grueso) · a = acento. IcoCaja.svg(caja, estilo 1..5)
(function (g) {
  'use strict';
  const m = d => ['m', d], l = d => ['l', d], a = d => ['a', d], t = (d, w = 6) => ['t', d, w];
  const c = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const q = (x, y, w, h, r = 2) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

  // ── Zonas del cuerpo ──
  const A = {
    ojo: [m('M4 24C9 15 16 11 24 11s15 4 20 13c-5 9-12 13-20 13S9 33 4 24Z'), l(c(24, 24, 8)), a(c(24, 24, 3.4))],
    parpado: [m('M4 27C9 17 16 12 24 12s15 5 20 15c-6-5-12-7-20-7S10 22 4 27Z'), l('M9 31l-3 4M16.500 28l-2 5M24 27v6M31.500 28l2 5M39 31l3 4')],
    oido: [m('M36 19C36 10.500 30.500 5 23.500 5S11 10.500 11 18.500c0 5 2.500 7 3.500 11.500 1 5 1.500 13 8.500 13 5.500 0 6.500-4.500 7.500-8 1.200-4 5.500-7.500 5.500-16Z'), l('M17.500 19.500c0-5 2.500-8 6-8s6.500 3 6.500 7.500c0 5.500-5.500 5.500-5.500 10.500'), l('M17.500 25c4-1 6 2 4.500 5.500')],
    nariz: [m('M19 4c0 9-1 15-4.500 20-5 1.500-8 5.500-7 10 .8 4 5.500 5.500 9 3 3.500 4.500 11.500 4.500 15 0 3.500 2.500 8.200 1 9-3 1-4.500-2-8.500-7-10C30 19 29 13 29 4Z'), a('M14 34a4 2.800 0 1 0 8 0a4 2.800 0 1 0-8 0ZM26 34a4 2.800 0 1 0 8 0a4 2.800 0 1 0-8 0Z')],
    laringe: [m('M24 2c4 3 5.500 8 4.500 12h-9C18.500 10 20 5 24 2Z'), m(q(16, 27, 16, 18, 3)), m('M10 11l9.500 3.500h9L38 11c1.500 9-1 15-5.500 18h-17C11 26 8.500 20 10 11Z'), l('M16 35h16M16 40h16'), a('M24 17l3.500 8h-7Z')],
    garganta: [m('M24 5c11 0 20 8.500 20 19S35 43 24 43 4 34.500 4 24 13 5 24 5Z'), l('M8.500 15.500h31M16.500 7v8.500M24 5v10.500M31.500 7v8.500'), a('M22 15.500h4v6a2 2 0 0 1-4 0ZM11 36c3-10 23-10 26 0-6.500 6-19.500 6-26 0Z')],
    cuello: [l('M19.500 4v15M28.500 4v15M19.500 9h9M19.500 14h9M19.500 38v6M28.500 38v6'), m('M22 23c-2.500-7-8.500-10-12-6-3.500 5 0 15.500 5 19 4 2.500 7-1 7-6h4c0 5 3 8.500 7 6 5-3.500 8.500-14 5-19-3.500-4-9.500-1-12 6Z')],
    cara: [m('M24 4c10.500 0 17.500 7 17.500 16.500 0 6-3 9-6.500 11.500V41H13v-9c-3.500-2.500-6.500-5.500-6.500-11.500C6.500 11 13.500 4 24 4Z'), a(c(17, 21.5, 4)), a(c(31, 21.5, 4)), l('M24 26l-2 4h4Z'), l('M18.500 41v-4.500M24 41v-4.500M29.500 41v-4.500')],
    diente: [m('M14 6c4.500-1.800 6 .6 10 .6S29.500 4.200 34 6c6.500 2.800 5.500 11.500 3.300 17-2 5.500-1.800 19-6.300 19-4.200 0-2.800-13.500-7-13.500S21.200 42 17 42c-4.500 0-4.300-13.500-6.300-19C8.500 17.500 7.500 8.800 14 6Z'), l('M15 12.500c3 1.800 5.500 1.500 8 .5')],
    pulmon: [l('M24 4v14M24 18l-5 4M24 18l5 4'), m('M20 15c-2-5-6.500-6.500-9.500-2.500C6.500 18 4 30 5 37c.8 5 6 4 10.500 2C18.800 37.500 20 35 20 31Z'), m('M28 15c2-5 6.500-6.500 9.500-2.500C41.500 18 44 30 43 37c-.8 5-6 4-10.500 2C29.200 37.500 28 35 28 31Z'), l('M15 23c-2 2-3 5-3 8M33 23c2 2 3 5 3 8')],
    mama: [m('M13 4v11c12 2 24 10 24 19 0 6-8 9-24 9Z'), a(c(36, 34, 2.6)), l('M19 21c5 2 9 5 11 9')],
    higado: [m('M4 19C4 11.500 12 8 23 9c10 .7 20 1.500 21 6 1 5.500-7 8.500-14 11.500C24 29 21 36 14.500 36 7 36 4 27 4 19Z'), l('M23 9.500c0 6-1 10-3.500 14.500'), a('M27 29c3.500-1.500 6 .5 6 4.500s-2.200 8-5 8-4.200-3-3.500-7c.3-2.200 1-4.700 2.500-5.500Z')],
    estomago: [m('M18 4h7v9c0 2.500 1.500 3.500 5 3 6.500-.8 11 4 10.500 12C40 37.500 33 43 23.500 43 17 43 12.500 40 7 40v-7c5 .5 8 2 12 1 5-1.300 6.500-5.500 3-10-3-4-4-8-4-13Z'), l('M31 22c3.500.8 4.500 4 3 8')],
    colon: [t('M13 33V16c0-3.500 2-5.500 5.500-5.500h12c3.500 0 5.500 2 5.500 5.500v12.500c0 4-3 6-6.500 6-3 0-4.500 2-4.500 5v3', 7.5), l('M9.500 20h7M9.500 27h7M21 7v7M28 7v7M32.500 20h7M32.500 27h7'), a('M11 36.500h4c0 4 3 4 3 7.500h-3.500c0-3-3.500-3-3.500-7.500Z')],
    recto: [t('M12 6v12c0 5 4 7 8 7s6 2 6 6v12', 8), l('M8 11h8M17 21.500l-2 7M22 34h8'), a('M19 41h14v3H19Z')],
    pared: [m('M12 4c1.500 8-2.500 12-2.500 20S12.500 35 12 44h24c-.5-9 2.500-12 2.500-20S34.500 12 36 4Z'), l('M24 8v11M24 29v12'), a(c(24, 24, 2.2)), l('M17 13h4M27 13h4M16.500 19h4.500M27 19h4.500')],
    hernia: [m('M12 4c1.500 8-2.500 12-2.500 20S12.500 35 12 44h24c-.5-9 2.500-12 2.500-20S34.500 12 36 4Z'), l('M24 8v30'), a(c(31, 32, 5)), l('M26 27l-5 6')],
    vaso: [t('M24 45V27C24 18 12.500 19 12 4M24 28c0-9 11.500-8 12-24', 7.5), a('M22.700 31h2.600v10h-2.600Z')],
    aorta: [t('M16 45V19a9 9 0 0 1 18 0v9', 8), t('M18 11V4M25 10V4M32 11V4', 3.6), a('M14.700 30h2.600v11h-2.600Z')],
    pierna: [m('M13 3h19c1 9-1 14-2 20-.8 5 .5 9 0 15v6H17v-6c0-6-1.500-9-2-15-.6-7-2.800-12-2-20Z'), a('M21.500 5c2.500 8-1.500 12 1 19 1.500 5 .5 12 1.500 19h2.400c-1-7 .2-14-1.300-19.500-2.200-7 1.600-11-1-18.500Z')],
    rinon: [m('M27 4c9.500 0 14.500 8.500 14.500 18S36 40.500 28 40.500c-6 0-8-4-8-8 0-4.500 4-5.500 4-10s-4-4.500-4-9.500S22.500 4 27 4Z'), t('M21 23c-7 .5-9 5-9 10v11', 4.4), l('M34 13c3 5 3 13 0 18')],
    vejiga: [m('M24 4c9.500 0 15 6 15 13.500 0 7-4.500 11-10 12.500H19C13.500 28.500 9 24.500 9 17.500 9 10 14.500 4 24 4Z'), a('M17 32h14c4 3 2 9-2 9H19c-4 0-6-6-2-9Z'), l('M24 26v19')],
    genital: [m(c(19, 29, 13)), m('M29 5h14v14l-4.500-4.500-7 7-5-5 7-7Z'), a(c(19, 29, 5))],
    pelvis: [m('M4 8c7-3 12 1 15 7h10c3-6 8-10 15-7 2.500 9-1.500 16-7.500 19C36 34 32 42 24 42S12 34 11.500 27C5.500 24 1.500 17 4 8Z'), a(c(24, 29, 5.5))],
    parto: [m(c(24, 24, 19)), l('M16 30c4.500 4.500 11.500 4.500 16 0M24 5c4 1 4.500 6 .5 7'), a(c(17, 22, 2.2)), a(c(31, 22, 2.2))],
    columna: [m(q(16, 3, 16, 8.5)), m(q(16, 14, 16, 8.5)), m(q(16, 25, 16, 8.5)), m(q(16, 36, 16, 8.5)), l('M16 7H7M32 7h9M16 18H7M32 18h9M16 29H7M32 29h9M16 40H7M32 40h9'), a(q(16, 11.6, 16, 2.3, 1)), a(q(16, 22.6, 16, 2.3, 1)), a(q(16, 33.6, 16, 2.3, 1))],
    hombro: [t('M4 12c9-6 17-5 24 0', 5), m('M5 18l17 1-4 22C11 36 5 28 5 18Z'), a(c(32, 20, 8)), m('M28 27.500h9.500L38 45h-8.500Z')],
    codo: [m('M9 3h10l.5 17c4 2 5 6 3 10l-5 3h-8c-4-3-4.500-8-1.500-12Z'), m('M26 25.500l19-1v5l-19 2Z'), m('M9 36c5 1 9-1 13-2.500l23 .5v5L14 42c-4 0-6-3-5-6Z'), a(c(20, 29, 4.5))],
    mano: [m('M14 45c-1.500-6-6.500-10-9-15.500-1.500-3.500 2.500-6 5.500-3l4 4.500V11c0-4.500 5.500-4.500 5.500 0V7c0-4.500 5.500-4.500 5.500 0v3c0-4.500 5.500-4.500 5.500 0v5c0-4 5.500-4 5.500 0v17c0 6-2 9-3 13Z'), l('M20 11v13M25.500 10v14M31 15v9')],
    muneca: [m('M14 30c-3-4-6-6-8-10-1.200-3 2-4.500 4.500-2.500l3.500 3V8c0-4 5-4 5 0V5.500c0-4 5-4 5 0V8c0-4 5-4 5 0v4c0-3.500 5-3.500 5 0v10c0 4-1.500 6-2.500 8.500V45H16V34Z'), a(q(13.5, 31, 20.5, 6, 3)), l('M19 8v10M24 8v10M29 12v7')],
    cadera: [m('M4 5c14-2 24 4 25 14-5 1-7.500 5-7.500 9.500C11 30 4 20 4 5Z'), a(c(29, 25.5, 6.8)), m('M33 19.500l8 1.500c4 1 4 5.500 2.800 8.500L42 45h-9l-1.500-12 3.500-5Z')],
    rodilla: [m('M18 3h12l1 12c6 2 6 10 0 10.500H17C11 25 11 17 17 15Z'), m('M16.500 30h15c4 0 4 5.500 0 8L30 45H18l-1.500-7c-4-2.500-4-8 0-8Z'), a(q(13.5, 26.2, 21, 3.2, 1.6)), l(c(24, 17, 4.2))],
    pie: [m('M13 3h12v18c0 4 4 5 9 7 7 2.500 11 4 11 9.500 0 3.500-2 5-5.500 5H13c-5 0-7-3-6-7.500C8 29 13 27 13 20Z'), a('M36 30c5 1.800 7.500 3.500 7.500 7.300 0 2.500-1.300 3.700-4 3.700H35Z')],
    tobillo: [m('M13 3h12v18c0 4 4 5 9 7 7 2.500 11 4 11 9.500 0 3.500-2 5-5.500 5H13c-5 0-7-3-6-7.500C8 29 13 27 13 20Z'), a(c(19, 27, 4.6))],
    hueso: [m('M15 11a5.500 5.500 0 1 0-6 7.500 5.500 5.500 0 1 0 8 5L30.500 37a5.500 5.500 0 1 0 8-5 5.500 5.500 0 1 0-6-7.500L23 17c-2.500-2.500-3-6.500-8-6Z')],
    placa: [m('M17 3h14l-2 9v24l3 9H16l3-9V12Z'), l('M19 26l10-5'), a(q(21, 9, 6, 30, 3))],
    placaP: [m('M18 6h12l-1.500 8v20l2 8H17.500l2-8V14Z'), l('M19.500 26l9-4'), a(q(21.5, 14, 5, 20, 2.5))],
    placaM: [m('M20 9h8l-1 6v18l1.500 6h-9L21 33V15Z'), l('M21 26l6-3'), a(q(22, 18, 4, 12, 2))],
    tornillo: [m('M14 4h20v8H14Z'), m('M19.500 12h9v24L24 45l-4.500-9Z'), l('M17 18l14-3M17 24l14-3M17 30l14-3M17 36l14-3')],
    yeso: [m('M13 3h12v18c0 4 4 5 9 7 7 2.500 11 4 11 9.500 0 3.500-2 5-5.500 5H13c-5 0-7-3-6-7.500C8 29 13 27 13 20Z'), l('M13 9h12M13 15h12M12 21h13.500M9.500 27l19-1M7.500 34l17-7M10 42l20-14.500M22 42.500L38 30')],
    corte: [m('M15 3h16c.5 8-1 12-1.500 17h-13C16 15 14 11 15 3Z'), m('M16.500 29h13c0 6 .5 9 0 16H17c-.3-7-.5-10-.5-16Z'), a('M7 23.300h34v2.400H7Z')],
    dedo: [m('M15 45V17c0-14 18-14 18 0v28Z'), a('M19 18c0-9 10-9 10 0v6c0 2-10 2-10 0Z'), l('M17 34h14')],
    piel: [m(q(4, 10, 40, 28, 7)), l('M9 24c8-5 22-5 30 0'), a('M13.500 17h2.200v12h-2.200ZM20 15h2.200v13H20ZM26.500 15h2.200v13h-2.200ZM33 17h2.200v12H33Z')],
    colgajo: [m(q(4, 6, 40, 36, 7)), l('M12 34V19a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v15'), a('M12 34l12-11 12 11Z')],
    micro: [m('M18 4l8-1 4 19-8 2Z'), m('M9 40h30v5H9Z'), l('M29 9c9 3 12 14 7 23-1.500 3-4 5.500-6 8M13 32h17'), a(c(24, 28, 2.4))],
    muestra: [m('M17 4h14v3h-2v11l10 20c2 3.500.5 7-4 7H13c-4.500 0-6-3.500-4-7l10-20V7h-2Z'), a('M15.500 31h17l3.800 7.500c1 2-.3 3.500-2.300 3.500H14c-2 0-3.300-1.500-2.300-3.500Z')],
    organo: [m('M24 42C11 33 4 26 4 17 4 10 9 6 14.500 6c4 0 7.500 2 9.500 6 2-4 5.500-6 9.500-6C39 6 44 10 44 17c0 9-7 16-20 25Z'), a('M22.500 16h3v5.500H31v3h-5.500V30h-3v-5.500H17v-3h5.500Z')],
    urgencia: [m(q(5, 12, 38, 30, 6)), l('M17 12V8c0-2 1-3 3-3h8c2 0 3 1 3 3v4'), a('M21.500 19h5v5.500H32v5h-5.500V35h-5v-5.500H16v-5h5.500Z')],
    cama: [t('M5 10v31M43 27v14M5 33h38', 4.4), m('M10 19h11c3 0 4 2 4 4v7H10Z'), m('M27 23h11c3 0 5 2 5 5v2H27Z')],
    general: [m('M4 17h40l-4 21a4 4 0 0 1-4 3H12a4 4 0 0 1-4-3Z'), t('M15 17V6M24 17V5M33 17V8', 3.2), l('M9.500 25h29')]
  };

  // ── Instrumentos, siempre verticales: así también se ordenan dentro de la bandeja ──
  const aros = [l(c(17, 39, 5)), l(c(31, 39, 5))];
  const I = {
    pinza: [t('M20 34.500L27.500 13 26 3M28 34.500L20.500 13 22 3', 2.8), ...aros, a(c(24, 23.5, 1.8))],
    tijera: [m('M22 24L16 4c6 4 9 11 10 18Z'), m('M26 24l6-20c-6 4-9 11-10 18Z'), t('M22.500 23L30 34.500M25.500 23L18 34.500', 2.8), ...aros, a(c(24, 23.5, 1.8))],
    porta: [t('M20 34.500L26 15M28 34.500L22 15', 3), m('M20.500 4h7l1.500 12h-10Z'), ...aros, l('M21.500 8h5M21 12h6')],
    disec: [t('M23 44C15 32 17 18 23 4M25 44c8-12 6-26 0-40', 2.8), l('M18.500 24h2M27.500 24h2')],
    separador: [t('M33 5H21v38h12', 5), l('M21 17v14')],
    valva: [m('M12 4h24v5c0 3-2 4-5 4H17c-3 0-5-1-5-4Z'), t('M24 13v24', 4), m(q(19.5, 34, 9, 11, 4))],
    clamp: [t('M20 34.500L26 18c1.500-5 0-9-6-13M28 34.500L22 18c1-4 4-7 1.500-12', 2.8), ...aros, a(c(24, 23.5, 1.8))],
    bisturi: [m('M20.500 20h7v24h-7Z'), a('M21 18V11c0-4 3.500-6 6-8v15Z'), l('M24 26v12')],
    optica: [m('M22.300 3h3.400v24h-3.400Z'), m('M18.500 27h11v7h-11Z'), m('M16 34h16v9H16Z'), a('M29.500 29h8v3h-8Z')],
    trocar: [m('M24 3l4 6v19h-8V9Z'), m('M13 28h22v9H13Z'), a(c(24, 40.5, 3.5))],
    osteotomo: [a('M18 3h12l-2 10h-8Z'), m('M21 13h6v12h-6Z'), m(q(18.5, 25, 11, 20, 4)), l('M22 30v10M26 30v10')],
    gubia: [t('M20 44l5-22c1-6-1-10-4-14M28 44l-5-22c-1-6 1-10 4-14', 3.6), m('M20 3h8v7h-8Z'), a(c(24, 22, 2))],
    sierra: [m('M20 3h8v28h-8Z'), l('M28 5l3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2 3 2-3 2'), m(q(16, 31, 16, 14, 5)), a(q(21, 35, 6, 6, 3))],
    laringo: [m(q(26, 20, 9, 25, 3)), t('M30 20C28 10 20 7 12 6', 4.4), a(c(12, 6, 2.2))],
    especulo: [m('M12 5h24l-7 17h-10Z'), t('M24 22v22', 4), l('M24 7v13')],
    espejo: [m(c(24, 11, 8)), t('M24 19v26', 3.4), a(c(24, 11, 3.6))],
    dilatador: [t('M28 4c-5 6-4 14-4 40', 3.6), a(c(28, 5, 2.6)), l('M19 40h10')],
    cureta: [l(c(24, 9, 5.5)), t('M24 14.500V45', 3.4), l('M20.500 28h7M20.500 32h7')],
    aguja: [t('M24 3v20', 1.8), m('M20 23h8v4h-8Z'), m('M18 27h12v13H18Z'), l('M24 40v5M20 45h8M18 32h5M18 36h5')],
    clip: [t('M20 3v12c0 4 8 4 8 0V3', 3), t('M24 18v26', 3.4), a('M18 27h12v3H18Z')],
    forceps: [t('M21 44V28C12 22 13 8 22 4M27 44V28c9-6 8-20-1-24', 3), a(c(24, 28, 2))],
    martillo: [m(q(12, 4, 24, 12, 3)), t('M24 16v28', 4.4)],
    copa: [m('M9 16h30c0 11-6 17-15 17S9 27 9 16Z'), a('M13 20h22c-.5 2-1 3.500-2 5H15c-1-1.500-1.500-3-2-5Z')]
  };

  // ── Qué lleva cada caja: [patrón sobre el nombre sin tildes, zona, instrumento, punto del cuerpo]. Gana la primera que calza ──
  const REGLAS = [
    ['shinova', 'mano', 'disec', 'mano'], ['blefaro|parpado', 'parpado', 'tijera', 'ojo'], ['chalazi', 'parpado', 'cureta', 'ojo'], ['lagrimal', 'parpado', 'dilatador', 'ojo'],
    ['catarat|retina|glaucom|pterig|estrabism|vitre|cornea|conjuntiv|ocular|enuclea|cirugia valle|extraccion puntos|caja plastia', 'ojo', 'disec', 'ojo'],
    ['amigdal|adenoid', 'garganta', 'tijera', 'boca'], ['esofagoscop|sengstaken', 'estomago', 'dilatador', 'torax'],
    ['perinasal', 'nariz', 'optica', 'nariz'], ['meatotom', 'nariz', 'pinza', 'nariz'], ['cartilago', 'nariz', 'bisturi', 'nariz'], ['frontal|trefinac|fractura nasal', 'nariz', 'osteotomo', 'nariz'], ['taponamiento|septoplast|tabique|nasal', 'nariz', 'especulo', 'nariz'],
    ['endoscopica de oido', 'oido', 'optica', 'oido'], ['radical de oido', 'oido', 'cureta', 'oido'], ['oido|timpan|otic', 'oido', 'especulo', 'oido'], ['consultas orl', 'oido', 'especulo', 'oido'], ['endoscopios rigidos', 'nariz', 'optica', 'nariz'], ['menor orl', 'garganta', 'bisturi', 'boca'],
    ['traqueo', 'laringe', 'dilatador', 'cuello'], ['laringoscopi', 'laringe', 'laringo', 'cuello'], ['magill', 'laringe', 'pinza', 'cuello'], ['laring|fono', 'laringe', 'pinza', 'cuello'],
    ['ortognat|maxilo|trauma pol', 'cara', 'osteotomo', 'cara'], ['periodon', 'diente', 'cureta', 'boca'], ['bucal|endodon|operatoria|protesis', 'diente', 'espejo', 'boca'],
    ['cabeza y cuello', 'cara', 'osteotomo', 'cara'], ['comando', 'cara', 'separador', 'cara'], ['bocio|caja cuello', 'cuello', 'pinza', 'cuello'], ['lifting', 'cara', 'tijera', 'cara'],
    ['carotid', 'vaso', 'clamp', 'cuello'], ['aorta', 'aorta', 'clamp', 'torax'], ['fistula', 'vaso', 'clamp', 'antebrazo'], ['safenect', 'pierna', 'dilatador', 'pierna'], ['femoral', 'vaso', 'clamp', 'ingle'], ['clavia', 'vaso', 'aguja', 'clavicula'], ['angiograf|denudac', 'vaso', 'aguja', 'antebrazo'], ['dilatadores vasc', 'vaso', 'dilatador', 'antebrazo'],
    ['ligadura de vasos', 'vaso', 'clip', 'abdomen'], ['coledoscofibro', 'higado', 'optica', 'higado'], ['vascular biliar|biliar|coledoco|colecist|hepatic', 'higado', 'clamp', 'higado'], ['vascular', 'vaso', 'clamp', 'pierna'], ['gemini', 'vaso', 'pinza', 'abdomen'],
    ['ascitica', 'pared', 'aguja', 'abdomen'], ['pleur|torax|toracotom', 'pulmon', 'separador', 'torax'],
    ['abdomen y mamas|^mama', 'mama', 'disec', 'mama'], ['colgajo', 'colgajo', 'disec', 'torax'], ['plastica basica', 'colgajo', 'bisturi', 'cara'], ['abdominoplast', 'pared', 'bisturi', 'abdomen'],
    ['nefroscop', 'rinon', 'optica', 'rinon'], ['ureterorenoscop', 'rinon', 'optica', 'rinon'], ['renal', 'rinon', 'separador', 'rinon'], ['procuramiento', 'organo', 'separador', 'abdomen'],
    ['rtu|uretrotom', 'vejiga', 'optica', 'vejiga'], ['prostat', 'vejiga', 'pinza', 'vejiga'], ['laparosc.*urolog', 'rinon', 'trocar', 'rinon'], ['vasectom|genital', 'genital', 'pinza', 'ingle'], ['piso pelvico', 'pelvis', 'valva', 'vejiga'],
    ['apendicect', 'colon', 'pinza', 'fosa'], ['clamp intestinal', 'colon', 'clamp', 'abdomen'], ['proctolog', 'recto', 'especulo', 'vejiga'], ['bariatric', 'estomago', 'trocar', 'estomago'], ['gastrect|reflujo|estomago', 'estomago', 'clamp', 'estomago'], ['hernio|eventrac', 'hernia', 'separador', 'ingle'],
    ['opticas|laparosc', 'pared', 'trocar', 'abdomen'], ['separador abdominal|thompson|caja de valvas', 'pared', 'valva', 'abdomen'], ['abdominal|peritoneal', 'pared', 'separador', 'abdomen'], ['septico', 'pared', 'copa', 'abdomen'],
    ['amputac', 'corte', 'sierra', 'pierna'], ['onisect', 'dedo', 'tijera', 'pie'], ['parto', 'parto', 'forceps', 'vejiga'],
    ['artroscop.*hombro', 'hombro', 'optica', 'hombro'], ['hombro', 'hombro', 'separador', 'hombro'], ['humero|codo', 'codo', 'osteotomo', 'codo'], ['muneca', 'muneca', 'osteotomo', 'muneca'], ['tendon|cirugia mano', 'mano', 'disec', 'mano'],
    ['charnley|cadera', 'cadera', 'separador', 'cadera'], ['menisco|ligamento|artroscop|microfractura', 'rodilla', 'optica', 'rodilla'], ['napoleon', 'hueso', 'separador', 'pierna'], ['tobillo', 'tobillo', 'osteotomo', 'tobillo'], ['caja pie', 'pie', 'osteotomo', 'pie'], ['columna', 'columna', 'gubia', 'columna'],
    ['grandes frag', 'placa', 'osteotomo', 'pierna'], ['pequeno frag', 'placaP', 'osteotomo', 'antebrazo'], ['mini frag', 'placaM', 'osteotomo', 'mano'], ['tornillo', 'tornillo', 'osteotomo', 'pierna'], ['yeso', 'yeso', 'sierra', 'tobillo'], ['artrodes', 'placa', 'martillo', 'tobillo'], ['cincel', 'hueso', 'osteotomo', 'pierna'], ['gubias', 'hueso', 'gubia', 'pierna'],
    ['corriente|revision|traumatolog', 'hueso', 'martillo', 'pierna'], ['^caja aseo', 'hueso', 'copa', 'pierna'],
    ['anatomia patologica', 'muestra', 'tijera', ''], ['microcirug', 'micro', 'disec', ''], ['sutura cara', 'cara', 'porta', 'cara'], ['sutura', 'piel', 'porta', ''], ['curacion', 'piel', 'disec', ''], ['emergencia|upc', 'urgencia', 'pinza', ''], ['hospitalizacion', 'cama', 'pinza', ''],
    ['menor', 'piel', 'bisturi', ''], ['mosquito', 'general', 'pinza', ''], ['cirugia general|resano|procedimiento', 'general', 'tijera', '']
  ].map(([r, ...v]) => [new RegExp(r), ...v]);
  const llano = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const de = b => { const n = llano(b.name), r = REGLAS.find(x => x[0].test(n)); return r ? { zona: r[1], ins: r[2], punto: r[3] } : { zona: 'general', ins: 'pinza', punto: '' }; };

  // Tonos por especialidad, desaturados: [fuerte, medio, claro]
  const TONO = { 'Cirugía general': ['#2F4C8C', '#8FA6D6', '#E3E9F6'], Traumatología: ['#8A5528', '#D3A67A', '#F5EADF'], Otorrinolaringología: ['#5B4A8F', '#AC9FD6', '#ECE8F6'], Oftalmología: ['#1F6A8C', '#86BBD2', '#DFEFF5'], Urología: ['#1F6F66', '#86BFB6', '#DDF0EC'], Dental: ['#40607A', '#9DB6C8', '#E5ECF1'], Laparoscopía: ['#8C3A62', '#D596B4', '#F6E5ED'] };
  const tono = b => TONO[b.specialty.replace('Instrumental ', '')] || TONO['Cirugía general'];

  const capas = (L, { linea, masa, acento, ancho = 2, tubo = masa }) => L.map(([k, d, w]) => k === 't'
    ? `<path d="${d}" fill="none" stroke="${linea}" stroke-width="${w}"/>${masa !== linea && w > 3.4 ? `<path d="${d}" fill="none" stroke="${tubo}" stroke-width="${w - 2 * ancho * .8}"/>` : ''}`
    : `<path d="${d}" fill="${k === 'm' ? masa : k === 'a' ? acento : 'none'}" stroke="${k === 'a' ? 'none' : linea}" stroke-width="${ancho}"/>`).join('');
  const marco = (vb, dentro) => `<svg viewBox="${vb}" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dentro}</svg>`;

  // ── Estilo 4: la bandeja real, dibujada desde la lista de piezas ──
  const TIPO = [['tijera', /tijera/], ['porta', /porta ?-?agujas?/], ['clamp', /clamp|bulldog|satinsky/], ['disec', /adson|diseccion|joyero|bayoneta/], ['valva', /valva/], ['separador', /separador|gancho|retractor|elevador|legra|espatula|disector/], ['pinza', /pinza|kocher|kelly|halste|mosquito|allis|babcock|backau|forceps/], ['bisturi', /bisturi|mango/], ['martillo', /martillo/], ['gubia', /gubia|cizalla|alicate/], ['osteotomo', /osteotom|cincel|escoplo|raspa|lima|periost/], ['cureta', /cureta|cuchar|asa|bruni/], ['espejo', /espejo/], ['especulo', /especulo|blefarost/], ['optica', /optica|telescop|endoscop|fibroscop|laringoscop|resectoscop/], ['trocar', /trocar|vaina|camisa/], ['dilatador', /sonda|dilatador|canula|tubo|estilete|guia/], ['aguja', /aguja|jering/]];
  const ANCHO = { pinza: 27, tijera: 27, porta: 27, clamp: 27, valva: 26, especulo: 26, martillo: 26, trocar: 24, optica: 24, laringo: 27, forceps: 20, sierra: 18, separador: 18, copa: 32 };   // ancho real de cada dibujo
  const conteo = b => { const o = {}; (b.pieces || []).forEach(p => { const n = llano(p.description); if (/rinon|copela|bandeja|cubeta|recipiente|contenedor|tambor|^caja/.test(n)) o.copa = (o.copa || 0) + (p.qty || 1); else { const k = TIPO.find(x => x[1].test(n)); if (k) o[k[0]] = (o[k[0]] || 0) + (p.qty || 1); } }); return o; };
  function bandeja(b) {
    const T = tono(b), o = conteo(b), copas = o.copa; delete o.copa; let L = Object.entries(o).sort((x, z) => z[1] - x[1]); const tot = L.reduce((s, x) => s + x[1], 0), cupo = copas ? 5 : 6;
    // reparte los espacios según la proporción real, con al menos uno por tipo
    L = L.slice(0, cupo); const n = L.map(x => Math.max(1, Math.round(x[1] / (tot || 1) * cupo))); while (n.reduce((s, x) => s + x, 0) > cupo) n[n.indexOf(Math.max(...n))]--;
    while (L.length && tot >= cupo && n.reduce((s, x) => s + x, 0) < cupo) n[0]++;
    const F = L.flatMap(([k], i) => Array(n[i]).fill(k)), ancho = copas ? 86 : 104, paso = ancho / Math.max(F.length, 5), x0 = 12 + (ancho - paso * F.length) / 2, esc = k => Math.min(1.02, (paso - 1) / (ANCHO[k] || 16));
    return marco('0 0 128 72', `<rect x="3" y="3" width="122" height="66" rx="8" fill="${T[2]}" stroke="${T[0]}" stroke-width="2"/><rect x="8" y="8" width="112" height="56" rx="4" fill="#fff" stroke="${T[1]}" stroke-width="1"/>`
      + F.map((k, i) => `<g transform="translate(${(x0 + paso * i + paso / 2 - 24 * esc(k)).toFixed(1)} ${(36 - 24 * esc(k)).toFixed(1)}) scale(${esc(k).toFixed(2)})">${capas(I[k], { linea: T[0], masa: T[1], acento: T[0], ancho: 1.7 })}</g>`).join('')
      + (copas ? `<circle cx="109" cy="24" r="8" fill="${T[2]}" stroke="${T[0]}" stroke-width="1.7"/><circle cx="109" cy="24" r="4.500" fill="none" stroke="${T[1]}" stroke-width="1.3"/>${copas > 1 ? `<circle cx="109" cy="47" r="8" fill="${T[2]}" stroke="${T[0]}" stroke-width="1.7"/><circle cx="109" cy="47" r="4.500" fill="none" stroke="${T[1]}" stroke-width="1.3"/>` : ''}` : '')
      + (F.length ? '' : `<text x="64" y="40" text-anchor="middle" font-size="9" font-weight="600" fill="${T[0]}">Sin detalle de piezas</text>`));
  }

  // ── Estilo 5: dónde se opera. Cuerpo completo o cabeza, con la zona encendida ──
  const CUERPO = 'M48 5c5.500 0 9 4 9 9.500S53.500 25 51.500 26.500V31c1 2 4 3 9 4.500 6 1.800 8.500 5 9.500 11l5.500 32c.7 4-4.500 5-5.500 1.200L62.500 53l-1 27 1.500 27-2 32c-.3 4-8 4-8.300 0L49.500 104h-3L43.300 139c-.3 4-8 4-8.300 0l-2-32 1.500-27-1-27L26 79.200C25 83 19.800 82 20.500 78L26 46.500c1-6 3.500-9.200 9.500-11 5-1.500 8-2.500 9-4.500v-4.500C42.500 25 39 20 39 14.500S42.500 5 48 5Z';
  const PTO = { clavicula: [57, 38], torax: [48, 47], mama: [41, 47], higado: [43, 60], estomago: [52, 59], abdomen: [48, 66], fosa: [43, 73], rinon: [55, 66], vejiga: [48, 82], ingle: [42, 85], columna: [48, 58], hombro: [31.5, 41], codo: [27.5, 59], antebrazo: [25, 68], muneca: [23.5, 74], mano: [22.5, 79], cadera: [38, 82], pierna: [41, 98], rodilla: [40.500, 110], tobillo: [39, 134], pie: [39, 139] };
  const CABEZA = 'M62 8C39 8 25 24 25 45c0 5-7 12-9 17-1 3 1 4.500 6 5 0 3-1.500 5 0 7 1 1.500 1 3 .5 4.500-2 7 1 11.500 8 11.500 5 0 9-1 11 1l1.500 13H83c-3-10-1-18 5-27 5-7 8-15 8-26C96 24 83 8 62 8Z';
  const PCA = { ojo: [35, 50], nariz: [22, 60], boca: [32, 77], oido: [66, 58], cara: [36, 66], cuello: [57, 90] };
  function cuerpo(b, x) {
    const T = tono(b), cab = PCA[x.punto], p = cab || PTO[x.punto], luz = '#F2B705';
    const pto = p ? `<circle cx="${p[0]}" cy="${p[1]}" r="${cab ? 13 : 15}" fill="${luz}" opacity=".35"/><circle cx="${p[0]}" cy="${p[1]}" r="${cab ? 6.5 : 7}" fill="${luz}" stroke="${T[0]}" stroke-width="2"/>` : '';
    if (cab) return marco('0 0 112 112', `<path d="${CABEZA}" fill="${T[1]}"/>${pto}`);
    const y = p && Math.max(2, Math.min(p[1] - 38, 80));   // encuadra la parte del cuerpo que interesa
    return p ? marco(`4 ${y} 88 66`, `<path d="${CUERPO}" fill="${T[1]}"/>${pto}`) : marco('-25 0 146 146', `<path d="${CUERPO}" fill="${T[1]}"/>`);
  }

  const claro = h => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * .76 + 61).toString(16)).join('');
  const dibuja = (L, o, x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${capas(L, o)}</g>`;
  function svg(b, e) {
    const x = de(b), T = tono(b), L = A[x.zona];
    if (e == 1) return marco('0 0 48 48', capas(L, { linea: T[0], masa: T[2], acento: T[1], ancho: 1.9 }));
    if (e == 2) return marco('0 0 48 48', capas(I[x.ins], { linea: T[0], masa: T[1], acento: T[0], ancho: 1.9 }));
    if (e == 3) return marco('0 0 84 48', dibuja(L, { linea: '#fff', masa: claro(T[0]), acento: '#fff', ancho: 1.9 }, 0, 0, 1) + dibuja(I[x.ins], { linea: '#fff', masa: claro(T[0]), acento: '#fff', ancho: 2 }, 47, 3, .88));
    if (e == 4) return bandeja(b);
    return cuerpo(b, x);
  }
  const fondo = (b, e) => { const T = tono(b); return e == 3 ? T[0] : e == 4 ? '#fff' : T[2]; };
  const ESTILOS = [[1, 'Zona del cuerpo', 'Qué parte se opera, en línea y tono suave'], [2, 'Instrumento', 'La pieza que distingue a la caja'], [3, 'Zona + instrumento', 'Las dos juntas, sobre el color de la especialidad'], [4, 'Bandeja real', 'Dibujada desde la lista de piezas de cada caja'], [5, 'Mapa del cuerpo', 'El punto que se opera, encendido']];
  g.IcoCaja = { svg, fondo, de, tono, conteo, ESTILOS, A, I };
})(typeof window !== 'undefined' ? window : globalThis);
