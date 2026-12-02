const FALL_PATHS = [
  "M8 1 C10 3 12 6 11 9 C13 8 15 9 15 11 C15 13 13 14 11 13 C12 15 11 16 8 16 C5 16 4 15 5 13 C3 14 1 13 1 11 C1 9 3 8 5 9 C4 6 6 3 8 1 Z",
  "M8 1 C9 3 10 5 9 7 C11 6 13 7 13 9 C13 11 11 12 9 11 C10 13 9 16 8 16 C7 16 6 13 7 11 C5 12 3 11 3 9 C3 7 5 6 7 7 C6 5 7 3 8 1 Z",
  "M8 1 C11 3 13 7 13 11 C13 14 11 16 8 16 C5 16 3 14 3 11 C3 7 5 3 8 1 Z",
  "M8 1 C9 4 10 8 9 12 C10 12 11 13 10 15 C9 16 7 16 6 15 C5 13 6 12 7 12 C6 8 7 4 8 1 Z",
];

const SPRING_PATHS = FALL_PATHS;

const PETAL_PATHS = [
  "M8 1 C12 4 14 8 8 15 C2 8 4 4 8 1 Z",
];

const SNOWFLAKE_PATH =
  "M7.991 0a.644.644 0 0 1 .283 1.221v2.553l.986-.988a.645.645 0 0 1 .612-.839.644.644 0 1 1-.222 1.247l-1.376 1.38V7.52l1.65-.954.466-1.879a.645.645 0 0 1 .1-1.042.643.643 0 1 1 .445 1.189l-.363 1.356 3.145-1.82a.643.643 0 1 1 .282.49l-2.205 1.277 1.347.361a.643.643 0 1 1-.158.543l-1.88-.505L8.573 8l1.632.945 1.858-.535a.64.64 0 0 1 .95-.434.643.643 0 1 1-.805.98l-1.354.364L14 11.14a.641.641 0 0 1 .914.855.643.643 0 0 1-1.197-.366l-2.205-1.276.36 1.35a.642.642 0 0 1 .419.95.643.643 0 1 1-.967-.816l-.503-1.884L8.273 8.48v1.909l1.39 1.344a.644.644 0 1 1 .208 1.252.644.644 0 0 1-.606-.852l-.991-.994v3.64A.644.644 0 0 1 7.99 16a.644.644 0 0 1-.282-1.221v-2.553l-.986.988a.645.645 0 0 1-.612.839.644.644 0 1 1 .222-1.247l1.376-1.38V8.5l-1.632.945-.467 1.879q.079.068.134.163a.643.643 0 1 1-.68-.31l.364-1.357-3.145 1.82A.643.643 0 1 1 2 11.15l2.205-1.276-1.347-.361a.643.643 0 1 1 .158-.543l1.88.505L7.444 8l-1.65-.954-1.857.534a.64.64 0 0 1-.95.434.643.643 0 1 1 .805-.98l1.354-.364L2 4.85a.641.641 0 0 1-.914-.855.643.643 0 0 1 1.197.366l2.205 1.276-.36-1.35a.642.642 0 0 1-.419-.95.643.643 0 1 1 .967.816l.503 1.884L7.71 7.5V5.611L6.32 4.267a.644.644 0 1 1-.208-1.252.644.644 0 0 1 .607.852l.991.994V1.22A.644.644 0 0 1 7.991 0";
const SNOWFLAKE_PATHS = [SNOWFLAKE_PATH];

const LEAF_COLORS_LIGHT = ["#c0392b", "#d35400", "#e67e22", "#f39c12", "#f1c40f"];
const LEAF_COLORS_DARK = ["#e74c3c", "#e67e22", "#f1c40f", "#d35400", "#f4d03f"];

const SPRING_COLORS_LIGHT = ["#2ecc71", "#27ae60", "#1abc9c", "#58d68d", "#82e0aa"];
const SPRING_COLORS_DARK = ["#58d68d", "#82e0aa", "#a9dfbf", "#2ecc71", "#1abc9c"];

// Ramp from the original snowflake cyan to white; one shade per flake.
const SNOW_COLORS = ["#00bcd4", "#40cddf", "#80deea", "#bfeef4", "#ffffff"];

const PINK_COLORS = ["#ffd1dc", "#fbc2d7", "#f9a8d4", "#ffe4ec", "#f4c2d7"];
const PINK_COLORS_DARK = ["#f9a8d4", "#fbc2d7", "#ffd1dc", "#ffe4ec", "#f4c2d7"];

const SEASON_CONFIG = {
  fall: {
    paths: FALL_PATHS,
    colorsLight: LEAF_COLORS_LIGHT,
    colorsDark: LEAF_COLORS_DARK,
    swayAmp: 100,
    tiltMin: 40,
    tiltRange: 30,
    tumbleProb: 0.2,
    blowProb: 0.1,
    durationMin: 8,
    durationRange: 6,
  },
  spring: {
    paths: SPRING_PATHS,
    colorsLight: SPRING_COLORS_LIGHT,
    colorsDark: SPRING_COLORS_DARK,
    swayAmp: 30,
    tiltMin: 10,
    tiltRange: 10,
    tumbleProb: 0.05,
    blowProb: 0,
    durationMin: 6,
    durationRange: 4,
  },
  summer: {
    paths: PETAL_PATHS,
    colorsLight: PINK_COLORS,
    colorsDark: PINK_COLORS_DARK,
    swayAmp: 40,
    tiltMin: 10,
    tiltRange: 15,
    tumbleProb: 0,
    blowProb: 0,
    durationMin: 6,
    durationRange: 4,
  },
  winter: {
    paths: SNOWFLAKE_PATHS,
    colorsLight: SNOW_COLORS,
    colorsDark: SNOW_COLORS,
    swayAmp: 15,
    tiltMin: 5,
    tiltRange: 10,
    tumbleProb: 0,
    blowProb: 0,
    durationMin: 10,
    durationRange: 8,
  },
};

const CSS = `
  :host {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 9999;
    overflow: hidden;
  }
  .leaves {
    position: absolute;
    top: -10%;
    left: 0;
    width: 100%;
    height: 110%;
    pointer-events: none;
  }
  .leaf {
    position: absolute;
    top: -10%;
    opacity: 0.85;
    user-select: none;
    pointer-events: none;
    animation: fall linear infinite;
    transform-origin: center;
  }
  .leaf.tumble { animation: tumble linear infinite; }
  .leaf.blow { animation: blow linear infinite; }
  .leaf.hide-narrow { display: none; }
  @keyframes fall {
    0% { transform: translateY(-10.0vh) translateX(calc(var(--sway) * 0.000)) rotate(calc(var(--rotation) + var(--tilt) * 1.000)) scaleX(1); }
    5% { transform: translateY(-3.5vh) translateX(calc(var(--sway) * 0.809)) rotate(calc(var(--rotation) + var(--tilt) * 0.588)) scaleX(1); }
    10% { transform: translateY(3.0vh) translateX(calc(var(--sway) * 0.951)) rotate(calc(var(--rotation) + var(--tilt) * -0.309)) scaleX(1); }
    15% { transform: translateY(9.5vh) translateX(calc(var(--sway) * 0.309)) rotate(calc(var(--rotation) + var(--tilt) * -0.951)) scaleX(1); }
    20% { transform: translateY(16.0vh) translateX(calc(var(--sway) * -0.588)) rotate(calc(var(--rotation) + var(--tilt) * -0.809)) scaleX(1); }
    25% { transform: translateY(22.5vh) translateX(calc(var(--sway) * -1.000)) rotate(calc(var(--rotation) + var(--tilt) * -0.000)) scaleX(1); }
    30% { transform: translateY(29.0vh) translateX(calc(var(--sway) * -0.588)) rotate(calc(var(--rotation) + var(--tilt) * 0.809)) scaleX(1); }
    35% { transform: translateY(35.5vh) translateX(calc(var(--sway) * 0.309)) rotate(calc(var(--rotation) + var(--tilt) * 0.951)) scaleX(1); }
    40% { transform: translateY(42.0vh) translateX(calc(var(--sway) * 0.951)) rotate(calc(var(--rotation) + var(--tilt) * 0.309)) scaleX(1); }
    45% { transform: translateY(48.5vh) translateX(calc(var(--sway) * 0.809)) rotate(calc(var(--rotation) + var(--tilt) * -0.588)) scaleX(1); }
    50% { transform: translateY(55.0vh) translateX(calc(var(--sway) * 0.000)) rotate(calc(var(--rotation) + var(--tilt) * -1.000)) scaleX(1); }
    55% { transform: translateY(61.5vh) translateX(calc(var(--sway) * -0.809)) rotate(calc(var(--rotation) + var(--tilt) * -0.588)) scaleX(1); }
    60% { transform: translateY(68.0vh) translateX(calc(var(--sway) * -0.951)) rotate(calc(var(--rotation) + var(--tilt) * 0.309)) scaleX(1); }
    65% { transform: translateY(74.5vh) translateX(calc(var(--sway) * -0.309)) rotate(calc(var(--rotation) + var(--tilt) * 0.951)) scaleX(1); }
    70% { transform: translateY(81.0vh) translateX(calc(var(--sway) * 0.588)) rotate(calc(var(--rotation) + var(--tilt) * 0.809)) scaleX(1); }
    75% { transform: translateY(87.5vh) translateX(calc(var(--sway) * 1.000)) rotate(calc(var(--rotation) + var(--tilt) * 0.000)) scaleX(1); }
    80% { transform: translateY(94.0vh) translateX(calc(var(--sway) * 0.588)) rotate(calc(var(--rotation) + var(--tilt) * -0.809)) scaleX(1); }
    85% { transform: translateY(100.5vh) translateX(calc(var(--sway) * -0.309)) rotate(calc(var(--rotation) + var(--tilt) * -0.951)) scaleX(1); }
    90% { transform: translateY(107.0vh) translateX(calc(var(--sway) * -0.951)) rotate(calc(var(--rotation) + var(--tilt) * -0.309)) scaleX(1); }
    95% { transform: translateY(113.5vh) translateX(calc(var(--sway) * -0.809)) rotate(calc(var(--rotation) + var(--tilt) * 0.588)) scaleX(1); }
    100% { transform: translateY(120.0vh) translateX(calc(var(--sway) * -0.000)) rotate(calc(var(--rotation) + var(--tilt) * 1.000)) scaleX(1); }
  }
  @keyframes tumble {
    0% { transform: translateY(-10vh) translateX(0) rotate(var(--rotation)) scaleX(1); }
    25% { transform: translateY(27.5vh) translateX(calc(var(--sway) * 0.2)) rotate(calc(var(--rotation) + 180deg)) scaleX(1); }
    50% { transform: translateY(55vh) translateX(0) rotate(calc(var(--rotation) + 360deg)) scaleX(1); }
    75% { transform: translateY(82.5vh) translateX(calc(var(--sway) * -0.2)) rotate(calc(var(--rotation) + 540deg)) scaleX(1); }
    100% { transform: translateY(120vh) translateX(0) rotate(calc(var(--rotation) + 720deg)) scaleX(1); }
  }
  @keyframes blow {
    0% { transform: translateY(-10vh) translateX(-20vw) rotate(var(--rotation)) scaleX(1); }
    25% { transform: translateY(27.5vh) translateX(10vw) rotate(calc(var(--rotation) + 90deg)) scaleX(1); }
    50% { transform: translateY(55vh) translateX(40vw) rotate(calc(var(--rotation) + 180deg)) scaleX(1); }
    75% { transform: translateY(82.5vh) translateX(70vw) rotate(calc(var(--rotation) + 270deg)) scaleX(1); }
    100% { transform: translateY(120vh) translateX(100vw) rotate(calc(var(--rotation) + 360deg)) scaleX(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .leaf { animation: none; display: none; }
  }
`;

class HaLeaves extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._enabled = false;
    this._narrow = false;
    this._darkMode = false;
    this._season = "auto";
    this._hemisphere = "north";
    this._leaves = [];
    this._paths = FALL_PATHS;
    this._maxLeaves = 56;

    const style = document.createElement("style");
    style.textContent = CSS;
    this.shadowRoot.appendChild(style);

    this._container = document.createElement("div");
    this._container.className = "leaves";
    this._container.setAttribute("aria-hidden", "true");
    this.shadowRoot.appendChild(this._container);

    this._render();
  }

  static get observedAttributes() {
    return ["enabled", "narrow", "dark-mode", "darkmode", "season", "hemisphere"];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (name === "enabled") this.enabled = newValue !== null;
    if (name === "narrow") this.narrow = newValue !== null;
    if (name === "dark-mode" || name === "darkmode") this.darkMode = newValue !== null;
    if (name === "season") this.season = newValue || "auto";
    if (name === "hemisphere") this.hemisphere = newValue || "north";
  }

  get enabled() { return this._enabled; }
  set enabled(value) {
    this._enabled = !!value;
    this._generateLeaves();
    this._render();
  }

  get narrow() { return this._narrow; }
  set narrow(value) {
    this._narrow = !!value;
    this._render();
  }

  get darkMode() { return this._darkMode; }
  set darkMode(value) {
    this._darkMode = !!value;
    this._generateLeaves();
    this._render();
  }

  get season() { return this._season; }
  set season(value) {
    this._season = value || "auto";
    this._generateLeaves();
    this._render();
  }

  get hemisphere() { return this._hemisphere; }
  set hemisphere(value) {
    this._hemisphere = value || "north";
    this._generateLeaves();
    this._render();
  }

  _resolveSeason() {
    const month = new Date().getMonth();
    const north = this._hemisphere !== "south";
    if (north) {
      if (month <= 1 || month === 11) return "winter";
      if (month <= 4) return "spring";
      if (month <= 7) return "summer";
      return "fall";
    }
    if (month <= 1 || month === 11) return "summer";
    if (month <= 4) return "fall";
    if (month <= 7) return "winter";
    return "spring";
  }

  _seasonConfig() {
    const season = this._season === "auto" ? this._resolveSeason() : this._season;
    return SEASON_CONFIG[season] || SEASON_CONFIG.fall;
  }

  _generateLeaves() {
    if (!this._enabled) {
      this._leaves = [];
      return;
    }
    const cfg = this._seasonConfig();
    this._paths = cfg.paths;
    const colors = this._darkMode ? cfg.colorsDark : cfg.colorsLight;
    const leaves = [];
    for (let i = 0; i < this._maxLeaves; i++) {
      leaves.push({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 16 + 12,
        duration: Math.random() * cfg.durationRange + cfg.durationMin,
        delay: Math.random() * 5.5,
        rotation: Math.random() * 720 - 360,
        sway: Math.random() * cfg.swayAmp * 2 - cfg.swayAmp,
        tilt: Math.random() * cfg.tiltRange + cfg.tiltMin,
        tumble: Math.random() < cfg.tumbleProb,
        blow: Math.random() < cfg.blowProb,
        type: Math.floor(Math.random() * cfg.paths.length),
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    this._leaves = leaves;
  }

  _render() {
    this._container.innerHTML = "";
    if (!this._enabled) return;
    this._container.className = "leaves " + (this._darkMode ? "dark" : "light");

    this._leaves.forEach((leaf) => {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 16 16");
      svg.setAttribute("fill", "none");
      svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      svg.classList.add("leaf");
      if (leaf.tumble) svg.classList.add("tumble");
      else if (leaf.blow) svg.classList.add("blow");
      if (this._narrow && leaf.id >= 35) svg.classList.add("hide-narrow");

      svg.style.left = leaf.left + "%";
      svg.style.width = leaf.size + "px";
      svg.style.height = leaf.size + "px";
      svg.style.animationDuration = leaf.duration + "s";
      svg.style.animationDelay = leaf.delay + "s";
      svg.style.setProperty("--rotation", leaf.rotation + "deg");
      svg.style.setProperty("--sway", leaf.sway + "px");
      svg.style.setProperty("--tilt", leaf.tilt + "deg");
      svg.style.color = leaf.color;

      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", this._paths[leaf.type]);
      path.setAttribute("fill", "currentColor");
      svg.appendChild(path);

      this._container.appendChild(svg);
    });
  }
}

if (!customElements.get("ha-leaves")) {
  customElements.define("ha-leaves", HaLeaves);
}

console.info("[ha-leaves] module loaded");

if (typeof document !== "undefined") {
  const inject = () => {
    if (document.querySelector("ha-leaves")) return;
    const el = document.createElement("ha-leaves");
    el.enabled = true;
    (document.body || document.documentElement).appendChild(el);
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inject, { once: true });
  } else {
    inject();
  }
}
