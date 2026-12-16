/**
 * Interactive WebGL GLSL Kinetic Field
 * Renders a smooth simplex-inspired interference mesh reacting to pointer velocity and scroll.
 * Automatically falls back to a lightweight 2D canvas field if WebGL is unavailable.
 */
export function initWebGLHero({ onTelemetry } = {}) {
  const canvas = document.getElementById("webgl-canvas");
  if (!canvas) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const state = {
    mouseX: 0.5,
    mouseY: 0.5,
    targetX: 0.5,
    targetY: 0.5,
    velocity: 0,
    scroll: 0,
    light: document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0,
    targetLight: document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0,
    width: window.innerWidth,
    height: window.innerHeight,
    lastInput: performance.now(),
  };

  const themeObserver = new MutationObserver(() => {
    state.targetLight = document.documentElement.getAttribute("data-theme") === "light" ? 1 : 0;
    state.lastInput = performance.now();
  });
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  window.addEventListener(
    "pointermove",
    (e) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = 1.0 - e.clientY / Math.max(1, window.innerHeight);
      const dx = nx - state.targetX;
      const dy = ny - state.targetY;
      state.velocity = Math.min(1.5, state.velocity + Math.hypot(dx, dy) * 3.5);
      state.targetX = nx;
      state.targetY = ny;
      state.lastInput = performance.now();
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      state.scroll = window.scrollY / maxScroll;
      state.lastInput = performance.now();
    },
    { passive: true }
  );

  const gl =
    canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" }) ||
    canvas.getContext("experimental-webgl");

  if (!gl) {
    initFallback2D(canvas, state, prefersReduced, onTelemetry);
    return;
  }

  const vertexSrc = `
    attribute vec2 a_pos;
    varying vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragmentSrc = `
    precision highp float;
    varying vec2 v_uv;
    uniform vec2 u_res;
    uniform vec2 u_mouse;
    uniform float u_time;
    uniform float u_vel;
    uniform float u_scroll;
    uniform float u_light;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p = rot * p * 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 aspect = vec2(u_res.x / max(1.0, u_res.y), 1.0);
      vec2 uv = v_uv * aspect;
      vec2 m = u_mouse * aspect;

      float dist = length(uv - m);
      float pointerPull = exp(-dist * 2.6) * (0.35 + u_vel * 0.45);

      float t = u_time * 0.14 + u_scroll * 1.4;
      vec2 q = vec2(fbm(uv * 1.8 + vec2(t, -t * 0.6)), fbm(uv * 1.8 + vec2(-t * 0.5, t * 0.8)));
      float field = fbm(uv * 2.2 + q * 1.65 + (uv - m) * pointerPull);

      // Kinetic contour ridges
      float contour = abs(fract(field * 7.5 - t * 0.6) - 0.5);
      float line = smoothstep(0.065, 0.0, contour) * 0.36;

      // Dark Obsidian vs Light Editorial Paper palettes
      vec3 darkBase = vec3(0.024, 0.027, 0.041);
      vec3 lightBase = vec3(0.965, 0.969, 0.980);
      vec3 coral = vec3(1.0, 0.36, 0.21);
      vec3 mint = vec3(0.18, 0.90, 0.65);
      vec3 lightTeal = vec3(0.05, 0.62, 0.48);

      float coralMask = smoothstep(0.38, 0.85, field) * 0.28 + pointerPull * 0.34;
      float mintMask = smoothstep(0.50, 0.92, q.x) * 0.22;

      vec3 darkCol = darkBase;
      darkCol += coral * coralMask;
      darkCol += mint * mintMask;
      darkCol += mix(coral, mint, q.y) * line * (0.75 + pointerPull * 1.5);

      vec3 lightCol = lightBase;
      lightCol = mix(lightCol, vec3(1.0, 0.90, 0.86), coralMask * 0.65);
      lightCol = mix(lightCol, vec3(0.86, 0.97, 0.93), mintMask * 0.65);
      lightCol = mix(lightCol, mix(coral, lightTeal, q.y), line * (0.28 + pointerPull * 0.45));

      vec3 col = mix(darkCol, lightCol, u_light);

      // Subtle ambient engineering grid
      vec2 gridUv = fract(v_uv * vec2(22.0, 14.0));
      float grid = (smoothstep(0.02, 0.0, gridUv.x) + smoothstep(0.02, 0.0, gridUv.y));
      col += mix(vec3(0.65, 0.72, 0.85) * 0.035, vec3(-0.08, -0.09, -0.10) * 0.45, u_light) * grid;

      // Edge vignette
      float vig = smoothstep(1.25, 0.25, length(v_uv - 0.5));
      col *= mix(mix(0.55, 1.0, vig), mix(0.95, 1.0, vig), u_light);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, src) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compile(gl.VERTEX_SHADER, vertexSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vs || !fs) {
    initFallback2D(canvas, state, prefersReduced, onTelemetry);
    return;
  }

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    initFallback2D(canvas, state, prefersReduced, onTelemetry);
    return;
  }

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

  const posLoc = gl.getAttribLocation(program, "a_pos");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, "u_res");
  const uMouse = gl.getUniformLocation(program, "u_mouse");
  const uTime = gl.getUniformLocation(program, "u_time");
  const uVel = gl.getUniformLocation(program, "u_vel");
  const uScroll = gl.getUniformLocation(program, "u_scroll");
  const uLight = gl.getUniformLocation(program, "u_light");

  function resize() {
    state.width = window.innerWidth;
    state.height = window.innerHeight;
    const isNarrow = state.width < 768;
    const dpr = isNarrow ? 0.85 : Math.min(window.devicePixelRatio || 1, 1.35);
    const longest = Math.max(state.width, state.height, 1);
    const cssScale = isNarrow ? 0.78 : Math.min(1, 1440 / longest);
    canvas.width = Math.max(1, Math.floor(state.width * cssScale * dpr));
    canvas.height = Math.max(1, Math.floor(state.height * cssScale * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  resize();
  window.addEventListener("resize", resize, { passive: true });

  let startTime = performance.now();
  let lastFpsTime = startTime;
  let frameCount = 0;
  let skipIdleFrame = false;
  let inView = true;
  let rafId = 0;

  if ("IntersectionObserver" in window) {
    const heroSection = canvas.closest("section") || canvas;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        if (visible && !inView) {
          inView = true;
          if (!prefersReduced && !rafId) rafId = requestAnimationFrame(render);
        } else {
          inView = visible;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(heroSection);
  }

  function render(now) {
    rafId = 0;
    if (!inView) return;
    const idle = now - state.lastInput > 700;
    if (idle) {
      skipIdleFrame = !skipIdleFrame;
      if (skipIdleFrame) {
        frameCount += 1;
        if (now - lastFpsTime >= 500) {
          const fps = Math.round((frameCount * 1000) / (now - lastFpsTime));
          if (onTelemetry) onTelemetry({ fps, x: state.mouseX, y: state.mouseY });
          frameCount = 0;
          lastFpsTime = now;
        }
        rafId = requestAnimationFrame(render);
        return;
      }
    } else {
      skipIdleFrame = false;
    }

    state.mouseX += (state.targetX - state.mouseX) * 0.08;
    state.mouseY += (state.targetY - state.mouseY) * 0.08;
    state.light += (state.targetLight - state.light) * 0.12;
    state.velocity *= 0.92;

    const elapsed = (now - startTime) * 0.001;
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform2f(uMouse, state.mouseX, state.mouseY);
    gl.uniform1f(uTime, prefersReduced ? 1.2 : elapsed);
    gl.uniform1f(uVel, state.velocity);
    gl.uniform1f(uScroll, state.scroll);
    gl.uniform1f(uLight, state.light);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    frameCount += 1;
    if (now - lastFpsTime >= 500) {
      const fps = Math.round((frameCount * 1000) / (now - lastFpsTime));
      if (onTelemetry) {
        onTelemetry({ fps, x: state.mouseX, y: state.mouseY });
      }
      frameCount = 0;
      lastFpsTime = now;
    }

    if (!prefersReduced && inView) {
      rafId = requestAnimationFrame(render);
    }
  }

  rafId = requestAnimationFrame(render);
}

function initFallback2D(canvas, state, prefersReduced, onTelemetry) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  function resize() {
    const longest = Math.max(window.innerWidth, window.innerHeight, 1);
    const cssScale = Math.min(1, 1600 / longest);
    canvas.width = Math.max(1, Math.floor(window.innerWidth * cssScale));
    canvas.height = Math.max(1, Math.floor(window.innerHeight * cssScale));
  }
  resize();
  window.addEventListener("resize", resize, { passive: true });

  let skipIdleFrame = false;

  function draw(now) {
    const idle = now - state.lastInput > 700;
    if (!prefersReduced && idle) {
      skipIdleFrame = !skipIdleFrame;
      if (skipIdleFrame) {
        requestAnimationFrame(draw);
        return;
      }
    } else {
      skipIdleFrame = false;
    }

    const { width, height } = canvas;
    const isLight = state.targetLight > 0.5;
    ctx.fillStyle = isLight ? "#f6f7fa" : "#06070a";
    ctx.fillRect(0, 0, width, height);

    const gx = state.targetX * width;
    const gy = (1 - state.targetY) * height;
    const grad = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(width, height) * 0.55);
    grad.addColorStop(0, isLight ? "rgba(224, 72, 36, 0.11)" : "rgba(255, 92, 53, 0.16)");
    grad.addColorStop(0.5, isLight ? "rgba(5, 150, 105, 0.06)" : "rgba(46, 230, 166, 0.06)");
    grad.addColorStop(1, isLight ? "rgba(246, 247, 250, 0)" : "rgba(6, 7, 10, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    if (onTelemetry) onTelemetry({ fps: 60, x: state.targetX, y: state.targetY });
    if (!prefersReduced) requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}
