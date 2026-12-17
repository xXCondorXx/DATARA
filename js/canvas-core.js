// =========================================================
// DATARA — Núcleo 3D Wireframe (#ecosistema) & Simulador (#soluciones)
// =========================================================

export class CoreWireframeEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.config = {
      topology: 'neural',
      density: 42,
      speed: 1.0,
      color: '#20B9DC'
    };

    this.rotX = 0.25;
    this.rotY = 0;
    this.isDragging = false;
    this.lastPtr = { x: 0, y: 0 };
    this.velX = 0;
    this.velY = 0.005;
    this.time = 0;

    this.points = [];
    this.edges = [];
    this.orbitNodes = [
      { x: 0, y: -140, z: 0, r: 14, label: 'Conexión' },
      { x: -56, y: -116, z: 22, r: 10, label: 'Inteligencia' },
      { x: 56, y: -114, z: -20, r: 11, label: 'Evolución' }
    ];

    this.resize();
    this.rebuild();
    this.bindEvents();
    this.loop();
  }

  updateConfig(partial) {
    Object.assign(this.config, partial);
    if (partial.topology !== undefined || partial.density !== undefined) {
      this.rebuild();
    }
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    this.width = rect.width || 680;
    this.height = rect.height || 410;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());

    this.canvas.addEventListener('pointerdown', (e) => {
      this.isDragging = true;
      this.lastPtr = { x: e.clientX, y: e.clientY };
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.lastPtr.x;
      const dy = e.clientY - this.lastPtr.y;
      this.velY = dx * 0.008;
      this.velX = dy * 0.008;
      this.rotY += this.velY;
      this.rotX += this.velX;
      this.lastPtr = { x: e.clientX, y: e.clientY };
    });

    const endDrag = () => {
      this.isDragging = false;
    };
    this.canvas.addEventListener('pointerup', endDrag);
    this.canvas.addEventListener('pointercancel', endDrag);
  }

  rebuild() {
    const count = Number(this.config.density);
    const topo = this.config.topology;
    this.points = [];
    this.edges = [];

    if (topo === 'star') {
      this.points.push({ x: 0, y: 12, z: 0 });
      for (let i = 0; i < count; i++) {
        const ring = i % 2 === 0 ? 96 : 58;
        const a = (i / count) * Math.PI * 2;
        const y = Math.sin(i * 1.3) * 52 + 12;
        this.points.push({ x: Math.cos(a) * ring, y, z: Math.sin(a) * ring });
        this.edges.push([0, i + 1]);
        if (i > 0) this.edges.push([i, i + 1]);
      }
      if (count > 1) this.edges.push([1, count]);
    } else if (topo === 'dag') {
      const layers = 4;
      const perLayer = Math.max(3, Math.floor(count / layers));
      let idx = 0;
      for (let l = 0; l < layers; l++) {
        const y = (l - 1.5) * 44 + 18;
        const rad = l === 1 || l === 2 ? 92 : 48;
        for (let i = 0; i < perLayer; i++) {
          const a = (i / perLayer) * Math.PI * 2 + l * 0.4;
          this.points.push({ x: Math.cos(a) * rad, y, z: Math.sin(a) * rad });
          if (l > 0) {
            const prevStart = (l - 1) * perLayer;
            this.edges.push([prevStart + (i % perLayer), idx]);
            this.edges.push([prevStart + ((i + 1) % perLayer), idx]);
          }
          idx++;
        }
      }
    } else {
      const radius = topo === 'graph' ? 105 : 88;
      for (let i = 0; i < count; i++) {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const jitter = topo === 'graph' ? 0.72 + ((i * 37) % 10) / 22 : 1;
        this.points.push({
          x: radius * jitter * Math.sin(phi) * Math.cos(theta),
          y: radius * jitter * Math.sin(phi) * Math.sin(theta) + 18,
          z: radius * jitter * Math.cos(phi)
        });
      }
      const threshold = topo === 'graph' ? 78 : 66;
      for (let i = 0; i < this.points.length; i++) {
        for (let j = i + 1; j < this.points.length; j++) {
          const d = Math.hypot(
            this.points[i].x - this.points[j].x,
            this.points[i].y - this.points[j].y,
            this.points[i].z - this.points[j].z
          );
          if (d < threshold) this.edges.push([i, j]);
        }
      }
    }
  }

  project(p) {
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.z * cosY + p.x * sinY;

    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = z1 * cosX + p.y * sinX;

    const fov = 460;
    const scale = fov / (fov + z2 + 170);
    return {
      x: this.width / 2 + x1 * scale,
      y: this.height / 2 + y2 * scale,
      scale
    };
  }

  loop() {
    this.time += 0.016 * Number(this.config.speed);

    if (!this.isDragging) {
      this.rotY += 0.0045 * Number(this.config.speed) + this.velY * 0.15;
      this.velY *= 0.92;
      this.velX *= 0.92;
    }

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const floatY = Math.sin(this.time * 1.4) * 6;
    const projected = this.points.map((p) => this.project({ x: p.x, y: p.y + floatY, z: p.z }));

    const projOrbits = this.orbitNodes.map((b, idx) =>
      this.project({
        x: b.x,
        y: b.y + Math.sin(this.time * 1.6 + idx) * 5,
        z: b.z
      })
    );

    const topCenter = this.project({ x: 0, y: -42 + floatY, z: 0 });
    ctx.strokeStyle = 'rgba(169, 184, 204, 0.32)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    projOrbits.forEach((b) => {
      ctx.beginPath();
      ctx.moveTo(b.x, b.y);
      ctx.lineTo(topCenter.x, topCenter.y);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.strokeStyle = 'rgba(241, 244, 248, 0.28)';
    ctx.lineWidth = 1;
    for (const [a, b] of this.edges) {
      const pa = projected[a];
      const pb = projected[b];
      if (!pa || !pb) continue;
      ctx.beginPath();
      ctx.moveTo(pa.x, pa.y);
      ctx.lineTo(pb.x, pb.y);
      ctx.stroke();
    }

    projected.forEach((p, idx) => {
      ctx.fillStyle = idx % 4 === 0 ? this.config.color : idx % 7 === 0 ? '#7559E8' : '#F1F4F8';
      ctx.beginPath();
      ctx.arc(p.x, p.y, (idx === 0 ? 4.5 : 2.6) * p.scale, 0, Math.PI * 2);
      ctx.fill();
    });

    projOrbits.forEach((b, idx) => {
      ctx.strokeStyle = idx === 0 ? this.config.color : '#7559E8';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(b.x, b.y, this.orbitNodes[idx].r * b.scale, 0, Math.PI * 2);
      ctx.stroke();
    });

    requestAnimationFrame(() => this.loop());
  }
}

// =========================================================
// Simulador Interactivo de Soluciones DATARA (#soluciones)
// =========================================================
export class PipelineSimEngine {
  constructor(canvas, onMetrics) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onMetrics = onMetrics;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.running = false;
    this.mode = 'engineering';
    this.spike = 0;
    this.time = 0;
    this.particles = [];

    this.modeMeta = {
      engineering: {
        stages: ['Fuentes ERP', 'Ingesta ETL/ELT', 'Lakehouse', 'Data Quality', 'Catálogo Unificado'],
        color: '#20B9DC',
        baseThroughput: 54800,
        baseLatency: 16,
        quality: '99.9%'
      },
      analytics: {
        stages: ['Datos Históricos', 'Feature Store', 'Modelado Estadístico', 'Forecasting ML', 'Decision BI'],
        color: '#38BDF8',
        baseThroughput: 31400,
        baseLatency: 22,
        quality: '96.4% Precisión'
      },
      intelligence: {
        stages: ['Consulta Usuario', 'Router Semántico', 'RAG Híbrido', 'Agente LLM', 'Respuesta Validada'],
        color: '#7559E8',
        baseThroughput: 4200,
        baseLatency: 185,
        quality: '98.2% Citas'
      },
      cloud: {
        stages: ['On-Premise', 'Migración Cloud', 'Microsoft Fabric', 'Databricks / AWS', 'FinOps Óptimo'],
        color: '#10B981',
        baseThroughput: 78900,
        baseLatency: 14,
        quality: '99.99% SLA'
      }
    };

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.seedParticles();
    this.loop();
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    this.width = rect.width || 900;
    this.height = rect.height || 500;
    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
  }

  start() { this.running = true; }
  stop() { this.running = false; }

  setMode(mode) {
    if (this.modeMeta[mode]) {
      this.mode = mode;
      this.spike = 0.6;
    }
  }

  injectSpike() {
    this.spike = 1.0;
    for (let i = 0; i < 24; i++) {
      this.particles.push({
        t: Math.random() * 0.2,
        lane: (Math.random() - 0.5) * 44,
        speed: 0.008 + Math.random() * 0.007,
        size: 3.5
      });
    }
  }

  seedParticles() {
    this.particles = [];
    for (let i = 0; i < 36; i++) {
      this.particles.push({
        t: Math.random(),
        lane: (Math.random() - 0.5) * 32,
        speed: 0.004 + Math.random() * 0.004,
        size: 2.5
      });
    }
  }

  loop() {
    this.time += 0.016;
    this.spike = Math.max(0, this.spike - 0.006);

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    ctx.strokeStyle = 'rgba(38, 59, 86, 0.35)';
    ctx.lineWidth = 1;
    for (let x = 0; x < this.width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, this.height);
      ctx.stroke();
    }

    const meta = this.modeMeta[this.mode];
    const stages = meta.stages;
    const padX = Math.max(76, this.width * 0.09);
    const spanX = this.width - padX * 2;
    const cy = this.height * 0.5;

    const stageCoords = stages.map((name, i) => ({
      name,
      x: padX + (spanX * i) / (stages.length - 1),
      y: cy + Math.sin(this.time * 1.4 + i) * 10
    }));

    ctx.strokeStyle = 'rgba(169, 184, 204, 0.28)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    stageCoords.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.stroke();

    if (this.particles.length > 36 && this.spike < 0.1) {
      this.particles.length = 36;
    }

    const mult = this.running ? 1 + this.spike * 2.5 : 0.25;
    for (const p of this.particles) {
      p.t += p.speed * mult;
      if (p.t > 1) p.t = 0;

      const x = padX + spanX * p.t;
      const segFloat = p.t * (stageCoords.length - 1);
      const idx = Math.min(stageCoords.length - 2, Math.floor(segFloat));
      const localT = segFloat - idx;
      const baseY = stageCoords[idx].y + (stageCoords[idx + 1].y - stageCoords[idx].y) * localT;
      const y = baseY + Math.sin(p.t * Math.PI * 6 + this.time * 2) * (p.lane * 0.35);

      ctx.fillStyle = meta.color;
      ctx.beginPath();
      ctx.arc(x, y, p.size + this.spike * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    stageCoords.forEach((pt) => {
      ctx.fillStyle = '#0B1627';
      ctx.strokeStyle = meta.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F1F4F8';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(pt.name, pt.x, pt.y + 34);
    });

    if (this.running && this.onMetrics && Math.floor(this.time * 60) % 12 === 0) {
      const jitter = Math.round((Math.random() - 0.5) * 380);
      const tp = Math.round(meta.baseThroughput * (1 + this.spike * 3.8) + jitter);
      const lat = Math.round(meta.baseLatency * (1 + this.spike * 0.35));
      this.onMetrics({
        throughput: `${tp.toLocaleString('es-ES')} ev/s`,
        latency: `${lat} ms`,
        quality: meta.quality,
        status: this.spike > 0.3 ? 'ESCALANDO AUTO (5x)' : 'ÓPTIMO'
      });
    }

    requestAnimationFrame(() => this.loop());
  }
}
