import { CPUS, GPUS, matchGpuFromString, inferRamFromGpu } from '../data/hardware-db.js';

function detectOs() {
  const ua = (navigator.userAgent || '').toLowerCase();
  const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();

  if (/android|iphone|ipad|ipod|cros/.test(ua)) return 'mobile';
  if (platform.includes('mac') || ua.includes('mac os')) {
    // Check WebGL renderer later to refine Apple Silicon vs Intel
    return 'macos_arm';
  }
  if (platform.includes('linux') || ua.includes('linux')) return 'linux';
  return 'windows';
}

function getWebGLInfo() {
  const result = {
    renderer: '',
    vendor: '',
    maxTextureSize: 0,
    webgl2: false
  };
  try {
    const canvas = document.createElement('canvas');
    const glOpts = { powerPreference: 'high-performance' };
    const gl = canvas.getContext('webgl2', glOpts) || canvas.getContext('webgl', glOpts);
    if (!gl) return result;
    result.webgl2 = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
    result.maxTextureSize = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 0;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      result.renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '';
      result.vendor = gl.getParameter(ext.UNMASKED_VENDOR_WEBGL) || '';
    } else {
      result.renderer = gl.getParameter(gl.RENDERER) || '';
      result.vendor = gl.getParameter(gl.VENDOR) || '';
    }
  } catch {
    // Ignore blocked WebGL
  }
  return result;
}

async function getWebGPUInfo() {
  try {
    if (!navigator.gpu) return { supported: false };
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter) return { supported: false };
    const info = adapter.info || (adapter.requestAdapterInfo ? await adapter.requestAdapterInfo() : {});
    // Browsers usually expose only vendor + architecture (e.g. "nvidia" + "lovelace");
    // device/description stay empty unless developer flags are on.
    return {
      supported: true,
      vendor: info.vendor || '',
      architecture: info.architecture || '',
      device: info.device || '',
      description: info.description || ''
    };
  } catch {
    return { supported: false };
  }
}

export function cleanRendererName(raw = '') {
  return String(raw)
    .replace(/,\s*or similar\s*$/i, '') // Firefox privacy-rounded names
    .replace(/^ANGLE\s*\(/i, '')
    .replace(/\)$/g, '')
    .replace(/,\s*(D3D9|D3D11|D3D12)\s*$/i, '')
    .replace(/,\s*Unspecified Version\s*$/i, '')
    .replace(/Direct3D(9Ex|11|12)?\s+vs_\d+_\d+\s+ps_\d+_\d+/gi, '')
    .replace(/\(0x[0-9a-f]{4,8}\)/gi, '') // PCI device id
    .replace(/ANGLE\s+Metal\s+Renderer:\s*/gi, '')
    .replace(/\/PCIe\/SSE2/gi, '')
    .replace(/OpenGL\s+Engine/gi, '')
    .replace(/^\s*(NVIDIA|AMD|ATI Technologies Inc\.|Intel Inc\.|Intel|Apple)\s*,\s*/i, '')
    .replace(/\s+,/g, ',')
    .replace(/\s+/g, ' ')
    .replace(/[\s,]+$/g, '')
    .trim();
}

// When WebGPU only reveals vendor + architecture, pick the most common card of that
// generation as a close guess. Hybrid laptops are the main case, so laptop models are used.
const WEBGPU_FAMILY_GUESS = {
  nvidia: {
    blackwell: 'rtx-5060-laptop',
    lovelace: 'rtx-4060-laptop',
    ampere: 'rtx-3060-laptop',
    turing: 'gtx-1660-mobile',
    pascal: 'gtx-1060'
  },
  amd: {
    'rdna-4': 'rx-9060',
    'rdna-3': 'rx-7600s',
    'rdna-2': 'rx-6600m',
    'rdna-1': 'rx-5700'
  }
};

function gpuFromWebgpu(webgpu = {}, webglGpu) {
  const name = [webgpu.description, webgpu.device].filter(Boolean).join(' ');
  if (name) {
    const exact = matchGpuFromString(cleanRendererName(name));
    if (exact && exact.vendor !== 'Generic' && exact.id !== 'intel-uhd') return { gpu: exact, guess: false };
  }
  const vendor = String(webgpu.vendor || '').toLowerCase();
  const arch = String(webgpu.architecture || '').toLowerCase();
  // An AMD WebGPU adapter may be the same Radeon iGPU WebGL already sees, so only
  // trust it as a second card when WebGL reports a different vendor.
  if (vendor === 'amd' && webglGpu?.vendor === 'AMD') return null;
  const id = WEBGPU_FAMILY_GUESS[vendor]?.[arch];
  if (id) return { gpu: GPUS.find((g) => g.id === id), guess: true };
  if (vendor === 'nvidia') return { gpu: GPUS.find((g) => g.id === 'generic-dedicated'), guess: true };
  return null;
}

// Pure decision logic (unit-tested in scripts/regression.cjs).
export function resolveGpu({ webglRenderer = '', webgpu = {}, os = 'windows', cores = 0 } = {}) {
  const masked = /,\s*or similar\s*$/i.test(webglRenderer);
  const cleanedWebgl = cleanRendererName(webglRenderer);
  const webglGpu = matchGpuFromString(cleanedWebgl || webglRenderer);
  const fromWebgpu = gpuFromWebgpu(webgpu, webglGpu);

  let gpu = webglGpu;
  let approx = masked;
  let rawRenderer = cleanedWebgl || 'WebGL Generic';
  const webglIsIntegrated = webglGpu.unified && webglGpu.vendor !== 'Apple';

  if (
    fromWebgpu &&
    (webglIsIntegrated || masked) &&
    !fromWebgpu.gpu.unified &&
    fromWebgpu.gpu.tier > webglGpu.tier
  ) {
    gpu = fromWebgpu.gpu;
    approx = approx || fromWebgpu.guess;
    const webgpuLabel = [webgpu.vendor, webgpu.architecture, webgpu.device, webgpu.description].filter(Boolean).join(' ');
    rawRenderer = `${cleanedWebgl || 'WebGL'} + WebGPU: ${webgpuLabel}`;
  }

  const possibleHybridGpu = Boolean(
    !approx && (os === 'windows' || os === 'linux') && gpu.unified && gpu.vendor !== 'Apple' && cores >= 12
  );

  return { gpu, rawRenderer, approx, possibleHybridGpu };
}

export function runQuickCpuMicroBench(durationMs = 80) {
  const start = performance.now();
  let acc = 0;
  let ops = 0;
  while (performance.now() - start < durationMs) {
    for (let i = 1; i <= 4000; i++) {
      acc += Math.sqrt(i) * Math.sin(i * 0.001) + Math.cos(i * 0.002);
    }
    ops += 4000;
  }
  const elapsed = Math.max(1, performance.now() - start);
  return { opsPerMs: Math.round(ops / elapsed), checksum: Math.round(acc) };
}

export function mapCpuId(cores, opsPerMs, os = 'windows') {
  if (os === 'macos_arm') {
    if (cores >= 12) return 'cpu-12c';
    if (cores >= 8) return 'cpu-8c';
    if (cores >= 6) return 'cpu-6c';
    return 'cpu-4c';
  }
  if (cores >= 24 || (cores >= 20 && opsPerMs > 1800)) return 'cpu-12c';
  if (cores >= 16) return 'cpu-8c';
  if (cores >= 10) return 'cpu-6c';
  if (cores >= 6) return 'cpu-4c';
  return 'cpu-2c';
}

export async function detectHardware() {
  const webgl = getWebGLInfo();
  const webgpu = await getWebGPUInfo();

  let os = detectOs();
  if (os === 'macos_arm' && /Intel/i.test(webgl.renderer || webgpu.vendor || '')) {
    os = 'macos_intel';
  }

  const cores = navigator.hardwareConcurrency || 4;
  const resolved = resolveGpu({ webglRenderer: webgl.renderer, webgpu, os, cores });
  const gpu = resolved.gpu;
  const rawRenderer = resolved.rawRenderer;
  const micro = runQuickCpuMicroBench(60);
  const cpuId = mapCpuId(cores, micro.opsPerMs, os);

  const browserDeviceMemory = navigator.deviceMemory || null;
  const ramInfo = inferRamFromGpu(browserDeviceMemory, gpu, cores);

  // Unified memory Macs report unified pool; adjust default VRAM proportionally
  let vramGb = gpu.vram;
  if (gpu.unified && gpu.vendor === 'Apple') {
    vramGb = Math.max(4, Math.round(ramInfo.ramGb * 0.65));
  }

  const possibleHybridGpu = resolved.possibleHybridGpu;

  return {
    os,
    cpuId,
    cores,
    gpuId: gpu.id,
    vramGb,
    ramGb: ramInfo.ramGb,
    ramInferred: ramInfo.inferred,
    browserDeviceMemory,
    possibleHybridGpu,
    gpuApprox: resolved.approx,
    diskId: gpu.tier >= 5 || os === 'macos_arm' ? 'nvme' : 'sata',
    ideId: ramInfo.ramGb >= 16 ? 'rider' : 'vscode',
    rawRenderer,
    webgl2: webgl.webgl2,
    webgpu: webgpu.supported,
    maxTextureSize: webgl.maxTextureSize,
    microOpsPerMs: micro.opsPerMs
  };
}

export async function runStressBenchmark(onProgress) {
  const report = {
    gpuFps: 0,
    cpuScore: 0,
    suggestedGpuTierBoost: 0,
    suggestedCpuTierBoost: 0
  };

  // Phase 1: 1.5s WebGL2 fragment shader stress
  onProgress?.('gpu', 15);
  await new Promise((r) => setTimeout(r, 30));

  try {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 480;
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (gl) {
      const vsSrc = `attribute vec2 p; void main(){ gl_Position = vec4(p,0.0,1.0); }`;
      const fsSrc = `
        precision mediump float;
        uniform float u_t;
        void main(){
          vec2 uv = gl_FragCoord.xy / vec2(720.0, 480.0);
          float v = 0.0;
          for(int i = 0; i < 24; i++){
            float fi = float(i);
            v += sin(uv.x * 12.0 + u_t + fi) * cos(uv.y * 12.0 - u_t * 0.7 + fi);
          }
          gl_FragColor = vec4(0.5 + 0.5 * sin(v), 0.5 + 0.5 * cos(v), 0.7, 1.0);
        }`;
      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram();
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      const uT = gl.getUniformLocation(prog, 'u_t');

      let frames = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 1200) {
        gl.uniform1f(uT, frames * 0.05);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        gl.finish();
        frames++;
        if (frames % 20 === 0) {
          onProgress?.('gpu', Math.min(50, 15 + Math.round(((performance.now() - t0) / 1200) * 35)));
          await new Promise((r) => setTimeout(r, 0));
        }
      }
      const elapsedSec = Math.max(0.1, (performance.now() - t0) / 1000);
      report.gpuFps = Math.round(frames / elapsedSec);
    }
  } catch {
    report.gpuFps = 60;
  }

  // Phase 2: 1.5s C#-style AST & Matrix CPU stress
  onProgress?.('cpu', 60);
  const cpuStart = performance.now();
  let iterations = 0;
  let sink = 0;
  while (performance.now() - cpuStart < 1200) {
    for (let i = 0; i < 20000; i++) {
      const a = (i * 1.6180339) % 97;
      sink += Math.sqrt(a * a + 13.37) * Math.tanh(a * 0.05);
    }
    iterations++;
    if (iterations % 10 === 0) {
      onProgress?.('cpu', Math.min(98, 60 + Math.round(((performance.now() - cpuStart) / 1200) * 38)));
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  const cpuElapsed = Math.max(0.1, (performance.now() - cpuStart) / 1000);
  report.cpuScore = Math.round((iterations * 20) / cpuElapsed) + (sink > 0 ? 0 : 0);

  if (report.gpuFps >= 180) report.suggestedGpuTierBoost = 1;
  if (report.cpuScore >= 2200) report.suggestedCpuTierBoost = 1;

  onProgress?.('done', 100);
  return report;
}

export function getCpuMeta(cpuId) {
  return CPUS.find((c) => c.id === cpuId) || CPUS[1];
}
