// =========================================================
// DATARA — Motor 3D Interactivo del Hero (#0B1627)
// Paleta oficial: #20B9DC, #2878F0, #7559E8, #F1F4F8
// =========================================================

export class HeroCanvasEngine {
  constructor(canvas, onTelemetryUpdate) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onTelemetryUpdate = onTelemetryUpdate;

    this.mode = 'star';
    this.palette = {
      fg: '#F1F4F8',
      accent: '#20B9DC',
      secondary: '#7559E8',
      muted: 'rgba(169, 184, 204, 0.22)'
    };

    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.mouse = { x: 0, y: 0, tx: 0, ty: 0, px: -999, py: -999 };
    this.pulse = 0;
    this.time = 0;

    this.nodes = [];
    this.edges = [];
    this.packets = [];

    this.resize();
    this.buildScene(this.mode);
    this.bindEvents();
    this.loop();
  }

  setMode(mode, themeClass) {
    this.mode = mode;
    const palettes = {
      'hero-mode-engineering': {
        fg: '#F1F4F8',
        accent: '#20B9DC',
        secondary: '#2878F0',
        muted: 'rgba(32, 185, 220, 0.22)'
      },
      'hero-mode-analytics': {
        fg: '#F1F4F8',
        accent: '#38BDF8',
        secondary: '#2878F0',
        muted: 'rgba(56, 189, 248, 0.22)'
      },
      'hero-mode-intelligence': {
        fg: '#F1F4F8',
        accent: '#7559E8',
        secondary: '#20B9DC',
        muted: 'rgba(117, 89, 232, 0.26)'
      },
      'hero-mode-cloud': {
        fg: '#F1F4F8',
        accent: '#20B9DC',
        secondary: '#10B981',
        muted: 'rgba(32, 185, 220, 0.22)'
      }
    };
    this.palette = palettes[themeClass] || palettes['hero-mode-engineering'];
    this.pulse = 1;
    this.buildScene(mode);
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());

    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.px = e.clientX - rect.left;
      this.mouse.py = e.clientY - rect.top;
      this.mouse.tx = ((this.mouse.px / this.width) - 0.5) * 1.1;
      this.mouse.ty = ((this.mouse.py / this.height) - 0.5) * 1.1;
    });

    this.canvas.addEventListener('pointerdown', () => {
      this.pulse = 1.4;
      if (this.onTelemetryUpdate) {
        const labels = {
          star: 'DATARA ENGINEERING · SINCRONIZACIÓN LAKEHOUSE ACTIVA',
          manifold: 'DATARA ANALYTICS · RECALIBRANDO FORECASTING Y ML',
          neural: 'DATARA INTELLIGENCE · CONECTANDO AGENTES Y RAG',
          dag: 'DATARA CLOUD · FLUJOS DESACOPLADOS EN LA NUBE'
        };
        this.onTelemetryUpdate(labels[this.mode]);
      }
    });
  }

  buildScene(mode) {
    this.nodes = [];
    this.edges = [];
    this.packets = [];

    if (mode === 'star') {
      this.nodes.push({ x: 0, y: 0, z: 0, r: 14, label: 'NÚCLEO_LAKEHOUSE' });
      const dimLabels = ['INGESTA_ETL', 'GOBIERNO', 'CALIDAD', 'MODELO_STAR', 'STREAMING', 'WAREHOUSE'];
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        this.nodes.push({
          x: Math.cos(a) * 135,
          y: Math.sin(a) * 90,
          z: Math.sin(a * 2) * 70,
          r: 8,
          label: dimLabels[i]
        });
        this.edges.push([0, i + 1]);
      }
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const idx = this.nodes.length;
        this.nodes.push({
          x: Math.cos(a) * 210,
          y: Math.sin(a) * 150,
          z: Math.cos(a * 3) * 110,
          r: 4,
          label: `FUENTE_${i + 1}`
        });
        this.edges.push([1 + (i % 6), idx]);
      }
    } else if (mode === 'manifold') {
      const grid = 7;
      const spacing = 46;
      for (let ix = 0; ix < grid; ix++) {
        for (let iz = 0; iz < grid; iz++) {
          const x = (ix - (grid - 1) / 2) * spacing;
          const z = (iz - (grid - 1) / 2) * spacing;
          this.nodes.push({ x, y: 0, z, r: 3.5, ix, iz, label: `MODELO_${ix}_${iz}` });
        }
      }
      for (let ix = 0; ix < grid; ix++) {
        for (let iz = 0; iz < grid; iz++) {
          const i = ix * grid + iz;
          if (ix < grid - 1) this.edges.push([i, (ix + 1) * grid + iz]);
          if (iz < grid - 1) this.edges.push([i, ix * grid + iz + 1]);
        }
      }
    } else if (mode === 'dag') {
      const layers = [3, 5, 4, 2];
      const layerNames = ['INGESTA', 'FABRIC', 'DATABRICKS', 'AWS'];
      let offset = 0;
      const layerOffsets = [];
      layers.forEach((count, lIdx) => {
        layerOffsets.push(offset);
        const lx = (lIdx - 1.5) * 135;
        for (let i = 0; i < count; i++) {
          const ly = (i - (count - 1) / 2) * 76;
          const lz = ((i + lIdx) % 2 === 0 ? 1 : -1) * 45;
          this.nodes.push({ x: lx, y: ly, z: lz, r: 7, label: `${layerNames[lIdx]}_${i + 1}` });
        }
        offset += count;
      });
      for (let l = 0; l < layers.length - 1; l++) {
        for (let a = 0; a < layers[l]; a++) {
          for (let b = 0; b < layers[l + 1]; b++) {
            if ((a + b) % 2 === 0 || layers[l + 1] <= 2) {
              const eIdx = this.edges.length;
              this.edges.push([layerOffsets[l] + a, layerOffsets[l + 1] + b]);
              if (eIdx % 2 === 0) {
                this.packets.push({ edge: eIdx, t: Math.random(), speed: 0.008 + Math.random() * 0.008 });
              }
            }
          }
        }
      }
    } else {
      const total = 34;
      const radius = 175;
      for (let i = 0; i < total; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        this.nodes.push({
          x: radius * Math.sin(phi) * Math.cos(theta),
          y: radius * Math.sin(phi) * Math.sin(theta),
          z: radius * Math.cos(phi),
          r: i % 5 === 0 ? 7 : 4,
          label: `NODO_IA_${i}`
        });
      }
      for (let i = 0; i < total; i++) {
        for (let j = i + 1; j < total; j++) {
          const dx = this.nodes[i].x - this.nodes[j].x;
          const dy = this.nodes[i].y - this.nodes[j].y;
          const dz = this.nodes[i].z - this.nodes[j].z;
          if (Math.hypot(dx, dy, dz) < 125) {
            this.edges.push([i, j]);
          }
        }
      }
      for (let p = 0; p < 14 && this.edges.length > 0; p++) {
        this.packets.push({
          edge: Math.floor(Math.random() * this.edges.length),
          t: Math.random(),
          speed: 0.01 + Math.random() * 0.01
        });
      }
    }
  }

  project(p, rotX, rotY, cx, cy) {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;

    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;

    const fov = 560;
    const scale = fov / (fov + z2 + 220);
    return {
      x: cx + x1 * scale,
      y: cy + y2 * scale,
      z: z2,
      scale
    };
  }

  loop() {
    this.time += 0.016;
    this.pulse *= 0.94;
    this.mouse.x += (this.mouse.tx - this.mouse.x) * 0.07;
    this.mouse.y += (this.mouse.ty - this.mouse.y) * 0.07;

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const cx = this.width > 860 ? this.width * 0.66 : this.width * 0.5;
    const cy = this.height * 0.44;

    const rotY = this.time * 0.3 + this.mouse.x * 1.4;
    const rotX = 0.3 + this.mouse.y * 0.9 + Math.sin(this.time * 0.4) * 0.08;

    if (this.mode === 'manifold') {
      for (const n of this.nodes) {
        n.y = Math.sin(n.ix * 0.7 + this.time * 2.1) * 32 + Math.cos(n.iz * 0.7 + this.time * 1.6) * 28;
      }
    }

    const projected = this.nodes.map((n, idx) => {
      const boost = 1 + this.pulse * 0.14;
      const pt = this.project(
        { x: n.x * boost, y: n.y * boost, z: n.z * boost },
        rotX,
        rotY,
        cx,
        cy
      );
      return { ...pt, r: n.r * pt.scale, label: n.label, idx };
    });

    // Anillo orbital sutil
    ctx.save();
    ctx.strokeStyle = this.palette.muted;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 240, 95, -0.18 + this.mouse.x * 0.2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.lineWidth = 1;
    for (const [a, b] of this.edges) {
      const pa = projected[a];
      const pb = projected[b];
      ctx.strokeStyle = this.palette.muted;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }

    for (const pkt of this.packets) {
      pkt.t += pkt.speed * (1 + this.pulse * 2);
      if (pkt.t > 1) pkt.t = 0;
      const edge = this.edges[pkt.edge];
      if (!edge) continue;
      const pa = projected[edge[0]];
      const pb = projected[edge[1]];
      const px = pa.x + (pb.x - pa.x) * pkt.t;
      const py = pa.y + (pb.y - pa.y) * pkt.t;
      ctx.fillStyle = this.palette.accent;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    }

    const sorted = [...projected].sort((a, b) => b.z - a.z);
    let hoveredNode = null;

    for (const p of sorted) {
      const distMouse = Math.hypot(p.x - this.mouse.px, p.y - this.mouse.py);
      const isHover = distMouse < 22;
      if (isHover) hoveredNode = p;

      ctx.fillStyle = isHover || p.idx === 0
        ? this.palette.accent
        : p.idx % 3 === 0
          ? this.palette.secondary
          : this.palette.fg;
      ctx.beginPath();
      ctx.arc(p.x, p.y, isHover ? p.r * 1.7 : p.r, 0, Math.PI * 2);
      ctx.fill();

      if (isHover) {
        ctx.strokeStyle = this.palette.accent;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    if (hoveredNode) {
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillStyle = this.palette.fg;
      ctx.fillText(hoveredNode.label, hoveredNode.x + 14, hoveredNode.y - 10);
    }

    requestAnimationFrame(() => this.loop());
  }
}
