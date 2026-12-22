export const TRANSLATIONS = {
  en: {
    langName: 'English',
    metaTitle: 'Unity 6 System Requirements: Can Your PC Run It? (Free Test)',
    metaDesc: 'Test if your PC can run Unity 6 (2D, 3D URP, HDRP, VR) in 3 seconds. Instant browser GPU/RAM/CPU check with a 0-100 score & bottleneck finder — free.',
    metaKeywords: 'can i run unity, unity 6 system requirements, unity pc checker, unity urp hdrp hardware, unity vr requirements, unity sentis gpu, local llm unity rider, figarist, sivochka',
    navWorkflows: 'Workflows',
    navMatrix: 'Matrix',
    navUpgrades: 'Upgrades',
    navDoctor: 'Doctor',
    navGuide: 'Guide & FAQ',
    navHub: 'sivochka.com',
    skipToMain: 'Skip to main content',
    ariaNav: 'Section navigation',
    ariaLangMenu: 'Select language',
    ariaTheme: 'Toggle color theme',
    titleTheme: 'Toggle Dark / Light',
    ariaTelemetry: 'Unity Telemetry Summary',
    ariaGrade: 'Grade',
    ariaPins: 'Reference Rig Comparison Pins',
    ariaFindings: 'Key Hardware Findings',
    ariaControls: 'Hardware Specification Controls',
    localPill: '100% LOCAL',
    heroKicker: 'UNITY DEV TO UNITY DEV · 100% IN-BROWSER',
    heroTitle: 'Unity 6 System Requirements: Can Your PC Run It?',
    heroLead: 'Check in seconds what kind of Unity games your PC can build: 2D, 3D, VR, or an offline AI coding helper. No install.',
    factWebgl: 'WebGL2 & WebGPU',
    factUnity: 'Unity 6 & 2022 LTS',
    factAi: 'Sentis & Local LLM',
    factZero: 'Private · In-Browser',
    btnDetect: 'Re-Detect My PC',
    btnBench: '3s GPU/CPU Stress Test',
    benchRunning: 'Running Stress Test...',
    benchResult: 'Test complete: Graphics {fps} FPS · CPU {cpu} pts',
    presetsLabel: 'Quick Reference Rigs:',
    presetSchool: 'School Laptop',
    presetSchoolMeta: '8 GB · Intel UHD · SATA',
    presetMac: 'MacBook Air M2',
    presetMacMeta: '8 GB Unified · Metal',
    presetIndie: 'Indie Dev PC',
    presetIndieMeta: '16 GB · RTX 3060 12G',
    presetPro: 'Pro 3D PC',
    presetProMeta: '32 GB · RTX 4070 Super',
    specOs: 'Operating System',
    specCpu: 'CPU / Threads',
    specGpu: 'GPU (Graphics)',
    specVram: 'VRAM (GB)',
    specRam: 'System RAM',
    specDisk: 'Storage Drive',
    specIde: 'Code Editor (IDE)',
    snapRamLabel: 'Quick RAM:',
    snapVramLabel: 'Quick VRAM:',
    ramCapNote: 'Browser privacy caps deviceMemory at 8 GB. Inferred {ram} GB from your GPU — adjust if needed:',
    hybridGpuNote: 'Laptop hybrid graphics detected: browser is running on integrated GPU. If you have a discrete NVIDIA/AMD GPU (e.g. RTX 3060 Laptop), select it in GPU above. Or set your browser to “High performance” in Windows Settings → Display → Graphics and reload the page.',
    hybridGpuBtn: 'Select Discrete GPU',
    gpuApproxNote: 'Your browser does not show the exact graphics card model, so we picked {gpu} as a close guess. Choose your exact card in the GPU list above.',
    detectedRaw: 'Detected GPU:',
    scoreTitle: 'Unity Readiness Score',
    verdictLabel: 'Dev-to-Dev Verdict',
    bestPickLabel: 'Best Match for Your PC',
    bestMatchTag: 'BEST MATCH',
    ramBarTitle: 'System RAM (Unity + Code Editor)',
    vramBarTitle: 'Graphics Memory (Scene / Lighting / AI)',
    ramUsedLabel: 'OS {os}G + Unity {unity}G + IDE {ide}G',
    ramFreeLabel: '{free} GB free headroom',
    vramUsedLabel: 'Unity Editor ~2.5 GB',
    vramFreeLabel: '{free} GB free for textures & AI',
    btnCopyLink: 'Copy PC Link',
    btnCopyReport: 'Copy Hardware Report',
    copiedToast: 'Copied to clipboard!',
    workflowsTitle: 'Best Choice by Unity Workflow',
    workflowsSub: 'Evaluated for Scene View FPS, C# script recompile speed, and real RAM/VRAM headroom.',
    matrixTitle: 'Browse All Unity Versions, Game Scales & AI',
    matrixSub: 'Filter 35+ real-world Unity 6 / LTS targets, game-scale benchmarks, mobile/XR builds, and local LLMs.',
    tabAll: 'All',
    tabGames: 'Game Scale',
    tabVersions: 'Unity Versions',
    tabPipelines: 'Render & Lightmap',
    tabPackages: 'Packages & XR',
    tabAi: 'AI & Local LLM',
    tabTools: 'IDEs & Tools',
    searchPlaceholder: 'Search Unity 6, HDRP, Sentis, Qwen, Rider...',
    filterAllStatus: 'All Statuses',
    statusCanRun: 'Runs Great',
    statusSlow: 'Runs (Moderate)',
    statusTight: 'Tight / Caveats',
    statusCannot: 'Not Recommended',
    colTarget: 'Unity Target / Workload',
    colGrade: 'Grade',
    colStatus: 'Status',
    colPerf: 'Est. Scene / Compile',
    colNotes: 'Bottlenecks & Notes',
    upgradesTitle: 'What If I Upgrade?',
    upgradesSub: 'Simulated score boost and newly unlocked Unity capabilities.',
    upgradeFromTo: '{from} → {to} (Grade {grade})',
    upgradeDeltaFmt: '+{delta} pts',
    upgradeMacNote: 'Apple Silicon RAM/GPU are unified and cannot be upgraded later — choose 16–24+ GB Unified Memory when buying a Mac.',
    upgradeLaptopGpuNote: 'Laptop GPUs cannot be upgraded separately — focus on upgrading RAM (16–32 GB) and NVMe SSD if your laptop has free slots.',
    tierShortFmt: 'Tier {n}/10',
    tierOnlyFmt: 'Tier {n}',
    mobileOsLabel: 'Mobile OS',
    doctorTitle: 'Unity Doctor: Speed Up This PC',
    doctorSub: 'Actionable Editor settings tailored to your current hardware bottlenecks.',
    seoKicker: 'ENGINEERING GUIDE & SYSTEM REQUIREMENTS',
    seoTitle: 'How Unity 6, Render Pipelines, Storage & Local AI Scale on Real Hardware',
    seoLead: 'Can I Run Unity? combines WebGL2/WebGPU probing with practical thresholds observed across Unity 6 (6000.x), 2022.3 LTS, PC/iOS/Android & WebGL builds, OpenXR headsets, and local ONNX/LLM inference.',
    seoCards: [
      {
        title: '1. Built-in vs URP vs HDRP',
        body: 'Built-in and URP 2D run smoothly even on Intel UHD or Apple M1/M2 with 8 GB RAM. URP 3D with Shader Graph & Volumetric Fog targets 4–6 GB VRAM, while HDRP 17.x + Hardware Raytracing requires 8–12+ GB VRAM and 32 GB system RAM.'
      },
      {
        title: '2. Why RAM, IDE & NVMe SSD Matter',
        body: 'In Unity, compile speed depends heavily on NVMe random I/O for Library/Bee and Assembly Definitions. Keeping Rider (3.6 GB) or Visual Studio (2.8 GB) open alongside Editor easily saturates 8 GB laptops—switching to VS Code saves ~2 GB.'
      },
      {
        title: '3. Sentis, ML-Agents & Local LLMs',
        body: 'Running Unity Sentis (ONNX) in-game or Qwen-Coder 7B–14B locally via Ollama while Unity is open shares your VRAM pool. Reserve ~2.5 GB VRAM for Unity URP viewport before estimating remaining model headroom.'
      }
    ],
    seoTableTitle: 'Reference Hardware Matrix by Unity Workload',
    seoTableCols: ['Workload', 'CPU & Storage', 'RAM & IDE', 'GPU / VRAM Target'],
    seoTableRows: [
      ['2D / Mobile / WebGL', '4+ Threads · SATA/NVMe SSD', '8–16 GB · VS Code', '2 GB VRAM / iGPU / M1+'],
      ['3D Indie (Unity 6 URP)', '6+ Cores (12T) · NVMe SSD', '16 GB · VS2022 / Rider', '6–8 GB (RTX 3060 / RX 6600)'],
      ['VR / XR (Quest & PICO)', '8 Cores · NVMe SSD', '16–32 GB · Rider', '8–12 GB (RTX 3070 / 4070)'],
      ['HDRP + Local Qwen-Coder 14B', '8–12+ Cores · PCIe 4.0 NVMe', '32–64 GB · Rider', '12–24 GB (RTX 4070S / 4090)']
    ],
    seoEcoTitle: 'Built by a Unity Developer',
    seoEcoLead: 'Made by Ihor Sivochka (Figarist) as part of an open toolkit for Unity developers, game jammers, and students:',
    faqTitle: 'Frequently Asked Questions (FAQ)',
    footerMade: 'Made by Ihor Sivochka (Figarist) — Unity dev to Unity dev.',
    footerPrivacy: 'Privacy policy',
    footerPrivacyUrl: 'https://sivochka.com/privacy/',
    verdicts: {
      S: { title: 'Can build GTA 6-scale worlds', sub: 'Top-tier PC: realistic 3D, VR, multiplayer testing, and an offline AI helper with zero lag.' },
      A: { title: 'Ready for Subnautica / Rust / PCVR', sub: 'Handles heavy 3D, realistic lighting, fast light baking, and smooth 90 Hz VR.' },
      B: { title: 'Sweet spot for Lethal Company / Valheim', sub: 'Great 3D indie dev machine: Unity 6, modern effects, and Steam or mobile builds.' },
      C: { title: 'Built for Hollow Knight / Vampire Survivors', sub: 'Smooth 2D, pixel art, WebGL, and mobile games. Great for getting started.' },
      D: { title: 'Game Jams & 2D Prototypes Only', sub: 'Keep it light: 2D projects, VS Code, and close extra browser tabs.' },
      F: { title: 'Editor won’t fly here (Docs only)', sub: 'Unity Editor needs a desktop OS with more RAM and graphics memory.' }
    },
    wfNames: {
      'wf-2d-mobile': '2D, Mobile & WebGL',
      'wf-3d-indie': '3D Indie & Stylized',
      'wf-multiplayer': '3D Multiplayer & FPS',
      'wf-hdrp': 'AAA Photorealistic (HDRP)',
      'wf-xr': 'VR / XR (Quest & PICO)',
      'wf-ai': 'AI: Sentis, ML-Agents & Local LLM',
      'wf-edu': 'School Laptop & Game Jams'
    },
    bottlenecks: {
      os_not_desktop: 'Unity Editor requires Windows, macOS, or Linux desktop.',
      ram_low: 'RAM {actual} GB < {req} GB minimum (risk of OOM crashes).',
      ram_tight: 'RAM {actual} GB < {req} GB recommended (close browser tabs).',
      vram_low: 'VRAM {actual} GB < {req} GB minimum.',
      vram_tight: 'VRAM {actual} GB < {req} GB recommended (lower texture mipmaps).',
      cpu_low: 'CPU threads below tier {req} (slower C# & IL2CPP builds).',
      gpu_low: 'GPU tier below {req} for smooth Scene View.',
      hdd_slow: 'HDD slows Library import & Domain Reload by 2–4×.',
      no_rt: 'GPU lacks hardware Raytracing cores.',
      no_dx12: 'DX12 hardware Raytracing requires Windows.',
      no_fp16: 'GPU lacks fast FP16 compute for neural inference.',
      rider_8gb: 'JetBrains Rider uses ~3.6 GB RAM; VS Code is safer on 8 GB.'
    },
    doctorTipsMap: {
      doc_low_ram_ide: 'Switch from Rider/Visual Studio to VS Code / Antigravity to save ~2 GB RAM alongside Unity.',
      doc_enter_play_mode: 'Enable "Enter Play Mode Options" (Project Settings → Editor) to skip Domain Reload and test 5× faster.',
      doc_hdd_ssd: 'Move your Unity project and Library/ folder to an SSD/NVMe — HDD bottlenecks asset imports.',
      doc_urp_low_vram: 'Use URP instead of HDRP and set Quality → Texture Mipmap Limit to Half Res for smooth viewport FPS.',
      doc_asmdef: 'Split C# scripts into Assembly Definitions (.asmdef) so Unity recompiles only changed modules.',
      doc_gpu_lightmapper: 'Switch Lighting → Lightmapper to "Progressive GPU" to bake scenes 4–8× faster on your GPU.',
      doc_pro_optimal: 'Your rig is optimal! You can enable Progressive GPU Lightmapper, Multiplayer Play Mode, and local Qwen-Coder 7B+ alongside Unity.'
    },
    faqItems: [
      {
        q: 'Does Can I Run Unity? upload my hardware specs to any external server?',
        a: 'No. WebGL2/WebGPU probing, the 60ms/3s CPU & shader benchmarks, and the compatibility scoring run 100% locally in your browser memory.'
      },
      {
        q: 'Why does auto-detect sometimes show 8 GB RAM on a 16 GB or 32 GB PC?',
        a: 'To prevent fingerprinting, Chrome, Edge, and Brave cap navigator.deviceMemory at 8 GB. When 8 GB is reported alongside a mid/high-tier GPU (e.g., RTX 3060 or RTX 4070 Super), the tool infers realistic RAM and gives you 1-click RAM pills to override.'
      },
      {
        q: 'What is the difference in hardware requirements between Unity 6 and Unity 2022.3 LTS?',
        a: 'Unity 6 (6000.x) introduces Render Graph in URP/HDRP, GPU Resident Drawer, and updated shader compilers that benefit noticeably from an NVMe SSD and 16+ GB RAM. On 8 GB laptops with integrated graphics, Unity 2022.3 LTS with Built-in or URP 2D remains slightly lighter.'
      },
      {
        q: 'Can I use HDRP on an integrated GPU or an 8 GB laptop?',
        a: 'Not recommended. HDRP requires Shader Model 5.0+, high VRAM bandwidth (8+ GB dedicated VRAM recommended), and 16–32 GB RAM. For laptops and indie 3D games, URP delivers great visuals at 2–3× higher Scene View FPS.'
      },
      {
        q: 'How much RAM do I really need for Unity + JetBrains Rider or Visual Studio?',
        a: 'Windows/macOS takes ~3.5 GB, Unity Editor takes 2.5–4.5 GB, Rider takes ~3.6 GB, and Visual Studio takes ~2.8 GB. On an 8 GB machine, VS Code (~1 GB) leaves crucial headroom; 16 GB is comfortable for URP, and 32 GB is ideal for HDRP, Multiplayer Play Mode, or Blender + Unity.'
      },
      {
        q: 'Why does SSD vs HDD affect Unity Editor speed so much?',
        a: 'Unity projects contain thousands of small files in Assets/ and Library/Bee/. An HDD causes 2–4× slower project opening, package resolution, and C# Domain Reloads compared to an NVMe M.2 SSD.'
      },
      {
        q: 'Can I run a local AI coding model (Ollama / Qwen-Coder) alongside Unity Editor?',
        a: 'Yes! Reserve ~2.5 GB VRAM for Unity URP viewport. A 3B Q4_K_M model (~2.5 GB VRAM) fits on 6–8 GB GPUs, 7B–8B (~5.5 GB VRAM) fits comfortably on 8–12 GB GPUs, and 14B (~9.5 GB VRAM) shines on 12–16+ GB GPUs like RTX 3060 12GB / RTX 4070 Super or 24–32 GB Apple Silicon.'
      },
      {
        q: 'How well does Apple Silicon (M1, M2, M3, M4) run Unity?',
        a: 'Very well for 2D, iOS/Android builds, and URP 3D thanks to fast single-core CPU and unified Metal memory. However, 8 GB MacBooks still tighten up during IL2CPP builds or Rider usage (16–24+ GB Unified Memory is strongly recommended), and Windows-only DX12 raytracing is unavailable.'
      },
      {
        q: 'What specs are required for VR / XR development (Meta Quest Link & PICO SDK)?',
        a: 'You can build Android APKs for standalone Quest/PICO on a mid-range laptop, but testing live inside Unity Editor over Quest Link / PCVR requires high stereo framerate (72–90 Hz), 16+ GB RAM, and at least an RTX 3060 / 4060 class GPU with 6–8+ GB VRAM.'
      },
      {
        q: 'How can I use the Mentor Report if I want to start learning Unity & C#?',
        a: 'Click "Copy Hardware Report" in the telemetry card to copy a clean summary of your OS, CPU, GPU, RAM, score, and ideal starter Unity version.'
      },
      {
        q: 'What are the minimum system requirements for Unity 6?',
        a: 'Unity publishes its own official requirements, so check the Unity documentation for those. This checker uses its own thresholds: for Unity 6.7 LTS it expects at least 8 GB RAM, 2 GB VRAM and GPU tier 3 of 10, and recommends 16 GB RAM, 6 GB VRAM and GPU tier 6 for a smooth Scene View.'
      },
      {
        q: 'Do I need a gaming PC to learn Unity?',
        a: 'Not for 2D projects. In this checker the 2D and School / Starter workflows ask for only 8 GB RAM, 1 GB VRAM and an entry-level GPU, so an ordinary school laptop is a fine start. Stronger hardware matters for heavy 3D, HDRP, VR and local AI.'
      }
    ],
    reqSummary: {
      title: 'Unity 6 system requirements in short',
      official: 'Official minimum for Unity 6.7 LTS: Windows 10 21H1+ (x64) or Windows 11 on Arm, macOS Ventura 13+, Ubuntu 24.04 or 26.04; a GPU with DirectX 10+, Metal or Vulkan.',
      twoD: '2D and mobile: {minRam} GB RAM ({recRam} GB recommended), {minVram}-{recVram} GB VRAM.',
      urp: '3D with URP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM, an SSD.',
      hdrp: 'HDRP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM.',
      diskLabel: 'Disk space',
      disk: ' on Windows: about {editorRound} GB for the editor, about {mobileWebRound} GB with Android and WebGL.',
      docsBefore: 'The full official list is in the ',
      docsLabel: 'Unity 6 documentation',
      docsAfter: '. The check below compares your PC with these numbers.',
      docsUrl: 'https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements'
    },
    // Static, crawlable requirements section. Table numbers come from src/data/unity-targets.js (see src/content/static-requirements.js).
    sizeSection: {
      title: 'How big is Unity 6?',
      lead: 'On Windows, Unity 6 takes about {editorRound} GB on disk for the editor alone and about {mobileWebRound} GB with the Android and WebGL modules. The editor download is {editorDl} GB.',
      caption: 'Unity {version} (6.7 LTS) for Windows x64. 1 GB = 1 billion bytes. Source: Unity release data, checked on {date}',
      cols: ['Component', 'Download', 'On disk'],
      unit: 'GB',
      rows: {
        editor: 'Unity Editor',
        android: 'Android (SDK, NDK, JDK included)',
        webgl: 'WebGL',
        ios: 'iOS',
        il2cpp: 'Windows IL2CPP'
      },
      total: 'Everything above',
      notes: [
        'macOS on Apple silicon: the editor is a {macDl} GB download and takes {macDisk} GB on disk.',
        'Editor alone on Windows, other versions. 6.6: {v66} GB; 6.3 LTS: {v63} GB; 6.0: {v60} GB.',
        'Our own measurement: Unity 6.6 with Android and WebGL took {measured} GB on a Mac; Unity\'s data says {listed} GB.',
        'Projects need extra space. In six real Unity 6 projects we measured, the Library folder alone took {libMin} to {libMax} GB.'
      ]
    },
    reqSection: {
      title: 'Unity system requirements',
      intro: 'Can your PC run Unity? The checker scores your hardware against seven Unity workflows, from 2D and school projects to HDRP, VR and local AI. This table is generated from the same data the tool uses.',
      caption: 'Minimum / recommended per workflow. CPU and GPU are tool tiers from 1 to 10.',
      cols: [
        'Workflow',
        'RAM (min / rec)',
        'VRAM (min / rec)',
        'CPU tier',
        'GPU tier',
        'Fast SSD'
      ],
      ssdYes: 'NVMe preferred',
      ssdNo: 'Not required',
      notes: [
        'Graphics API and GPU: the checker reads your graphics card through WebGL2 and, where supported, WebGPU. Some targets add hard conditions: hardware ray tracing needs an RT-capable GPU and DirectX 12 (Windows only), and Sentis flags GPUs without FP16 support.',
        'CPU: shown as a tier from 1 to 10 (tier: cores, {cpuTiers}).',
        'GPU: tier 1 is a software renderer and tier 10 is a flagship RTX card. VRAM is scored separately from the GPU tier.',
        'RAM and disk: the RAM budget includes the OS and your code editor, so Rider needs more headroom than VS Code. A hard drive (HDD) lowers the score for targets that prefer NVMe.',
        'Phones, tablets and ChromeOS cannot run the Unity Editor, and the checker reports that as "cannot run".'
      ],
      howTitle: 'How the check works',
      howBody: [
        'The check runs locally in your browser. On load it reads your graphics card name from WebGL2 (and WebGPU where available), your CPU thread count and the memory your browser reports, then matches them against a built-in hardware table and scores each Unity workflow on the spot.',
        'Your hardware details are not uploaded. Browsers cap reported memory at 8 GB, so the tool infers RAM from your GPU and lets you correct RAM, VRAM, storage and editor by hand. The optional 3-second stress test also runs entirely on your device.',
        'The page uses GoatCounter for anonymous visit and click statistics; your detected hardware is not part of them.'
      ],
      learnTitle: 'Learning Unity: do you need a gaming PC?',
      learnBody: [
        'For 2D projects, usually not. In this checker the 2D and School / Starter workflows have the lowest bar: from {ram} GB RAM, {vram} GB VRAM and GPU tier {gpu}, with no NVMe drive required. A child learning Unity and C# can start on an ordinary school laptop or an older PC.',
        'Heavy 3D, HDRP, VR and local AI are where stronger hardware starts to matter. Run the check first, then choose a project that fits the result.',
        'Parents and learners can get help choosing a Unity version and a first project in 1-on-1 Unity lessons.'
      ],
    },
    overallKicker: 'YOUR PC READINESS FOR UNITY',
    kpiMilestone: 'Max level',
    kpiTargets: 'Scenarios ready',
    kpiTargetsFmt: '{ok} of {total}',
    kpiBottleneck: 'Weak spot',
    kpiAiCeiling: 'Offline AI helper',
    kpiNone: 'None',
    pinYou: 'YOU',
    waveTitle: 'Component Balance',
    findingsLabel: 'KEY FINDINGS',
    whatWorks: 'WHAT WORKS',
    whatsBlocking: "WHAT'S BLOCKING",
    showDetails: 'Show details',
    hideDetails: 'Hide details',
    noBlockers: 'No hardware limits for this workflow.',
    noStrengths: 'Desktop Unity Editor is not supported on this OS.',
    pillarCpu: 'CPU',
    pillarGpu: 'GPU',
    pillarVram: 'VRAM',
    pillarRam: 'RAM',
    pillarDisk: 'SSD',
    metricScene: 'Scene',
    metricReload: 'Code reload',
    metricGrade: 'Grade',
    findingWebgpuOk: 'Modern browser graphics active',
    findingWebgpuNo: 'Basic browser graphics active',
    findingRamCap: 'Browser hides exact RAM · ~{ram} GB estimated',
    findingRamOk: '{ram} GB RAM · {free} GB free headroom',
    findingRamLow: '{ram} GB RAM · tight headroom for Unity + Editor',
    findingGpuRt: '{gpu} · ready for heavy 3D, ray tracing & AI',
    findingGpuNoRt: '{gpu} ({vram} GB) · good for 2D & standard 3D',
    findingGpuIgpu: '{gpu} ({vram} GB) · suited for 2D & light projects only',
    findingDiskHdd: 'HDD drive slows down project loading & play mode',
    heroVerdicts: {
      S: 'Effortlessly.',
      A: 'Smoothly.',
      B: 'Mostly.',
      C: '2D & Light 3D.',
      D: '2D Only.',
      F: 'Not yet.'
    },
    milestoneLabels: {
      '2d': '2D Games',
      mobile: '2D & Mobile',
      urp: 'Light 3D',
      urp_pro: 'Indie 3D',
      hdrp_vr: 'Heavy 3D & VR',
      rt_ai: 'Max: 3D, VR, AI'
    },
    milestoneTicks: ['2D Start', 'Mobile & Web', 'Light 3D', 'Indie 3D', 'Heavy 3D & VR', 'Max + AI'],
    aiCeilings: {
      'llm-32b': 'Max (Offline)',
      'llm-14b': 'Strong (Offline)',
      'llm-7b': 'Medium (Offline)',
      'llm-3b': 'Light (Offline)',
      'ai-sentis': 'In-Game AI',
      cloud: 'Cloud Only'
    },
    strengths: {
      ram_ok: 'System RAM ({actual} GB) meets or exceeds {req} GB recommended.',
      ram_min_ok: 'System RAM ({actual} GB) clears minimum requirement.',
      vram_ok: 'Graphics memory ({actual} GB) covers {req} GB for smooth scene preview.',
      gpu_ok: '{actual} clears recommended graphics tier.',
      cpu_ok: '{actual}-core CPU class compiles C# code quickly before Play.',
      nvme_ok: 'NVMe SSD keeps project loading and builds snappy.',
      rt_ok: 'Hardware Raytracing + DirectX 12 supported.',
      fp16_ok: 'Graphics card accelerates AI features.',
      os_desktop: 'Desktop OS supports full Unity Editor & native builds.'
    },
    reportTemplate: 'Can I Run Unity? Hardware Report\nScore: {score}/100 (Grade {grade}) — {verdict}\nOS: {os} | CPU: {cpu} | GPU: {gpu} ({vram} GB VRAM)\nRAM: {ram} GB | Storage: {disk} | IDE: {ide}\nBest Match: {bestWf} ({bestVer})'
  },

  uk: {
    langName: 'Українська',
    metaTitle: 'Системні вимоги Unity 6: чи потягне твій ПК? (Тест за 3с)',
    metaDesc: 'Перевір за 3 секунди, чи потягне твій ПК Unity 6 (2D, 3D URP, HDRP, VR). Автовизначення GPU/RAM/CPU в браузері, оцінка 0-100 та пошук слабкого місця.',
    metaKeywords: 'чи потягне пк unity, системні вимоги unity 6, перевірка пк для юніті, unity urp hdrp вимоги, unity vr вимоги, unity sentis локальний ai, sivochka, figarist',
    navWorkflows: 'Сценарії',
    navMatrix: 'Матриця',
    navUpgrades: 'Апгрейд',
    navDoctor: 'Оптимізація',
    navGuide: 'Гід та FAQ',
    navHub: 'sivochka.com',
    skipToMain: 'Перейти до основного вмісту',
    ariaNav: 'Навігація по розділах',
    ariaLangMenu: 'Вибрати мову',
    ariaTheme: 'Змінити тему',
    titleTheme: 'Темна / світла тема',
    ariaTelemetry: 'Зведення телеметрії Unity',
    ariaGrade: 'Оцінка',
    ariaPins: 'Порівняння з еталонними ПК',
    ariaFindings: 'Ключові висновки про залізо',
    ariaControls: 'Налаштування характеристик ПК',
    localPill: '100% ЛОКАЛЬНО',
    heroKicker: 'ВІД UNITY-ДЕВА ДЛЯ UNITY-ДЕВІВ · 100% У БРАУЗЕРІ',
    heroTitle: 'Системні вимоги Unity 6: чи потягне твій ПК?',
    heroLead: 'Перевір за секунду, які ігри в Unity потягне твій ПК: 2D, 3D, VR чи AI-помічник прямо на комп’ютері. Без встановлення.',
    factWebgl: 'WebGL2 та WebGPU',
    factUnity: 'Unity 6 і 2022 LTS',
    factAi: 'Sentis і Local LLM',
    factZero: 'Приватно · Без серверів',
    btnDetect: 'Перевизначити ПК',
    btnBench: 'Точний GPU/CPU тест (3 сек)',
    benchRunning: 'Виконується тест...',
    benchResult: 'Тест пройдено: графіка {fps} FPS · процесор {cpu} балів',
    presetsLabel: 'Швидкі пресети ПК:',
    presetSchool: 'Шкільний ноутбук',
    presetSchoolMeta: '8 ГБ · Intel UHD · SATA',
    presetMac: 'MacBook Air M2',
    presetMacMeta: '8 ГБ Unified · Metal',
    presetIndie: 'Інді-ПК',
    presetIndieMeta: '16 ГБ · RTX 3060 12G',
    presetPro: 'Потужний 3D ПК',
    presetProMeta: '32 ГБ · RTX 4070 Super',
    specOs: 'Операційна система',
    specCpu: 'Процесор (потоки)',
    specGpu: 'Відеокарта (GPU)',
    specVram: 'Відеопам’ять (VRAM)',
    specRam: 'Оперативна пам’ять (RAM)',
    specDisk: 'Накопичувач',
    specIde: 'Редактор коду (IDE)',
    snapRamLabel: 'Швидко RAM:',
    snapVramLabel: 'Швидко VRAM:',
    ramCapNote: 'Браузер обрізає deviceMemory на 8 ГБ для приватності. Оцінено {ram} ГБ за вашим GPU — змініть за потреби:',
    hybridGpuNote: 'Схоже на ноутбук із гібридною графікою: браузер працює на вбудованому відеоядрі. Якщо у вас є дискретна NVIDIA/AMD (напр. RTX 3060 Laptop), оберіть її в полі GPU вище. Або в Windows: Параметри → Дисплей → Графіка поставте для браузера «Висока продуктивність» і перезавантажте сторінку.',
    hybridGpuBtn: 'Обрати дискретну GPU',
    gpuApproxNote: 'Браузер не показує точну модель відеокарти, тому ми підставили близьку: {gpu}. Оберіть свою точну карту в полі GPU вище.',
    detectedRaw: 'Визначено GPU:',
    scoreTitle: 'Індекс готовності до Unity',
    verdictLabel: 'Вердикт від дева деву',
    bestPickLabel: 'Найкращий вибір для вашого ПК',
    bestMatchTag: 'ТОП ВИБІР',
    ramBarTitle: 'Оперативна пам’ять (Unity + редактор коду)',
    vramBarTitle: 'Пам’ять відеокарти (сцена / світло / AI)',
    ramUsedLabel: 'ОС {os}Г + Unity {unity}Г + IDE {ide}Г',
    ramFreeLabel: '{free} ГБ вільного запасу',
    vramUsedLabel: 'Редактор Unity ~2.5 ГБ',
    vramFreeLabel: '{free} ГБ вільно під текстури й AI',
    btnCopyLink: 'Скопіювати посилання на ПК',
    btnCopyReport: 'Копіювати звіт ПК',
    copiedToast: 'Скопійовано в буфер обміну!',
    workflowsTitle: 'Оптимальний сценарій у Unity',
    workflowsSub: 'Оцінка FPS у Scene View, швидкості перекомпіляції C# та реального запасу RAM/VRAM.',
    matrixTitle: 'Повна матриця: версії Unity, масштаб ігор та AI',
    matrixSub: '35+ реальних сценаріїв: Unity 6 / LTS, ігрові масштаби, мобільні/XR білди та локальні LLM.',
    tabAll: 'Усі',
    tabGames: 'Масштаб ігор',
    tabVersions: 'Версії Unity',
    tabPipelines: 'Рендер і світло',
    tabPackages: 'Пакети та XR',
    tabAi: 'AI та Local LLM',
    tabTools: 'IDE та інструменти',
    searchPlaceholder: 'Пошук Unity 6, HDRP, Sentis, Qwen, Rider...',
    filterAllStatus: 'Усі статуси',
    statusCanRun: 'Йде ідеально',
    statusSlow: 'Йде (помірно)',
    statusTight: 'На межі / нюанси',
    statusCannot: 'Не рекомендовано',
    colTarget: 'Ціль / Пакет Unity',
    colGrade: 'Оцінка',
    colStatus: 'Статус',
    colPerf: 'Очік. FPS / Комп.',
    colNotes: 'Обмеження та поради',
    upgradesTitle: 'Що дасть апгрейд ПК?',
    upgradesSub: 'Симуляція приросту балів та розблокованих можливостей Unity.',
    upgradeFromTo: '{from} → {to} (рівень {grade})',
    upgradeDeltaFmt: '+{delta} балів',
    upgradeMacNote: 'Пам’ять і GPU в Apple Silicon об’єднані й не оновлюються окремо — при купівлі Mac варто обирати 16–24+ ГБ Unified Memory.',
    upgradeLaptopGpuNote: 'Відеокарту в ноутбуці не замінити окремо — для прискорення Unity оновлюйте RAM (16–32 ГБ) та NVMe SSD, якщо є вільні слоти.',
    tierShortFmt: 'Рівень {n}/10',
    tierOnlyFmt: 'Рівень {n}',
    mobileOsLabel: 'Мобільна ОС',
    doctorTitle: 'Unity Doctor: як прискорити на цьому ПК',
    doctorSub: 'Конкретні налаштування Unity Editor під ваші вузькі місця.',
    seoKicker: 'ТЕХНІЧНИЙ ДОВІДНИК І ВИМОГИ',
    seoTitle: 'Як Unity 6, рендер-пайплайни, SSD і локальний AI працюють на реальному залізі',
    seoLead: 'Can I Run Unity? поєднує браузерну діагностику WebGL2/WebGPU з практичними вимогами Unity 6 (6000.x), 2022.3 LTS, PC/iOS/Android та WebGL-білдів, OpenXR-шоломів і локального інференсу ONNX/LLM.',
    seoCards: [
      {
        title: '1. Built-in проти URP та HDRP',
        body: 'Built-in і URP 2D плавно працюють навіть на Intel UHD або Apple M1/M2 з 8 ГБ RAM. URP 3D із Shader Graph потребує 4–6 ГБ VRAM, тоді як HDRP 17.x і Raytracing — від 8–12+ ГБ VRAM та 32 ГБ оперативної пам’яті.'
      },
      {
        title: '2. Чому RAM, IDE та NVMe SSD критичні',
        body: 'Швидкість компіляції в Unity залежить від випадкового доступу NVMe для папок Library/Bee. Відкритий Rider (3.6 ГБ) чи Visual Studio (2.8 ГБ) миттєво заповнює 8 ГБ ноутбуки — перехід на VS Code вивільняє ~2 ГБ RAM.'
      },
      {
        title: '3. Sentis, ML-Agents і Local LLM',
        body: 'Запуск Unity Sentis (ONNX) або локальної Qwen-Coder 7B–14B через Ollama ділить VRAM із вікном Scene View. Спершу резервується ~2.5 ГБ VRAM під Unity URP, а решта йде під ваги нейромережі.'
      }
    ],
    seoTableTitle: 'Орієнтовні вимоги за типом проєктів у Unity',
    seoTableCols: ['Сценарій', 'CPU і накопичувач', 'RAM та IDE', 'Відеокарта / VRAM'],
    seoTableRows: [
      ['2D / Mobile / WebGL', '4+ потоки · SATA/NVMe SSD', '8–16 ГБ · VS Code', '2 ГБ VRAM / iGPU / M1+'],
      ['3D Інді (Unity 6 URP)', '6+ ядер (12T) · NVMe SSD', '16 ГБ · VS2022 / Rider', '6–8 ГБ (RTX 3060 / RX 6600)'],
      ['VR / XR (Quest та PICO)', '8 ядер · NVMe SSD', '16–32 ГБ · Rider', '8–12 ГБ (RTX 3070 / 4070)'],
      ['HDRP + Local Qwen-Coder 14B', '8–12+ ядер · PCIe 4.0 NVMe', '32–64 ГБ · Rider', '12–24 ГБ (RTX 4070S / 4090)']
    ],
    seoEcoTitle: 'Створено Unity-розробником',
    seoEcoLead: 'Створив Ігор Сівочка (Figarist) як частину відкритого набору інструментів для Unity-девів, учасників геймджемів та учнів:',
    faqTitle: 'Часті запитання (FAQ)',
    footerMade: 'Створив Ігор Сівочка (Figarist) — від Unity-дева для Unity-девів.',
    footerPrivacy: 'Політика конфіденційності',
    footerPrivacyUrl: 'https://sivochka.com/uk/privacy/',
    verdicts: {
      S: { title: 'Потягне робити GTA 6-масштаб', sub: 'Топовий ПК: реалістичне 3D, VR, тест мультиплеєра та потужний AI-помічник без жодних гальм.' },
      A: { title: 'Рівень Subnautica / Rust / PCVR', sub: 'Тягне важке 3D, реалістичну графіку, швидке запікання світла та плавний VR.' },
      B: { title: 'Золотий стандарт під Lethal Company / Valheim', sub: 'Чудовий ПК для 3D інді-ігор у Unity 6, сучасних ефектів та випуску на ПК і смартфони.' },
      C: { title: 'Ідеально під Hollow Knight / Vampire Survivors', sub: 'Плавні 2D-ігри, піксель-арт, мобільні та браузерні проєкти. Для старту ідеально.' },
      D: { title: 'Для Game Jam-ів та легких 2D-прототипів', sub: 'Підійде для легких 2D-ігор та навчання. Тримай відкритим тільки Unity і VS Code.' },
      F: { title: 'Редактор не заведеться — хіба що читати доки', sub: 'Для роботи в Unity потрібен комп’ютер або ноутбук із більшим запасом пам’яті.' }
    },
    wfNames: {
      'wf-2d-mobile': '2D, Mobile та WebGL',
      'wf-3d-indie': '3D Інді та стилізовані ігри',
      'wf-multiplayer': '3D Мультиплеєр та FPS',
      'wf-hdrp': 'AAA Фотореалізм (HDRP)',
      'wf-xr': 'VR / XR (Quest та PICO)',
      'wf-ai': 'AI: Sentis, ML-Agents та Local LLM',
      'wf-edu': 'Шкільний ноутбук і Game Jam'
    },
    bottlenecks: {
      os_not_desktop: 'Unity Editor потребує десктопної ОС (Windows, macOS або Linux).',
      ram_low: 'RAM {actual} ГБ < {req} ГБ мін. (ризик вильотів при білді).',
      ram_tight: 'RAM {actual} ГБ < {req} ГБ рек. (закрийте зайві вкладки браузера).',
      vram_low: 'VRAM {actual} ГБ < {req} ГБ мін.',
      vram_tight: 'VRAM {actual} ГБ < {req} ГБ рек. (зменште якість текстур у в’юпорті).',
      cpu_low: 'Слабкий CPU (повільна компіляція C# та IL2CPP).',
      gpu_low: 'GPU нижче рівня {req} для плавної роботи в Scene View.',
      hdd_slow: 'HDD уповільнює імпорт асетів і Domain Reload у 2–4 рази.',
      no_rt: 'Відеокарта не підтримує апаратний Raytracing.',
      no_dx12: 'Апаратний DX12 Raytracing доступний лише на Windows.',
      no_fp16: 'GPU не має швидкого FP16 для нейромереж.',
      rider_8gb: 'JetBrains Rider бере ~3.6 ГБ RAM; на 8 ГБ краще обрати VS Code.'
    },
    doctorTipsMap: {
      doc_low_ram_ide: 'Замініть Rider або Visual Studio на VS Code / Antigravity — це звільнить ~2 ГБ RAM для Unity.',
      doc_enter_play_mode: 'Увімкніть "Enter Play Mode Options" (Project Settings → Editor), щоб прибрати Domain Reload і тестувати в 5× швидше.',
      doc_hdd_ssd: 'Перенесіть проєкт і папку Library/ на SSD/NVMe — HDD критично гальмує імпорт.',
      doc_urp_low_vram: 'Використовуйте URP замість HDRP і виставте Texture Mipmap Limit = Half Res у Quality Settings.',
      doc_asmdef: 'Розбийте C#-скрипти на Assembly Definitions (.asmdef), щоб Unity перекомпілював лише змінений код.',
      doc_gpu_lightmapper: 'Увімкніть Progressive GPU Lightmapper у вікні Lighting — запікання світла стане швидшим у 4–8 разів.',
      doc_pro_optimal: 'Ваш ПК у топі! Сміливо вмикайте GPU Lightmapper, Multiplayer Play Mode (2–4 вікна) та локальний Qwen-Coder 7B+.'
    },
    faqItems: [
      {
        q: 'Чи передаються дані про мій ПК на зовнішній сервер?',
        a: 'Ні. Увесь автодетект WebGL2/WebGPU, 60 мс та 3-секундний бенчмарк, а також підрахунок рейтингу виконуються на 100% локально у вашому браузері.'
      },
      {
        q: 'Чому автодетект іноді показує 8 ГБ RAM, якщо в мене 16 або 32 ГБ?',
        a: 'Заради захисту від фінгерпринтингу Chrome і Edge обмежують navigator.deviceMemory на рівні 8 ГБ. Інструмент автоматично підказує реалістичний об’єм RAM за класом відеокарти (наприклад, RTX 3060 → 16 ГБ, RTX 4070 Super → 32 ГБ) і дозволяє змінити його в один клік.'
      },
      {
        q: 'Чим відрізняються системні вимоги Unity 6 від Unity 2022.3 LTS?',
        a: 'Unity 6 (6000.x) додає Render Graph в URP/HDRP, GPU Resident Drawer та оновлені компілятори шейдерів, що відчутно прискорюються на NVMe SSD і 16+ ГБ RAM. На бюджетних 8 ГБ ноутбуках з інтегрованою графікою Unity 2022.3 LTS (Built-in / URP 2D) залишається трохи легшою.'
      },
      {
        q: 'Чи можна комфортно працювати з HDRP на ноутбуці з інтегрованою графікою?',
        a: 'Не рекомендовано. HDRP вимагає Shader Model 5.0+, 8+ ГБ відеопам’яті та 16–32 ГБ RAM. Для ноутбуків та більшості інді-ігор краще обрати URP — він дає у 2–3 рази вищий FPS у Scene View.'
      },
      {
        q: 'Скільки RAM реально потрібно для Unity разом із JetBrains Rider чи Visual Studio?',
        a: 'ОС займає ~3.5 ГБ, Unity Editor — 2.5–4.5 ГБ, Rider — ~3.6 ГБ, Visual Studio — ~2.8 ГБ. На 8 ГБ ПК безпечніше використовувати VS Code (~1 ГБ), 16 ГБ комфортно для URP, а 32 ГБ ідеально для HDRP, мультиплеєрних тестів чи Blender поруч.'
      },
      {
        q: 'Чому SSD чи NVMe настільки важливий для швидкості Unity?',
        a: 'Проєкт Unity містить тисячі дрібних файлів у Assets/ та Library/Bee/. На звичайному HDD відкриття проєкту, імпорт пакетів та C# Domain Reload відбуваються у 2–4 рази повільніше, ніж на NVMe M.2 SSD.'
      },
      {
        q: 'Чи потягне мій ПК локальний AI-асистент коду (Ollama / Qwen-Coder) разом із Unity?',
        a: 'Так! Під в’юпорт Unity URP резервується ~2.5 ГБ VRAM. Модель Qwen 3B (~2.5 ГБ VRAM) поміститься на 6–8 ГБ GPU, 7B–8B (~5.5 ГБ) — на 8–12 ГБ GPU, а 14B (~9.5 ГБ) — на 12–16+ ГБ відеокартах на кшталт RTX 3060 12GB чи RTX 4070 Super.'
      },
      {
        q: 'Як працює Unity на Mac Apple Silicon (M1, M2, M3, M4)?',
        a: 'Дуже швидко в 2D, мобільних білдах та URP 3D завдяки високій продуктивності на ядро та Metal. Проте на 8 ГБ моделях під час IL2CPP-білдів або роботи з Rider відчувається дефіцит пам’яті — для комфорту краще 16–24+ ГБ Unified Memory (і немає апаратного DX12 Raytracing).'
      },
      {
        q: 'Яке залізо потрібне для розробки під VR / XR (Meta Quest Link, PICO SDK, OpenXR)?',
        a: 'Збирати APK під автономний Quest/PICO можна і на середньому ноутбуці, але для живого тестування сцени в шоломі через Link/PCVR потрібні 72–90 FPS у стерео, 16+ ГБ RAM та відеокарта рівня RTX 3060/4060 із 6–8+ ГБ VRAM.'
      },
      {
        q: 'Як використати "Звіт для ментора" перед стартом навчання Unity та C#?',
        a: 'Натисніть кнопку «Копіювати звіт ПК» у картці результату, щоб скопіювати стислий опис вашої ОС, процесора, відеокарти, ОЗП, рейтингу та оптимальної версії Unity.'
      },
      {
        q: 'Які мінімальні системні вимоги Unity 6?',
        a: 'Офіційні вимоги публікує сама Unity, тому дивіться їх у документації Unity. Ця перевірка використовує власні пороги: для Unity 6.7 LTS вона очікує щонайменше 8 ГБ RAM, 2 ГБ VRAM і GPU рівня 3 з 10, а для плавного Scene View радить 16 ГБ RAM, 6 ГБ VRAM і GPU рівня 6.'
      },
      {
        q: 'Чи потрібен ігровий ПК, щоб вчити Unity?',
        a: 'Для 2D-проєктів ні. У цій перевірці сценарії 2D та «Школа / Навчання» вимагають лише 8 ГБ RAM, 1 ГБ VRAM і відеокарту початкового рівня, тож звичайний шкільний ноутбук — хороший старт. Потужніше залізо важливе для важкого 3D, HDRP, VR і локального AI.'
      }
    ],
    reqSummary: {
      title: 'Системні вимоги Unity 6 коротко',
      official: 'Офіційний мінімум для Unity 6.7 LTS: Windows 10 21H1+ (x64) або Windows 11 на Arm, macOS Ventura 13+, Ubuntu 24.04 або 26.04; відеокарта з DirectX 10+, Metal або Vulkan.',
      twoD: '2D і мобільні ігри: {minRam} GB RAM (рекомендовано {recRam} GB), {minVram}-{recVram} GB VRAM.',
      urp: '3D на URP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM, SSD.',
      hdrp: 'HDRP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM.',
      diskLabel: 'Місце на диску',
      disk: ' у Windows: близько {editorRound} GB для редактора, близько {mobileWebRound} GB разом з Android і WebGL.',
      docsBefore: 'Повний офіційний список є в ',
      docsLabel: 'документації Unity 6',
      docsAfter: '. Тест нижче порівнює твій ПК з цими цифрами.',
      docsUrl: 'https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements'
    },
    sizeSection: {
      title: 'Скільки важить Unity 6',
      lead: 'На Windows сам редактор Unity 6 займає близько {editorRound} ГБ на диску, а з модулями Android і WebGL близько {mobileWebRound} ГБ. Завантажити редактор: {editorDl} ГБ.',
      caption: 'Unity {version} (6.7 LTS) для Windows x64. 1 ГБ = 1 млрд байтів. Джерело: дані релізів Unity, перевірено {date}',
      cols: ['Компонент', 'Завантаження', 'На диску'],
      unit: 'ГБ',
      rows: {
        editor: 'Редактор Unity',
        android: 'Android (разом із SDK, NDK, JDK)',
        webgl: 'WebGL',
        ios: 'iOS',
        il2cpp: 'Windows IL2CPP'
      },
      total: 'Усе разом',
      notes: [
        'macOS на Apple Silicon: завантаження редактора {macDl} ГБ, на диску {macDisk} ГБ.',
        'Лише редактор на Windows, інші версії. 6.6: {v66} ГБ; 6.3 LTS: {v63} ГБ; 6.0: {v60} ГБ.',
        'Наш власний вимір: Unity 6.6 з Android і WebGL зайняла {measured} ГБ на Mac; за даними Unity має бути {listed} ГБ.',
        'Проєктам потрібне додаткове місце. У шести реальних проєктах на Unity 6, які ми виміряли, сама папка Library займала від {libMin} до {libMax} ГБ.'
      ]
    },
    reqSection: {
      title: 'Системні вимоги Unity',
      intro: 'Чи потягне ваш комп’ютер Unity? Перевірка оцінює залізо за сімома сценаріями Unity: від 2D і шкільних проєктів до HDRP, VR та локального AI. Ця таблиця генерується з тих самих даних, що використовує сам інструмент.',
      caption: 'Мінімум / рекомендовано для кожного сценарію. CPU і GPU — рівні інструмента від 1 до 10.',
      cols: [
        'Сценарій',
        'RAM (мін / рек)',
        'VRAM (мін / рек)',
        'Рівень CPU',
        'Рівень GPU',
        'Швидкий SSD'
      ],
      ssdYes: 'Бажано NVMe',
      ssdNo: 'Не обов’язково',
      notes: [
        'Графічний API та GPU: інструмент читає відеокарту через WebGL2 і, якщо доступно, WebGPU. Деякі цілі мають жорсткі умови: апаратне трасування променів потребує GPU з підтримкою RT і DirectX 12 (лише Windows), а Sentis позначає GPU без підтримки FP16.',
        'CPU: показується як рівень від 1 до 10 (рівень: ядра, {cpuTiers}).',
        'GPU: рівень 1 — програмний рендерер, рівень 10 — флагманська RTX. VRAM оцінюється окремо від рівня GPU.',
        'RAM і диск: бюджет RAM враховує ОС і редактор коду, тому для Rider потрібен більший запас, ніж для VS Code. Жорсткий диск (HDD) знижує оцінку для цілей, яким потрібен NVMe.',
        'Телефони, планшети та ChromeOS не запускають редактор Unity, і перевірка показує це як «не запуститься».'
      ],
      howTitle: 'Як працює перевірка',
      howBody: [
        'Перевірка виконується локально у вашому браузері. Після завантаження сторінка зчитує назву відеокарти через WebGL2 (і WebGPU, якщо він доступний), кількість потоків CPU та обсяг пам’яті, який повідомляє браузер, зіставляє їх із вбудованою таблицею заліза й одразу оцінює кожен сценарій Unity.',
        'Дані про ваше залізо нікуди не надсилаються. Браузери обмежують повідомлену пам’ять до 8 ГБ, тому інструмент оцінює RAM за відеокартою, а RAM, VRAM, диск і редактор можна виправити вручну. Необов’язковий 3-секундний стрес-тест також виконується лише на вашому пристрої.',
        'Сторінка використовує GoatCounter для анонімної статистики відвідувань і кліків; виявлене залізо до неї не потрапляє.'
      ],
      learnTitle: 'Навчання Unity: чи потрібен ігровий ПК?',
      learnBody: [
        'Для 2D-проєктів зазвичай ні. У цій перевірці сценарії 2D та «Школа / Навчання» мають найнижчу планку: від {ram} ГБ RAM, {vram} ГБ VRAM і GPU рівня {gpu}, без обов’язкового NVMe. Дитина, яка вчить Unity і C#, може почати на звичайному шкільному ноутбуці чи старішому ПК.',
        'Важке 3D, HDRP, VR та локальний AI — це там, де потужніше залізо справді важливе. Спершу запустіть перевірку, а потім оберіть проєкт, що підходить до результату.',
        'Батьки та учні можуть отримати допомогу з вибором версії Unity і першого проєкту на індивідуальних уроках Unity.'
      ],
    },
    overallKicker: 'ГОТОВНІСТЬ ТВОГО ПК ДО UNITY',
    kpiMilestone: 'Що потягне',
    kpiTargets: 'Працює сценаріїв',
    kpiTargetsFmt: '{ok} з {total}',
    kpiBottleneck: 'Слабке місце',
    kpiAiCeiling: 'AI-помічник на ПК',
    kpiNone: 'Немає',
    pinYou: 'ВИ',
    waveTitle: 'Баланс компонентів',
    findingsLabel: 'ГОЛОВНІ ВИСНОВКИ',
    whatWorks: 'ЩО ПРАЦЮЄ',
    whatsBlocking: 'ЩО БЛОКУЄ',
    showDetails: 'Деталі',
    hideDetails: 'Згорнути',
    noBlockers: 'Жодних обмежень для цього сценарію.',
    noStrengths: 'На цій ОС редактор Unity не підтримується.',
    pillarCpu: 'CPU',
    pillarGpu: 'GPU',
    pillarVram: 'VRAM',
    pillarRam: 'RAM',
    pillarDisk: 'SSD',
    metricScene: 'Сцена',
    metricReload: 'Запуск коду',
    metricGrade: 'Оцінка',
    findingWebgpuOk: 'Сучасна графіка в браузері працює',
    findingWebgpuNo: 'Базова графіка в браузері працює',
    findingRamCap: 'Браузер приховує точну RAM — припускаємо {ram} ГБ',
    findingRamOk: '{ram} ГБ RAM — лишається {free} ГБ запасу',
    findingRamLow: '{ram} ГБ RAM — мало запасу для Unity та редактора',
    findingGpuRt: '{gpu} — тягне важке 3D, промені та AI',
    findingGpuNoRt: '{gpu} ({vram} ГБ) — добре для 2D та звичайного 3D',
    findingGpuIgpu: '{gpu} ({vram} ГБ) — підходить лише для 2D та легких проєктів',
    findingDiskHdd: 'HDD сильно гальмує відкриття проєкту й запуск гри',
    heroVerdicts: {
      S: 'Легко.',
      A: 'Комфортно.',
      B: 'Переважно так.',
      C: '2D і легке 3D.',
      D: 'Тільки 2D.',
      F: 'Поки ні.'
    },
    milestoneLabels: {
      '2d': '2D-ігри',
      mobile: '2D і мобільні',
      urp: 'Просте 3D',
      urp_pro: 'Інді 3D',
      hdrp_vr: 'Важке 3D і VR',
      rt_ai: 'Максимум: 3D, VR, AI'
    },
    milestoneTicks: ['Старт у 2D', 'Мобільні й веб', 'Легке 3D', 'Інді 3D', 'Важке 3D і VR', 'Максимум + AI'],
    aiCeilings: {
      'llm-32b': 'Максимальний (офлайн)',
      'llm-14b': 'Потужний (офлайн)',
      'llm-7b': 'Середній (офлайн)',
      'llm-3b': 'Легкий (офлайн)',
      'ai-sentis': 'Лише AI у грі',
      cloud: 'Тільки онлайн'
    },
    strengths: {
      ram_ok: 'Оперативної пам’яті ({actual} ГБ) вистачає з запасом (радимо {req} ГБ).',
      ram_min_ok: 'Оперативної пам’яті ({actual} ГБ) вистачає для базової роботи.',
      vram_ok: 'Відеопам’ять ({actual} ГБ) покриває {req} ГБ для плавного в’юпорту.',
      gpu_ok: '{actual} впевнено тягне графіку цього рівня.',
      cpu_ok: '{actual}-ядерний процесор швидко перевіряє C#-код перед запуском.',
      nvme_ok: 'Швидкий NVMe SSD миттєво відкриває проєкт і збирає гру.',
      rt_ok: 'Підтримуються реалістичні промені (Raytracing) на Windows.',
      fp16_ok: 'Відеокарта прискорює роботу AI-помічників і нейромереж.',
      os_desktop: 'Десктопна ОС підтримує повний Unity Editor і збірку ігор.'
    },
    reportTemplate: 'Звіт ПК для Unity (Can I Run Unity?)\nОцінка: {score}/100 (Рівень {grade}) — {verdict}\nОС: {os} | CPU: {cpu} | GPU: {gpu} ({vram} ГБ VRAM)\nRAM: {ram} ГБ | Диск: {disk} | IDE: {ide}\nНайкраще підходить: {bestWf} ({bestVer})'
  },

  ru: {
    langName: 'Русский',
    metaTitle: 'Сколько весит Unity 6: 9 ГБ, с модулями 31 ГБ + тест ПК',
    metaDesc: 'Редактор Unity 6.7 LTS для Windows: скачать 3,9 ГБ, на диске 9,2 ГБ. С Android и WebGL около 27 ГБ. Размер основных модулей и тест ПК за 3 секунды.',
    metaKeywords: 'потянет ли пк unity, системные требования unity 6, проверка пк для юнити, unity urp hdrp требования, unity vr требования, локальный ai unity, sivochka, figarist',
    navWorkflows: 'Сценарии',
    navMatrix: 'Матрица',
    navUpgrades: 'Апгрейд',
    navDoctor: 'Оптимизация',
    navGuide: 'Гайд и FAQ',
    navHub: 'sivochka.com',
    skipToMain: 'Перейти к основному содержимому',
    ariaNav: 'Навигация по разделам',
    ariaLangMenu: 'Выбрать язык',
    ariaTheme: 'Переключить тему',
    titleTheme: 'Тёмная / светлая тема',
    ariaTelemetry: 'Сводка телеметрии Unity',
    ariaGrade: 'Оценка',
    ariaPins: 'Сравнение с эталонными ПК',
    ariaFindings: 'Ключевые выводы о железе',
    ariaControls: 'Настройки характеристик ПК',
    localPill: '100% ЛОКАЛЬНО',
    heroKicker: 'ОТ UNITY-ДЕВА ДЛЯ UNITY-ДЕВОВ · 100% В БРАУЗЕРЕ',
    heroTitle: 'Системные требования Unity 6: потянет ли твой ПК?',
    heroLead: 'Проверь за секунду, какие игры в Unity потянет твой ПК: 2D, 3D, VR или AI-помощник прямо на компьютере. Без установки.',
    factWebgl: 'WebGL2 и WebGPU',
    factUnity: 'Unity 6 и 2022 LTS',
    factAi: 'Sentis и Local LLM',
    factZero: 'Приватно · Без серверов',
    btnDetect: 'Переопределить ПК',
    btnBench: 'Точный GPU/CPU тест (3 сек)',
    benchRunning: 'Идёт тест...',
    benchResult: 'Тест пройден: графика {fps} FPS · процессор {cpu} баллов',
    presetsLabel: 'Быстрые пресеты ПК:',
    presetSchool: 'Школьный ноутбук',
    presetSchoolMeta: '8 ГБ · Intel UHD · SATA',
    presetMac: 'MacBook Air M2',
    presetMacMeta: '8 ГБ Unified · Metal',
    presetIndie: 'Инди-ПК',
    presetIndieMeta: '16 ГБ · RTX 3060 12G',
    presetPro: 'Мощный 3D ПК',
    presetProMeta: '32 ГБ · RTX 4070 Super',
    specOs: 'Операционная система',
    specCpu: 'Процессор (потоки)',
    specGpu: 'Видеокарта (GPU)',
    specVram: 'Видеопамять (VRAM)',
    specRam: 'Оперативная память (RAM)',
    specDisk: 'Накопитель',
    specIde: 'Редактор кода (IDE)',
    snapRamLabel: 'Быстро RAM:',
    snapVramLabel: 'Быстро VRAM:',
    ramCapNote: 'Браузер ограничивает deviceMemory на 8 ГБ. Оценено {ram} ГБ по вашему GPU — измените при необходимости:',
    hybridGpuNote: 'Похоже на ноутбук с гибридной графикой: браузер работает на встроенном видеоядре. Если у вас есть дискретная NVIDIA/AMD (напр. RTX 3060 Laptop), выберите её в поле GPU выше. Или в Windows: Параметры → Дисплей → Графика выберите для браузера «Высокая производительность» и перезагрузите страницу.',
    hybridGpuBtn: 'Выбрать дискретную GPU',
    gpuApproxNote: 'Браузер не показывает точную модель видеокарты, поэтому мы подставили близкую: {gpu}. Выберите свою точную карту в поле GPU выше.',
    detectedRaw: 'Определён GPU:',
    scoreTitle: 'Индекс готовности к Unity',
    verdictLabel: 'Вердикт от дева деву',
    bestPickLabel: 'Лучший выбор для вашего ПК',
    bestMatchTag: 'ТОП ВЫБОР',
    ramBarTitle: 'Оперативная память (Unity + редактор кода)',
    vramBarTitle: 'Память видеокарты (сцена / свет / AI)',
    ramUsedLabel: 'ОС {os}Г + Unity {unity}Г + IDE {ide}Г',
    ramFreeLabel: '{free} ГБ свободного запаса',
    vramUsedLabel: 'Редактор Unity ~2.5 ГБ',
    vramFreeLabel: '{free} ГБ свободно под текстуры и AI',
    btnCopyLink: 'Скопировать ссылку на ПК',
    btnCopyReport: 'Копировать отчёт ПК',
    copiedToast: 'Скопировано в буфер обмена!',
    workflowsTitle: 'Оптимальный сценарий в Unity',
    workflowsSub: 'Оценка FPS в Scene View, скорости перекомпиляции C# и реального запаса RAM/VRAM.',
    matrixTitle: 'Полная матрица: версии Unity, масштаб игр и AI',
    matrixSub: '35+ реальных сценариев: Unity 6 / LTS, игровые масштабы, мобильные/XR билды и локальные LLM.',
    tabAll: 'Все',
    tabGames: 'Масштаб игр',
    tabVersions: 'Версии Unity',
    tabPipelines: 'Рендер и свет',
    tabPackages: 'Пакеты и XR',
    tabAi: 'AI и Local LLM',
    tabTools: 'IDE и инструменты',
    searchPlaceholder: 'Поиск Unity 6, HDRP, Sentis, Qwen, Rider...',
    filterAllStatus: 'Все статусы',
    statusCanRun: 'Идёт отлично',
    statusSlow: 'Идёт (умеренно)',
    statusTight: 'Впритык / нюансы',
    statusCannot: 'Не рекомендуется',
    colTarget: 'Цель / Пакет Unity',
    colGrade: 'Оценка',
    colStatus: 'Статус',
    colPerf: 'Ожид. FPS / Комп.',
    colNotes: 'Ограничения и советы',
    upgradesTitle: 'Что даст апгрейд ПК?',
    upgradesSub: 'Симуляция прироста баллов и новых возможностей Unity.',
    upgradeFromTo: '{from} → {to} (уровень {grade})',
    upgradeDeltaFmt: '+{delta} баллов',
    upgradeMacNote: 'Память и GPU в Apple Silicon объединены и не обновляются отдельно — при покупке Mac лучше брать 16–24+ ГБ Unified Memory.',
    upgradeLaptopGpuNote: 'Видеокарту в ноутбуке нельзя заменить отдельно — для ускорения Unity обновляйте RAM (16–32 ГБ) и NVMe SSD, если есть свободные слоты.',
    tierShortFmt: 'Уровень {n}/10',
    tierOnlyFmt: 'Уровень {n}',
    mobileOsLabel: 'Мобильная ОС',
    doctorTitle: 'Unity Doctor: как ускорить на этом ПК',
    doctorSub: 'Конкретные настройки Unity Editor под ваши узкие места.',
    seoKicker: 'ТЕХНИЧЕСКИЙ ГАЙД И ТРЕБОВАНИЯ',
    seoTitle: 'Как Unity 6, рендер-пайплайны, SSD и локальный AI работают на реальном железе',
    seoLead: 'Can I Run Unity? объединяет диагностику WebGL2/WebGPU с практическими порогами для Unity 6 (6000.x), 2022.3 LTS, PC/iOS/Android и WebGL-билдов, OpenXR-шлемов и локального инференса ONNX/LLM.',
    seoCards: [
      {
        title: '1. Built-in против URP и HDRP',
        body: 'Built-in и URP 2D плавно работают даже на Intel UHD или Apple M1/M2 с 8 ГБ RAM. URP 3D с Shader Graph требует 4–6 ГБ VRAM, а HDRP 17.x и Raytracing — от 8–12+ ГБ VRAM и 32 ГБ оперативной памяти.'
      },
      {
        title: '2. Почему RAM, IDE и NVMe SSD критичны',
        body: 'Скорость компиляции в Unity зависит от случайного доступа NVMe к папке Library/Bee. Открытый Rider (3.6 ГБ) или Visual Studio (2.8 ГБ) легко переполняет 8 ГБ ноутбуки — переход на VS Code экономит ~2 ГБ RAM.'
      },
      {
        title: '3. Sentis, ML-Agents и Local LLM',
        body: 'Запуск Unity Sentis (ONNX) или локальной Qwen-Coder 7B–14B через Ollama делит VRAM с окном Scene View. Под вьюпорт Unity URP резервируется ~2.5 ГБ VRAM, а остаток уходит под веса модели.'
      }
    ],
    seoTableTitle: 'Ориентировочные требования по типам задач в Unity',
    seoTableCols: ['Сценарий', 'CPU и накопитель', 'RAM и IDE', 'Видеокарта / VRAM'],
    seoTableRows: [
      ['2D / Mobile / WebGL', '4+ потока · SATA/NVMe SSD', '8–16 ГБ · VS Code', '2 ГБ VRAM / iGPU / M1+'],
      ['3D Инди (Unity 6 URP)', '6+ ядер (12T) · NVMe SSD', '16 ГБ · VS2022 / Rider', '6–8 ГБ (RTX 3060 / RX 6600)'],
      ['VR / XR (Quest и PICO)', '8 ядер · NVMe SSD', '16–32 ГБ · Rider', '8–12 ГБ (RTX 3070 / 4070)'],
      ['HDRP + Local Qwen-Coder 14B', '8–12+ ядер · PCIe 4.0 NVMe', '32–64 ГБ · Rider', '12–24 ГБ (RTX 4070S / 4090)']
    ],
    seoEcoTitle: 'Сделано Unity-разработчиком',
    seoEcoLead: 'Создал Игорь Сивочка (Figarist) как часть открытого набора инструментов для Unity-девов, участников геймджемов и учеников:',
    faqTitle: 'Частые вопросы (FAQ)',
    footerMade: 'Создал Игорь Сивочка (Figarist) — от Unity-дева для Unity-девов.',
    footerPrivacy: 'Политика конфиденциальности',
    footerPrivacyUrl: 'https://sivochka.com/ru/privacy/',
    verdicts: {
      S: { title: 'Потянет делать GTA 6-масштаб', sub: 'Топовый ПК: реалистичное 3D, VR, тест мультиплеера и мощный AI-помощник без тормозов.' },
      A: { title: 'Уровень Subnautica / Rust / PCVR', sub: 'Тянет тяжёлое 3D, реалистичную графику, быстрое запекание света и плавный VR.' },
      B: { title: 'Золотой стандарт под Lethal Company / Valheim', sub: 'Отличный ПК для 3D инди-игр в Unity 6, современных эффектов и билдов под Steam и мобайл.' },
      C: { title: 'Идеально под Hollow Knight / Vampire Survivors', sub: 'Плавные 2D-игры, пиксель-арт, мобильные и браузерные проекты. Для старта идеально.' },
      D: { title: 'Для Game Jam-ов и лёгких 2D-прототипов', sub: 'Подойдёт для лёгких 2D-игр и обучения. Держи открытым только Unity и VS Code.' },
      F: { title: 'Редактор не взлетит — разве что читать доки', sub: 'Для работы в Unity нужен компьютер или ноутбук с большим запасом памяти.' }
    },
    wfNames: {
      'wf-2d-mobile': '2D, Mobile и WebGL',
      'wf-3d-indie': '3D Инди и стилизованные игры',
      'wf-multiplayer': '3D Мультиплеер и FPS',
      'wf-hdrp': 'AAA Фотореализм (HDRP)',
      'wf-xr': 'VR / XR (Quest и PICO)',
      'wf-ai': 'AI: Sentis, ML-Agents и Local LLM',
      'wf-edu': 'Школьный ноутбук и Game Jam'
    },
    bottlenecks: {
      os_not_desktop: 'Unity Editor требует десктопной ОС (Windows, macOS или Linux).',
      ram_low: 'RAM {actual} ГБ < {req} ГБ мин. (риск вылетов при билде).',
      ram_tight: 'RAM {actual} ГБ < {req} ГБ рек. (закройте лишние вкладки браузера).',
      vram_low: 'VRAM {actual} ГБ < {req} ГБ мин.',
      vram_tight: 'VRAM {actual} ГБ < {req} ГБ рек. (снизьте качество текстур во вьюпорте).',
      cpu_low: 'Слабый CPU (медленная компиляция C# и IL2CPP).',
      gpu_low: 'GPU ниже уровня {req} для плавной работы в Scene View.',
      hdd_slow: 'HDD замедляет импорт ассетов и Domain Reload в 2–4 раза.',
      no_rt: 'Видеокарта не поддерживает аппаратный Raytracing.',
      no_dx12: 'Аппаратный DX12 Raytracing доступен только на Windows.',
      no_fp16: 'GPU не имеет быстрого FP16 для нейросетей.',
      rider_8gb: 'JetBrains Rider берёт ~3.6 ГБ RAM; на 8 ГБ лучше выбрать VS Code.'
    },
    doctorTipsMap: {
      doc_low_ram_ide: 'Замените Rider или Visual Studio на VS Code / Antigravity — это освободит ~2 ГБ RAM.',
      doc_enter_play_mode: 'Включите "Enter Play Mode Options" (Project Settings → Editor), чтобы отключить Domain Reload и тестировать в 5× быстрее.',
      doc_hdd_ssd: 'Перенесите проект и папку Library/ на SSD/NVMe — HDD критически тормозит импорт.',
      doc_urp_low_vram: 'Используйте URP вместо HDRP и поставьте Texture Mipmap Limit = Half Res в Quality Settings.',
      doc_asmdef: 'Разбейте C#-скрипты на Assembly Definitions (.asmdef), чтобы перекомпилировался только изменённый код.',
      doc_gpu_lightmapper: 'Включите Progressive GPU Lightmapper в окне Lighting — запекание света ускорится в 4–8 раз.',
      doc_pro_optimal: 'Ваш ПК в топе! Смело включайте GPU Lightmapper, Multiplayer Play Mode и локальный Qwen-Coder 7B+.'
    },
    faqItems: [
      {
        q: 'Отправляются ли данные о моём ПК на внешний сервер?',
        a: 'Нет. Весь автодетект WebGL2/WebGPU, 60 мс и 3-секундный бенчмарк, а также расчёт баллов выполняются на 100% локально в браузере.'
      },
      {
        q: 'Почему автодетект иногда показывает 8 ГБ RAM, если у меня 16 или 32 ГБ?',
        a: 'Для защиты приватности Chrome и Edge ограничивают navigator.deviceMemory на уровне 8 ГБ. Инструмент подсказывает реалистичный объём RAM по классу GPU и позволяет изменить его в один клик.'
      },
      {
        q: 'Чем отличаются требования Unity 6 от Unity 2022.3 LTS?',
        a: 'Unity 6 (6000.x) добавляет Render Graph и GPU Resident Drawer, которые заметно выигрывают от NVMe SSD и 16+ ГБ RAM. На 8 ГБ ноутбуках со встроенной графикой Unity 2022.3 LTS (Built-in / URP 2D) остаётся чуть легче.'
      },
      {
        q: 'Можно ли использовать HDRP на ноутбуке со встроенной графикой?',
        a: 'Не рекомендуется. HDRP требует 8+ ГБ видеопамяти и 16–32 ГБ RAM. Для ноутбуков и большинства инди-игр лучше выбрать URP — он даёт в 2–3 раза более высокий FPS во вьюпорте.'
      },
      {
        q: 'Сколько RAM нужно для Unity вместе с JetBrains Rider или Visual Studio?',
        a: 'ОС занимает ~3.5 ГБ, Unity Editor — 2.5–4.5 ГБ, Rider — ~3.6 ГБ, Visual Studio — ~2.8 ГБ. На 8 ГБ лучше выбрать VS Code (~1 ГБ), 16 ГБ комфортно для URP, а 32 ГБ идеально для HDRP или Blender рядом.'
      },
      {
        q: 'Почему SSD/NVMe настолько критичен для скорости Unity?',
        a: 'Проект Unity содержит тысячи мелких файлов в Assets/ и Library/Bee/. На HDD открытие проекта, импорт пакетов и Domain Reload проходят в 2–4 раза медленнее, чем на NVMe SSD.'
      },
      {
        q: 'Потянет ли ПК локальный AI-ассистент (Ollama / Qwen-Coder) вместе с Unity?',
        a: 'Да! Под вьюпорт Unity URP резервируется ~2.5 ГБ VRAM. Модель 3B (~2.5 ГБ) поместится на 6–8 ГБ GPU, 7B–8B (~5.5 ГБ) — на 8–12 ГБ GPU, а 14B (~9.5 ГБ) — на RTX 3060 12GB / RTX 4070 Super или 24–32 ГБ Apple Silicon.'
      },
      {
        q: 'Как работает Unity на Mac Apple Silicon (M1, M2, M3, M4)?',
        a: 'Очень быстро в 2D, мобильных билдах и URP 3D благодаря высокой производительности на ядро и Metal. Однако на 8 ГБ моделях при IL2CPP-билдах не хватает памяти — комфортнее 16–24+ ГБ Unified Memory.'
      },
      {
        q: 'Какое железо нужно для разработки под VR / XR (Meta Quest Link, PICO SDK)?',
        a: 'Собирать APK для автономного Quest/PICO можно и на среднем ноутбуке, но для живого теста сцены в шлеме нужны 72–90 FPS в стерео, 16+ ГБ RAM и видеокарта уровня RTX 3060/4060 с 6–8+ ГБ VRAM.'
      },
      {
        q: 'Как использовать "Отчёт для ментора" перед началом обучения Unity и C#?',
        a: 'Нажмите «Копировать отчёт ПК», чтобы скопировать краткую сводку вашей ОС, процессора, видеокарты, ОЗУ, оценки и оптимальной версии Unity.'
      },
      {
        q: 'Каковы минимальные системные требования Unity 6?',
        a: 'Официальные требования публикует сама Unity, поэтому смотрите их в документации Unity. Эта проверка использует собственные пороги: для Unity 6.7 LTS она ожидает не менее 8 ГБ RAM, 2 ГБ VRAM и GPU уровня 3 из 10, а для плавного Scene View рекомендует 16 ГБ RAM, 6 ГБ VRAM и GPU уровня 6.'
      },
      {
        q: 'Нужен ли игровой ПК, чтобы учить Unity?',
        a: 'Для 2D-проектов нет. В этой проверке сценарии 2D и «Школа / Обучение» требуют всего 8 ГБ RAM, 1 ГБ VRAM и видеокарту начального уровня, так что обычный школьный ноутбук — хороший старт. Более мощное железо важно для тяжёлого 3D, HDRP, VR и локального AI.'
      }
    ],
    reqSummary: {
      title: 'Системные требования Unity 6 коротко',
      official: 'Официальный минимум для Unity 6.7 LTS: Windows 10 21H1+ (x64) или Windows 11 на Arm, macOS Ventura 13+, Ubuntu 24.04 или 26.04; видеокарта с DirectX 10+, Metal или Vulkan.',
      twoD: '2D и мобильные игры: {minRam} GB RAM (рекомендуется {recRam} GB), {minVram}-{recVram} GB VRAM.',
      urp: '3D на URP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM, SSD.',
      hdrp: 'HDRP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM.',
      diskLabel: 'Место на диске',
      disk: ' в Windows: около {editorRound} GB для редактора, около {mobileWebRound} GB вместе с Android и WebGL.',
      docsBefore: 'Полный официальный список есть в ',
      docsLabel: 'документации Unity 6',
      docsAfter: '. Тест ниже сравнивает твой ПК с этими цифрами.',
      docsUrl: 'https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements'
    },
    sizeSection: {
      title: 'Сколько весит Unity 6',
      lead: 'На Windows сам редактор Unity 6 занимает около {editorRound} ГБ на диске, а с модулями Android и WebGL около {mobileWebRound} ГБ. Скачать редактор: {editorDl} ГБ.',
      caption: 'Unity {version} (6.7 LTS) для Windows x64. 1 ГБ = 1 млрд байт. Источник: данные релизов Unity, проверено {date}',
      cols: ['Компонент', 'Скачать', 'На диске'],
      unit: 'ГБ',
      rows: {
        editor: 'Редактор Unity',
        android: 'Android (вместе с SDK, NDK, JDK)',
        webgl: 'WebGL',
        ios: 'iOS',
        il2cpp: 'Windows IL2CPP'
      },
      total: 'Всё вместе',
      notes: [
        'macOS на Apple Silicon: скачать редактор {macDl} ГБ, на диске {macDisk} ГБ.',
        'Только редактор на Windows, другие версии. 6.6: {v66} ГБ; 6.3 LTS: {v63} ГБ; 6.0: {v60} ГБ.',
        'Наш собственный замер: Unity 6.6 с Android и WebGL заняла {measured} ГБ на Mac; по данным Unity должно быть {listed} ГБ.',
        'Проектам нужно дополнительное место. В шести реальных проектах на Unity 6, которые мы измерили, одна папка Library занимала от {libMin} до {libMax} ГБ.'
      ]
    },
    reqSection: {
      title: 'Системные требования Unity',
      intro: 'Потянет ли ваш компьютер Unity? Проверка оценивает железо по семи сценариям Unity: от 2D и школьных проектов до HDRP, VR и локального AI. Эта таблица генерируется из тех же данных, которые использует сам инструмент.',
      caption: 'Минимум / рекомендовано для каждого сценария. CPU и GPU — уровни инструмента от 1 до 10.',
      cols: [
        'Сценарий',
        'RAM (мин / рек)',
        'VRAM (мин / рек)',
        'Уровень CPU',
        'Уровень GPU',
        'Быстрый SSD'
      ],
      ssdYes: 'Желателен NVMe',
      ssdNo: 'Не обязателен',
      notes: [
        'Графический API и GPU: инструмент читает видеокарту через WebGL2 и, если доступно, WebGPU. У некоторых целей есть жёсткие условия: аппаратная трассировка лучей требует GPU с поддержкой RT и DirectX 12 (только Windows), а Sentis отмечает GPU без поддержки FP16.',
        'CPU: показывается как уровень от 1 до 10 (уровень: ядра, {cpuTiers}).',
        'GPU: уровень 1 — программный рендерер, уровень 10 — флагманская RTX. VRAM оценивается отдельно от уровня GPU.',
        'RAM и диск: бюджет RAM учитывает ОС и редактор кода, поэтому для Rider нужен больший запас, чем для VS Code. Жёсткий диск (HDD) снижает оценку для целей, которым желателен NVMe.',
        'Телефоны, планшеты и ChromeOS не запускают редактор Unity, и проверка показывает это как «не запустится».'
      ],
      howTitle: 'Как работает проверка',
      howBody: [
        'Проверка выполняется локально в вашем браузере. После загрузки страница считывает название видеокарты через WebGL2 (и WebGPU, если он доступен), число потоков CPU и объём памяти, который сообщает браузер, сопоставляет их со встроенной таблицей железа и сразу оценивает каждый сценарий Unity.',
        'Данные о вашем железе никуда не отправляются. Браузеры ограничивают сообщаемую память до 8 ГБ, поэтому инструмент оценивает RAM по видеокарте, а RAM, VRAM, диск и редактор можно поправить вручную. Необязательный 3-секундный стресс-тест тоже выполняется только на вашем устройстве.',
        'Страница использует GoatCounter для анонимной статистики посещений и кликов; обнаруженное железо в неё не попадает.'
      ],
      learnTitle: 'Изучение Unity: нужен ли игровой ПК?',
      learnBody: [
        'Для 2D-проектов обычно нет. В этой проверке сценарии 2D и «Школа / Обучение» имеют самую низкую планку: от {ram} ГБ RAM, {vram} ГБ VRAM и GPU уровня {gpu}, без обязательного NVMe. Ребёнок, который учит Unity и C#, может начать на обычном школьном ноутбуке или старом ПК.',
        'Тяжёлое 3D, HDRP, VR и локальный AI — это то, где более мощное железо действительно важно. Сначала запустите проверку, а затем выберите проект, подходящий под результат.',
        'Родители и ученики могут получить помощь с выбором версии Unity и первого проекта на индивидуальных уроках Unity.'
      ],
    },
    overallKicker: 'ГОТОВНОСТЬ ВАШЕГО ПК К UNITY',
    kpiMilestone: 'Что потянет',
    kpiTargets: 'Работает сценариев',
    kpiTargetsFmt: '{ok} из {total}',
    kpiBottleneck: 'Слабое место',
    kpiAiCeiling: 'AI-помощник на ПК',
    kpiNone: 'Нет',
    pinYou: 'ВЫ',
    waveTitle: 'Баланс компонентов',
    findingsLabel: 'ГЛАВНЫЕ ВЫВОДЫ',
    whatWorks: 'ЧТО РАБОТАЕТ',
    whatsBlocking: 'ЧТО МЕШАЕТ',
    showDetails: 'Детали',
    hideDetails: 'Свернуть',
    noBlockers: 'Никаких ограничений для этого сценария.',
    noStrengths: 'На этой ОС редактор Unity не поддерживается.',
    pillarCpu: 'CPU',
    pillarGpu: 'GPU',
    pillarVram: 'VRAM',
    pillarRam: 'RAM',
    pillarDisk: 'SSD',
    metricScene: 'Сцена',
    metricReload: 'Запуск кода',
    metricGrade: 'Оценка',
    findingWebgpuOk: 'Современная графика в браузере работает',
    findingWebgpuNo: 'Базовая графика в браузере работает',
    findingRamCap: 'Браузер скрывает точную RAM — предполагаем {ram} ГБ',
    findingRamOk: '{ram} ГБ RAM — остаётся {free} ГБ запаса',
    findingRamLow: '{ram} ГБ RAM — мало запаса для Unity и редактора',
    findingGpuRt: '{gpu} — тянет тяжёлое 3D, лучи и AI',
    findingGpuNoRt: '{gpu} ({vram} ГБ) — хорошо для 2D и обычного 3D',
    findingGpuIgpu: '{gpu} ({vram} ГБ) — подходит только для 2D и лёгких проектов',
    findingDiskHdd: 'HDD сильно тормозит открытие проекта и запуск игры',
    heroVerdicts: {
      S: 'Легко.',
      A: 'Комфортно.',
      B: 'В основном да.',
      C: '2D и лёгкое 3D.',
      D: 'Только 2D.',
      F: 'Пока нет.'
    },
    milestoneLabels: {
      '2d': '2D-игры',
      mobile: '2D и мобильные',
      urp: 'Простое 3D',
      urp_pro: 'Инди 3D',
      hdrp_vr: 'Тяжёлое 3D и VR',
      rt_ai: 'Максимум: 3D, VR, AI'
    },
    milestoneTicks: ['Старт в 2D', 'Мобильные и веб', 'Лёгкое 3D', 'Инди 3D', 'Тяжёлое 3D и VR', 'Максимум + AI'],
    aiCeilings: {
      'llm-32b': 'Максимальный (офлайн)',
      'llm-14b': 'Мощный (офлайн)',
      'llm-7b': 'Средний (офлайн)',
      'llm-3b': 'Лёгкий (офлайн)',
      'ai-sentis': 'Только AI в игре',
      cloud: 'Только онлайн'
    },
    strengths: {
      ram_ok: 'Оперативной памяти ({actual} ГБ) хватает с запасом (советуем {req} ГБ).',
      ram_min_ok: 'Оперативной памяти ({actual} ГБ) хватает для базовой работы.',
      vram_ok: 'Памяти видеокарты ({actual} ГБ) достаточно для плавной сцены.',
      gpu_ok: '{actual} уверенно тянет графику этого уровня.',
      cpu_ok: '{actual}-ядерный процессор быстро проверяет C#-код перед запуском.',
      nvme_ok: 'Быстрый NVMe SSD мгновенно открывает проект и собирает игру.',
      rt_ok: 'Поддерживаются реалистичные лучи (Raytracing) на Windows.',
      fp16_ok: 'Видеокарта ускоряет работу AI-помощников и нейросетей.',
      os_desktop: 'Десктопная ОС поддерживает полный Unity Editor и сборку игр.'
    },
    reportTemplate: 'Отчёт ПК для Unity (Can I Run Unity?)\nОценка: {score}/100 (Уровень {grade}) — {verdict}\nОС: {os} | CPU: {cpu} | GPU: {gpu} ({vram} ГБ VRAM)\nRAM: {ram} ГБ | Диск: {disk} | IDE: {ide}\nЛучший выбор: {bestWf} ({bestVer})'
  },

  ko: {
    langName: '한국어',
    metaTitle: 'Unity 6 시스템 요구 사항: 내 PC로 돌아갈까? (3초 무료 테스트)',
    metaDesc: '설치 없이 3초 만에 내 PC가 Unity 6(2D·3D URP·HDRP·VR)를 돌릴 수 있는지 무료로 확인하세요. 브라우저에서 GPU·RAM·CPU를 자동 분석해 0~100 점수와 병목 구간, 업그레이드 방향까지 바로 알려줍니다.',
    metaKeywords: '유니티 사양, unity 6 권장사양, unity pc 호환성, unity urp hdrp 사양, unity vr 사양, 로컬 llm unity, sivochka, figarist',
    navWorkflows: '워크플로',
    navMatrix: '전체 매트릭스',
    navUpgrades: '업그레이드',
    navDoctor: '최적화',
    navGuide: '가이드 & FAQ',
    navHub: 'sivochka.com',
    skipToMain: '본문으로 건너뛰기',
    ariaNav: '섹션 탐색',
    ariaLangMenu: '언어 선택',
    ariaTheme: '테마 전환',
    titleTheme: '다크 / 라이트 모드',
    ariaTelemetry: 'Unity 텔레메트리 요약',
    ariaGrade: '등급',
    ariaPins: '기준 PC 비교 핀',
    ariaFindings: '주요 하드웨어 분석',
    ariaControls: '하드웨어 사양 설정',
    localPill: '100% 로컬 처리',
    heroKicker: 'UNITY 개발자가 만든 검사기 · 100% 로컬',
    heroTitle: 'Unity 6 시스템 요구 사항: 내 PC에서 돌아갈까?',
    heroLead: '내 PC가 2D, 3D, VR, 오프라인 AI 도우미까지 어떤 Unity 게임을 만들 수 있는지 몇 초 만에 확인하세요. 설치가 필요 없습니다.',
    factWebgl: 'WebGL2 & WebGPU',
    factUnity: 'Unity 6 & 2022 LTS',
    factAi: 'Sentis & 로컬 LLM',
    factZero: '개인정보 보호 · 서버 미전송',
    btnDetect: '하드웨어 다시 감지',
    btnBench: '3초 GPU/CPU 스트레스 테스트',
    benchRunning: '테스트 중...',
    benchResult: '테스트 완료: 그래픽 {fps} FPS · CPU {cpu}점',
    presetsLabel: '빠른 기준 프리셋:',
    presetSchool: '학생용 노트북',
    presetSchoolMeta: '8 GB · Intel UHD · SATA',
    presetMac: 'MacBook Air M2',
    presetMacMeta: '8 GB 통합메모리 · Metal',
    presetIndie: '인디 PC',
    presetIndieMeta: '16 GB · RTX 3060 12G',
    presetPro: '고성능 3D PC',
    presetProMeta: '32 GB · RTX 4070 Super',
    specOs: '운영체제',
    specCpu: 'CPU / 스레드',
    specGpu: '그래픽카드 (GPU)',
    specVram: 'VRAM (GB)',
    specRam: '시스템 RAM',
    specDisk: '저장장치',
    specIde: '코드 에디터 (IDE)',
    snapRamLabel: '빠른 RAM:',
    snapVramLabel: '빠른 VRAM:',
    ramCapNote: '브라우저 개인정보 보호로 deviceMemory가 8 GB로 제한됩니다. GPU 등급 기반 {ram} GB 추정 — 필요시 수정하세요:',
    hybridGpuNote: '노트북 하이브리드 그래픽 감지: 브라우저가 내장 그래픽으로 실행 중입니다. 외장 NVIDIA/AMD GPU(예: RTX 3060 Laptop)가 있다면 위 GPU 목록에서 선택하세요. 또는 Windows 설정 → 디스플레이 → 그래픽에서 브라우저를 ‘고성능’으로 설정한 뒤 페이지를 새로 고치세요.',
    hybridGpuBtn: '외장 GPU 선택',
    gpuApproxNote: '브라우저가 정확한 그래픽 카드 모델을 표시하지 않아 가장 가까운 {gpu}(으)로 추정했습니다. 위 GPU 목록에서 정확한 카드를 선택하세요.',
    detectedRaw: '감지된 GPU:',
    scoreTitle: 'Unity 준비 점수',
    verdictLabel: '개발자 실전 판정',
    bestPickLabel: '내 PC에 가장 적합한 구성',
    bestMatchTag: '최적 추천',
    ramBarTitle: '시스템 RAM (Unity + 코드 에디터)',
    vramBarTitle: '그래픽 메모리 (씬 / 조명 / AI)',
    ramUsedLabel: 'OS {os}G + Unity {unity}G + IDE {ide}G',
    ramFreeLabel: '여유 공간 {free} GB',
    vramUsedLabel: 'Unity 에디터 ~2.5 GB',
    vramFreeLabel: '텍스처 및 AI 여유 {free} GB',
    btnCopyLink: 'PC 링크 복사',
    btnCopyReport: '하드웨어 리포트 복사',
    copiedToast: '클립보드에 복사되었습니다!',
    workflowsTitle: '워크플로별 추천 등급',
    workflowsSub: 'Scene View FPS, C# 스크립트 컴파일 속도 및 RAM/VRAM 여유도를 기준으로 평가합니다.',
    matrixTitle: 'Unity 버전, 게임 규모 & AI 전체 보기',
    matrixSub: 'Unity 6 / LTS, 게임 규모별 벤치마크, 모바일/XR 빌드 및 로컬 LLM까지 35개 이상의 항목을 필터링하세요.',
    tabAll: '전체',
    tabGames: '게임 규모',
    tabVersions: 'Unity 버전',
    tabPipelines: '렌더 & 라이트맵',
    tabPackages: '패키지 & XR',
    tabAi: 'AI & 로컬 LLM',
    tabTools: 'IDE & 도구',
    searchPlaceholder: 'Unity 6, HDRP, Sentis, Qwen, Rider 검색...',
    filterAllStatus: '모든 상태',
    statusCanRun: '원활함',
    statusSlow: '보통 (실행 가능)',
    statusTight: '빠듯함 / 주의',
    statusCannot: '권장하지 않음',
    colTarget: 'Unity 대상 / 작업',
    colGrade: '등급',
    colStatus: '상태',
    colPerf: '예상 FPS / 컴파일',
    colNotes: '병목 및 참고사항',
    upgradesTitle: '업그레이드 시뮬레이터',
    upgradesSub: '부품 업그레이드 시 예상 점수 상승폭과 새로 열릴 기능을 확인하세요.',
    upgradeFromTo: '{from} → {to} ({grade} 등급)',
    upgradeDeltaFmt: '+{delta}점',
    upgradeMacNote: 'Apple Silicon은 RAM과 GPU가 통합되어 있어 추후 업그레이드가 불가능합니다. 구매 시 16–24+ GB 통합 메모리를 선택하세요.',
    upgradeLaptopGpuNote: '노트북 GPU는 단독 교체가 어렵습니다. 여유 슬롯이 있다면 RAM(16–32 GB)과 NVMe SSD 업그레이드에 집중하세요.',
    tierShortFmt: '{n}/10 등급',
    tierOnlyFmt: '{n} 등급',
    mobileOsLabel: '모바일 OS',
    doctorTitle: 'Unity Doctor: 이 PC 최적화 팁',
    doctorSub: '현재 하드웨어 병목에 맞춘 실전 Unity Editor 설정 가이드입니다.',
    seoKicker: '엔지니어링 가이드 및 시스템 요구 사양',
    seoTitle: '실제 하드웨어에서의 Unity 6, 렌더 파이프라인, SSD 및 로컬 AI 성능',
    seoLead: 'Can I Run Unity?는 WebGL2/WebGPU 진단과 Unity 6 (6000.x), 2022.3 LTS, PC/iOS/Android 및 WebGL 빌드, OpenXR, 로컬 ONNX/LLM 추론의 실전 요구 사양을 결합합니다.',
    seoCards: [
      {
        title: '1. Built-in vs URP vs HDRP',
        body: 'Built-in과 URP 2D는 Intel UHD나 8 GB RAM의 Apple M1/M2에서도 원활합니다. Shader Graph가 포함된 URP 3D는 4~6 GB VRAM을 권장하며, HDRP 17.x 및 레이트레이싱은 8~12+ GB VRAM과 32 GB RAM이 필요합니다.'
      },
      {
        title: '2. RAM, IDE 및 NVMe SSD가 중요한 이유',
        body: 'Unity 컴파일 속도는 Library/Bee 폴더의 NVMe 랜덤 I/O에 크게 좌우됩니다. Rider(3.6 GB)나 Visual Studio(2.8 GB)를 함께 켜면 8 GB 노트북은 금방 부족해지며 VS Code 사용 시 ~2 GB를 절약할 수 있습니다.'
      },
      {
        title: '3. Sentis, ML-Agents 및 로컬 LLM',
        body: '게임 내 Unity Sentis(ONNX)나 Ollama를 통한 Qwen-Coder 7B~14B 실행 시 Unity 뷰포트와 VRAM을 공유합니다. Unity URP용 ~2.5 GB를 제외한 나머지 VRAM으로 모델 크기를 결정합니다.'
      }
    ],
    seoTableTitle: '작업 유형별 Unity 권장 사양 요약표',
    seoTableCols: ['작업 유형', 'CPU 및 저장장치', 'RAM 및 IDE', 'GPU / VRAM 목표'],
    seoTableRows: [
      ['2D / 모바일 / WebGL', '4+ 스레드 · SATA/NVMe SSD', '8–16 GB · VS Code', '2 GB VRAM / iGPU / M1+'],
      ['3D 인디 (Unity 6 URP)', '6+ 코어 (12T) · NVMe SSD', '16 GB · VS2022 / Rider', '6–8 GB (RTX 3060 / RX 6600)'],
      ['VR / XR (Quest & PICO)', '8 코어 · NVMe SSD', '16–32 GB · Rider', '8–12 GB (RTX 3070 / 4070)'],
      ['HDRP + 로컬 Qwen-Coder 14B', '8–12+ 코어 · PCIe 4.0 NVMe', '32–64 GB · Rider', '12–24 GB (RTX 4070S / 4090)']
    ],
    seoEcoTitle: 'Unity 개발자가 만든 오픈 툴킷',
    seoEcoLead: 'Ihor Sivochka (Figarist)가 Unity 개발자, 게임잼 참가자, 학생들을 위해 제작했습니다:',
    faqTitle: '자주 묻는 질문 (FAQ)',
    footerMade: 'Ihor Sivochka (Figarist) 제작 — Unity 개발자에서 Unity 개발자에게.',
    footerPrivacy: '개인정보 처리방침',
    footerPrivacyUrl: 'https://sivochka.com/ko/privacy/',
    verdicts: {
      S: { title: 'GTA 6급 오픈월드도 거뜬한 최고급 PC', sub: '고화질 3D, VR, 멀티플레이 테스트, 오프라인 AI 도우미까지 끊김 없이 실행됩니다.' },
      A: { title: '서브노티카 / 러스트 / PCVR 개발급', sub: '묵직한 3D, 사실적인 조명, 빠른 라이트 베이크, 90Hz VR 테스트가 쾌적합니다.' },
      B: { title: '리썰 컴퍼니 / 발헤임급 3D 인디 최적', sub: 'Unity 6 기반 3D 인디 게임과 Steam·모바일 빌드에 딱 맞는 균형 잡힌 사양입니다.' },
      C: { title: '할로우 나이트 / 뱀서라이크 2D에 딱', sub: '2D, 픽셀 아트, 모바일, 웹 게임 개발이 매끄럽습니다. 입문용으로 훌륭합니다.' },
      D: { title: '게임잼 & 가벼운 2D 프로토타입 전용', sub: '가벼운 2D 프로젝트와 학습에 적합합니다. Unity와 VS Code만 켜고 작업하세요.' },
      F: { title: '에디터 실행 불가 (문서 열람만 가능)', sub: 'Unity Editor는 데스크톱 OS와 더 넉넉한 메모리가 필요합니다.' }
    },
    wfNames: {
      'wf-2d-mobile': '2D, 모바일 & WebGL',
      'wf-3d-indie': '3D 인디 & 스타일라이즈드',
      'wf-multiplayer': '3D 멀티플레이 & FPS',
      'wf-hdrp': 'AAA 실사 그래픽 (HDRP)',
      'wf-xr': 'VR / XR (Quest & PICO)',
      'wf-ai': 'AI: Sentis, ML-Agents & 로컬 LLM',
      'wf-edu': '학생용 노트북 & 게임잼'
    },
    bottlenecks: {
      os_not_desktop: 'Unity Editor는 Windows, macOS 또는 Linux 데스크톱이 필요합니다.',
      ram_low: 'RAM {actual} GB < 최소 {req} GB (빌드 중 종료 위험).',
      ram_tight: 'RAM {actual} GB < 권장 {req} GB (브라우저 탭을 닫으세요).',
      vram_low: 'VRAM {actual} GB < 최소 {req} GB.',
      vram_tight: 'VRAM {actual} GB < 권장 {req} GB (텍스처 해상도를 낮추세요).',
      cpu_low: 'CPU 성능 부족 (C# 및 IL2CPP 빌드 속도 저하).',
      gpu_low: '원활한 Scene View를 위한 GPU 등급 {req} 미만.',
      hdd_slow: 'HDD는 에셋 임포트와 Domain Reload를 2~4배 느리게 만듭니다.',
      no_rt: '하드웨어 레이트레이싱 코어가 없는 GPU입니다.',
      no_dx12: 'DX12 레이트레이싱은 Windows에서만 지원됩니다.',
      no_fp16: '신경망 추론용 고속 FP16 연산이 부족합니다.',
      rider_8gb: 'JetBrains Rider는 ~3.6 GB RAM을 사용합니다. 8 GB 환경에서는 VS Code를 권장합니다.'
    },
    doctorTipsMap: {
      doc_low_ram_ide: 'Rider/Visual Studio 대신 VS Code / Antigravity를 사용하면 RAM을 ~2 GB 절약할 수 있습니다.',
      doc_enter_play_mode: '"Enter Play Mode Options"(Project Settings → Editor)를 켜서 Domain Reload를 건너뛰세요.',
      doc_hdd_ssd: 'Unity 프로젝트와 Library/ 폴더를 SSD/NVMe로 옮기세요.',
      doc_urp_low_vram: 'HDRP 대신 URP를 사용하고 Quality Settings에서 Texture Mipmap Limit을 Half Res로 설정하세요.',
      doc_asmdef: 'C# 스크립트를 Assembly Definitions(.asmdef)로 분리하여 컴파일 시간을 단축하세요.',
      doc_gpu_lightmapper: 'Lighting 창에서 Progressive GPU Lightmapper를 켜면 라이트 베이킹이 4~8배 빨라집니다.',
      doc_pro_optimal: '최상급 사양입니다! GPU Lightmapper, Multiplayer Play Mode 및 로컬 Qwen-Coder 7B+를 여유롭게 실행할 수 있습니다.'
    },
    faqItems: [
      {
        q: '내 PC 사양 정보가 외부 서버로 전송되나요?',
        a: '아니요. WebGL2/WebGPU 감지, 60ms/3초 스트레스 테스트 및 점수 계산은 모두 브라우저 내에서 100% 로컬로 처리됩니다.'
      },
      {
        q: '실제 RAM이 16 GB 또는 32 GB인데 왜 8 GB로 감지될 수 있나요?',
        a: '브라우저 개인정보 보호 정책으로 navigator.deviceMemory가 최대 8 GB로 제한되기 때문입니다. GPU 등급을 바탕으로 현실적인 RAM을 추정하며 클릭 한 번으로 수정할 수 있습니다.'
      },
      {
        q: 'Unity 6와 Unity 2022.3 LTS의 하드웨어 요구 사양 차이는 무엇인가요?',
        a: 'Unity 6(6000.x)는 Render Graph와 GPU Resident Drawer를 도입하여 NVMe SSD 및 16 GB 이상 RAM에서 성능 이점이 큽니다. 8 GB 내장 그래픽 노트북에서는 Unity 2022.3 LTS(Built-in / URP 2D)가 약간 더 가볍습니다.'
      },
      {
        q: '내장 그래픽 노트북에서도 HDRP를 사용할 수 있나요?',
        a: '권장하지 않습니다. HDRP는 8 GB 이상 VRAM과 16~32 GB RAM이 필요합니다. 노트북이나 인디 3D 개발에는 Scene View FPS가 2~3배 높은 URP를 추천합니다.'
      },
      {
        q: 'Unity + JetBrains Rider 또는 Visual Studio 사용 시 RAM이 얼마나 필요한가요?',
        a: 'OS ~3.5 GB, Unity Editor 2.5~4.5 GB, Rider ~3.6 GB, Visual Studio ~2.8 GB를 사용합니다. 8 GB PC에서는 VS Code(~1 GB)가 안전하며, URP에는 16 GB, HDRP나 Blender 병행에는 32 GB가 이상적입니다.'
      },
      {
        q: 'Unity 속도에서 SSD/NVMe가 왜 그렇게 중요한가요?',
        a: 'Unity 프로젝트의 Assets/ 및 Library/Bee/에는 수천 개의 작은 파일이 있습니다. HDD는 NVMe SSD보다 프로젝트 열기 및 C# Domain Reload가 2~4배 느립니다.'
      },
      {
        q: 'Unity와 로컬 AI 코딩 모델(Ollama / Qwen-Coder)을 동시에 돌릴 수 있나요?',
        a: '네! Unity URP 뷰포트용 ~2.5 GB VRAM을 제외하고 3B(~2.5 GB)는 6~8 GB GPU, 7B~8B(~5.5 GB)는 8~12 GB GPU, 14B(~9.5 GB)는 RTX 3060 12GB / RTX 4070 Super 또는 24~32 GB Apple Silicon에서 원활합니다.'
      },
      {
        q: 'Apple Silicon(M1, M2, M3, M4) Mac에서 Unity 성능은 어떤가요?',
        a: '단일 코어 속도와 Metal 통합 메모리 덕분에 2D, 모바일 빌드 및 URP 3D가 매우 빠릅니다. 단, 8 GB 모델은 IL2CPP 빌드 시 여유가 부족하므로 16~24+ GB 통합 메모리를 권장합니다.'
      },
      {
        q: 'VR / XR(Meta Quest Link & PICO SDK) 개발에는 어떤 사양이 필요한가요?',
        a: '스탠드얼론 APK 빌드는 일반 노트북에서도 가능하지만, 에디터에서 Link/PCVR로 실시간 테스트하려면 72~90 Hz 스테레오 FPS, 16+ GB RAM, RTX 3060/4060(6~8+ GB VRAM) 이상이 필요합니다.'
      },
      {
        q: 'Unity & C# 학습을 시작할 때 멘토 리포트를 어떻게 활용하나요?',
        a: '상단 카드의 "하드웨어 리포트 복사" 버튼을 누르면 OS, CPU, GPU, RAM, 점수 및 추천 Unity 버전 요약을 복사할 수 있습니다.'
      },
      {
        q: 'Unity 6의 최소 시스템 요구 사양은 무엇인가요?',
        a: '공식 요구 사양은 Unity가 직접 공개하므로 Unity 문서를 확인하세요. 이 검사기는 자체 기준을 사용합니다. Unity 6.7 LTS는 RAM 8GB, VRAM 2GB, GPU 등급 3/10 이상을 요구하고, 쾌적한 Scene View를 위해 RAM 16GB, VRAM 6GB, GPU 등급 6을 권장합니다.'
      },
      {
        q: 'Unity를 배우려면 게이밍 PC가 꼭 필요한가요?',
        a: '2D 프로젝트라면 필요하지 않습니다. 이 검사기에서 2D 및 학교/입문용 작업은 RAM 8GB, VRAM 1GB, 보급형 GPU만 요구하므로 일반 학교용 노트북으로도 충분히 시작할 수 있습니다. 고사양 3D, HDRP, VR, 로컬 AI에서는 더 강한 하드웨어가 중요합니다.'
      }
    ],
    reqSummary: {
      title: 'Unity 6 시스템 요구 사항 요약',
      official: 'Unity 6.7 LTS 공식 최소 사양: Windows 10 21H1 이상(x64) 또는 Arm용 Windows 11, macOS Ventura 13 이상, Ubuntu 24.04 또는 26.04; DirectX 10 이상, Metal 또는 Vulkan을 지원하는 GPU.',
      twoD: '2D·모바일: RAM {minRam}GB(권장 {recRam}GB), VRAM {minVram}~{recVram}GB.',
      urp: 'URP 3D: RAM {minRam}~{recRam}GB, VRAM {minVram}~{recVram}GB, SSD.',
      hdrp: 'HDRP: RAM {minRam}~{recRam}GB, VRAM {minVram}~{recVram}GB.',
      diskLabel: '디스크 용량',
      disk: '(Windows): 에디터만 약 {editorRound}GB, Android와 WebGL 포함 시 약 {mobileWebRound}GB.',
      docsBefore: '전체 공식 목록은 ',
      docsLabel: 'Unity 6 문서',
      docsAfter: '에서 볼 수 있습니다. 아래 검사는 내 PC를 이 수치와 비교합니다.',
      docsUrl: 'https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements'
    },
    sizeSection: {
      title: 'Unity 6 용량은 얼마나 될까?',
      lead: 'Windows에서 Unity 6 에디터만 설치하면 디스크 용량을 약 {editorRound}GB, Android와 WebGL 모듈까지 설치하면 약 {mobileWebRound}GB 차지합니다. 에디터 다운로드 용량은 {editorDl}GB입니다.',
      caption: 'Windows x64용 Unity {version}(6.7 LTS). 1GB = 10억 바이트. 출처: Unity 릴리스 데이터, 확인일 {date}',
      cols: ['구성 요소', '다운로드', '디스크'],
      unit: 'GB',
      rows: {
        editor: 'Unity 에디터',
        android: 'Android(SDK, NDK, JDK 포함)',
        webgl: 'WebGL',
        ios: 'iOS',
        il2cpp: 'Windows IL2CPP'
      },
      total: '전체 합계',
      notes: [
        'macOS(Apple Silicon): 에디터 다운로드 {macDl}GB, 디스크 {macDisk}GB.',
        'Windows에서 다른 버전의 에디터만 설치할 때: 6.6은 {v66}GB, 6.3 LTS는 {v63}GB, 6.0은 {v60}GB.',
        '직접 측정한 결과: Mac에서 Android와 WebGL을 포함한 Unity 6.6은 {measured}GB였고, Unity 데이터 기준으로는 {listed}GB입니다.',
        '프로젝트에는 추가 공간이 필요합니다. 직접 측정한 실제 Unity 6 프로젝트 6개에서 Library 폴더만 {libMin}~{libMax}GB를 차지했습니다.'
      ]
    },
    reqSection: {
      title: 'Unity 시스템 요구 사양',
      intro: '내 PC에서 Unity가 돌아갈까요? 이 검사기는 2D와 학교 수업용 프로젝트부터 HDRP, VR, 로컬 AI까지 Unity 작업 유형 7가지를 기준으로 하드웨어를 평가합니다. 아래 표는 도구가 실제로 사용하는 데이터에서 그대로 생성됩니다.',
      caption: '작업 유형별 최소 / 권장 사양입니다. CPU와 GPU는 도구가 사용하는 1~10 등급입니다.',
      cols: [
        '작업 유형',
        'RAM (최소 / 권장)',
        'VRAM (최소 / 권장)',
        'CPU 등급',
        'GPU 등급',
        '빠른 SSD'
      ],
      ssdYes: 'NVMe 권장',
      ssdNo: '필수 아님',
      notes: [
        '그래픽 API와 GPU: 검사기는 WebGL2와, 지원되는 경우 WebGPU로 그래픽카드를 읽습니다. 일부 항목에는 필수 조건이 있습니다. 하드웨어 레이 트레이싱은 RT 지원 GPU와 DirectX 12(Windows 전용)가 필요하고, Sentis는 FP16을 지원하지 않는 GPU를 경고합니다.',
        'CPU: 1~10 등급으로 표시됩니다 (등급: 코어 수, {cpuTiers}).',
        'GPU: 1등급은 소프트웨어 렌더러, 10등급은 플래그십 RTX 카드입니다. VRAM은 GPU 등급과 별도로 평가됩니다.',
        'RAM과 디스크: RAM 예산에는 운영체제와 코드 에디터가 포함되므로 Rider는 VS Code보다 여유 메모리가 더 필요합니다. 하드디스크(HDD)는 NVMe를 권장하는 항목의 점수를 낮춥니다.',
        '휴대폰, 태블릿, ChromeOS에서는 Unity 에디터를 실행할 수 없으며, 검사기는 이를 \'실행 불가\'로 표시합니다.'
      ],
      howTitle: '검사 방식',
      howBody: [
        '검사는 브라우저 안에서 로컬로 실행됩니다. 페이지가 열리면 WebGL2(가능하면 WebGPU)에서 그래픽카드 이름을, 브라우저에서 CPU 스레드 수와 보고된 메모리 용량을 읽고, 내장 하드웨어 표와 대조해 Unity 작업 유형별 점수를 바로 계산합니다.',
        '하드웨어 정보는 업로드되지 않습니다. 브라우저는 보고되는 메모리를 8GB로 제한하므로 도구가 그래픽카드를 기준으로 RAM을 추정하며, RAM, VRAM, 저장장치, 에디터는 직접 수정할 수 있습니다. 선택 사항인 3초 스트레스 테스트도 전부 내 기기에서만 실행됩니다.',
        '이 페이지는 익명 방문 및 클릭 통계에 GoatCounter를 사용하며, 감지된 하드웨어 정보는 여기에 포함되지 않습니다.'
      ],
      learnTitle: 'Unity 배우기: 게이밍 PC가 꼭 필요할까요?',
      learnBody: [
        '2D 프로젝트라면 보통 필요하지 않습니다. 이 검사기에서 2D 및 학교/입문용 작업은 기준이 가장 낮아 RAM {ram}GB, VRAM {vram}GB, GPU {gpu}등급부터 가능하며 NVMe도 필수가 아닙니다. Unity와 C#을 배우는 아이도 일반 학교용 노트북이나 오래된 PC에서 시작할 수 있습니다.',
        '고사양 3D, HDRP, VR, 로컬 AI에서는 더 강한 하드웨어가 중요해집니다. 먼저 검사를 실행한 뒤 결과에 맞는 프로젝트를 고르세요.',
        '학부모와 학습자는 1:1 Unity 수업에서 Unity 버전과 첫 프로젝트를 고르는 도움을 받을 수 있습니다.'
      ],
    },
    overallKicker: '내 PC의 UNITY 준비 상태',
    kpiMilestone: '가능한 수준',
    kpiTargets: '실행 가능 항목',
    kpiTargetsFmt: '{ok} / {total}',
    kpiBottleneck: '부족한 부품',
    kpiAiCeiling: 'PC 로컬 AI',
    kpiNone: '없음',
    pinYou: '내 PC',
    waveTitle: '부품 밸런스',
    findingsLabel: '주요 진단',
    whatWorks: '원활한 항목',
    whatsBlocking: '제한 사항',
    showDetails: '세부 정보',
    hideDetails: '접기',
    noBlockers: '이 작업에 대한 하드웨어 제한이 없습니다.',
    noStrengths: '이 OS에서는 Unity 에디터를 실행할 수 없습니다.',
    pillarCpu: 'CPU',
    pillarGpu: 'GPU',
    pillarVram: 'VRAM',
    pillarRam: 'RAM',
    pillarDisk: 'SSD',
    metricScene: '씬',
    metricReload: '코드 반영',
    metricGrade: '등급',
    findingWebgpuOk: '최신 브라우저 그래픽 활성',
    findingWebgpuNo: '기본 브라우저 그래픽 활성',
    findingRamCap: '브라우저가 정확한 RAM 숨김 · ~{ram} GB 추정',
    findingRamOk: '{ram} GB RAM · 여유 공간 {free} GB',
    findingRamLow: '{ram} GB RAM · Unity + 에디터 여유 부족',
    findingGpuRt: '{gpu} · 고사양 3D, 레이트레이싱 및 AI 지원',
    findingGpuNoRt: '{gpu} ({vram} GB) · 2D 및 일반 3D에 적합',
    findingGpuIgpu: '{gpu} ({vram} GB) · 2D 및 가벼운 프로젝트에만 적합',
    findingDiskHdd: 'HDD는 프로젝트 열기와 실행 속도를 늦춤',
    heroVerdicts: {
      S: '거뜬합니다.',
      A: '매우 원활.',
      B: '대체로 가능.',
      C: '2D 및 가벼운 3D.',
      D: '2D 전용.',
      F: '아직 불가.'
    },
    milestoneLabels: {
      '2d': '2D 게임',
      mobile: '2D & 모바일',
      urp: '가벼운 3D',
      urp_pro: '인디 3D',
      hdrp_vr: '고사양 3D & VR',
      rt_ai: '최고 사양: 3D, VR, AI'
    },
    milestoneTicks: ['2D 시작', '모바일/웹', '가벼운 3D', '인디 3D', '고사양 3D/VR', '최고 사양 + AI'],
    aiCeilings: {
      'llm-32b': '최고급 (오프라인)',
      'llm-14b': '고성능 (오프라인)',
      'llm-7b': '중간 (오프라인)',
      'llm-3b': '가벼움 (오프라인)',
      'ai-sentis': '게임 내 AI만',
      cloud: '온라인 전용'
    },
    strengths: {
      ram_ok: '시스템 RAM({actual} GB)이 권장 사양({req} GB) 이상입니다.',
      ram_min_ok: '시스템 RAM({actual} GB)이 최소 기준을 충족합니다.',
      vram_ok: '그래픽 메모리({actual} GB)가 부드러운 씬 미리보기에 충분합니다.',
      gpu_ok: '{actual} 성능이 이 작업에 충분합니다.',
      cpu_ok: '{actual}코어급 CPU로 실행 전 C# 코드를 빠르게 확인합니다.',
      nvme_ok: '빠른 NVMe SSD로 프로젝트 열기와 빌드가 빠릅니다.',
      rt_ok: 'Windows에서 하드웨어 레이트레이싱을 지원합니다.',
      fp16_ok: '그래픽카드가 AI 기능을 가속합니다.',
      os_desktop: '데스크톱 OS에서 전체 Unity 에디터와 빌드를 지원합니다.'
    },
    reportTemplate: 'Can I Run Unity? 하드웨어 리포트\n점수: {score}/100 ({grade} 등급) — {verdict}\nOS: {os} | CPU: {cpu} | GPU: {gpu} ({vram} GB VRAM)\nRAM: {ram} GB | 저장장치: {disk} | IDE: {ide}\n최적 워크플로: {bestWf} ({bestVer})'
  },

  pl: {
    langName: 'Polski',
    metaTitle: 'Wymagania Unity 6: czy Twój PC je udźwignie? (Test w 3s)',
    metaDesc: 'Sprawdź w 3 sekundy, czy Twój PC obsłuży Unity 6 (2D, 3D URP, HDRP, VR). Darmowy test GPU/RAM/CPU w przeglądarce z oceną 0-100 i analizą wąskich gardeł.',
    metaKeywords: 'czy pojdzie unity, wymagania unity 6, test pc unity, unity urp hdrp wymagania, unity vr wymagania, unity sentis gpu, lokalny llm unity rider, figarist, sivochka',
    navWorkflows: 'Scenariusze',
    navMatrix: 'Macierz',
    navUpgrades: 'Ulepszenia',
    navDoctor: 'Optymalizacja',
    navGuide: 'Poradnik i FAQ',
    navHub: 'sivochka.com',
    skipToMain: 'Przejdź do głównej treści',
    ariaNav: 'Nawigacja po sekcjach',
    ariaLangMenu: 'Wybierz język',
    ariaTheme: 'Przełącz motyw',
    titleTheme: 'Motyw ciemny / jasny',
    ariaTelemetry: 'Podsumowanie telemetrii Unity',
    ariaGrade: 'Ocena',
    ariaPins: 'Porównanie z zestawami referencyjnymi',
    ariaFindings: 'Kluczowe wnioski o sprzęcie',
    ariaControls: 'Kontrolki specyfikacji sprzętu',
    localPill: '100% LOKALNIE',
    heroKicker: 'OD DEWA UNITY DLA DEWÓW UNITY · 100% W PRZEGLĄDARCE',
    heroTitle: 'Wymagania Unity 6: czy Twój PC da radę?',
    heroLead: 'Sprawdź w sekundy, jakie gry w Unity zbuduje Twój komputer: 2D, 3D, VR czy lokalny asystent AI do kodu. Bez instalacji.',
    factWebgl: 'WebGL2 i WebGPU',
    factUnity: 'Unity 6 i 2022 LTS',
    factAi: 'Sentis i Local LLM',
    factZero: 'Prywatnie · W przeglądarce',
    btnDetect: 'Wykryj ponownie PC',
    btnBench: 'Test GPU/CPU (3 s)',
    benchRunning: 'Trwa test wydajności...',
    benchResult: 'Test zakończony: Grafika {fps} FPS · CPU {cpu} pkt',
    presetsLabel: 'Szybkie zestawy referencyjne:',
    presetSchool: 'Laptop szkolny',
    presetSchoolMeta: '8 GB · Intel UHD · SATA',
    presetMac: 'MacBook Air M2',
    presetMacMeta: '8 GB pamięci zunifikowanej · Metal',
    presetIndie: 'PC Indie Dev',
    presetIndieMeta: '16 GB · RTX 3060 12G',
    presetPro: 'PC Pro 3D',
    presetProMeta: '32 GB · RTX 4070 Super',
    specOs: 'System operacyjny',
    specCpu: 'Procesor / Wątki',
    specGpu: 'Karta graficzna (GPU)',
    specVram: 'VRAM (GB)',
    specRam: 'Pamięć RAM',
    specDisk: 'Dysk',
    specIde: 'Edytor kodu (IDE)',
    snapRamLabel: 'Szybki RAM:',
    snapVramLabel: 'Szybki VRAM:',
    ramCapNote: 'Prywatność przeglądarki ogranicza deviceMemory do 8 GB. Oszacowano {ram} GB na podstawie GPU — popraw w razie potrzeby:',
    hybridGpuNote: 'Wykryto hybrydową grafikę laptopa: przeglądarka działa na zintegrowanym GPU. Jeśli masz dedykowaną kartę NVIDIA/AMD (np. RTX 3060 Laptop), wybierz ją w polu GPU powyżej. Albo w Windows: Ustawienia → Ekran → Grafika ustaw przeglądarce „Wysoka wydajność” i odśwież stronę.',
    hybridGpuBtn: 'Wybierz dedykowane GPU',
    gpuApproxNote: 'Przeglądarka nie pokazuje dokładnego modelu karty graficznej, więc wybraliśmy zbliżony: {gpu}. Wybierz swoją dokładną kartę w polu GPU powyżej.',
    detectedRaw: 'Wykryte GPU:',
    scoreTitle: 'Wynik gotowości Unity',
    verdictLabel: 'Werdykt deweloperski',
    bestPickLabel: 'Najlepszy wybór dla Twojego PC',
    bestMatchTag: 'NAJLEPSZY WYBÓR',
    ramBarTitle: 'RAM systemu (Unity + edytor kodu)',
    vramBarTitle: 'Pamięć VRAM (Scena / Oświetlenie / AI)',
    ramUsedLabel: 'OS {os}G + Unity {unity}G + IDE {ide}G',
    ramFreeLabel: '{free} GB wolnego zapasu',
    vramUsedLabel: 'Edytor Unity ~2.5 GB',
    vramFreeLabel: '{free} GB wolne na tekstury i AI',
    btnCopyLink: 'Kopiuj link do PC',
    btnCopyReport: 'Kopiuj raport sprzętu',
    copiedToast: 'Skopiowano do schowka!',
    workflowsTitle: 'Najlepszy wybór według scenariusza Unity',
    workflowsSub: 'Oceniono pod kątem FPS w Scene View, szybkości rekompilacji C# oraz zapasu RAM/VRAM.',
    matrixTitle: 'Wszystkie wersje Unity, skale gier i AI',
    matrixSub: 'Filtruj 35+ celów Unity 6 / LTS, benchmarków skali gier, buildów mobilnych/XR i lokalnych modeli LLM.',
    tabAll: 'Wszystkie',
    tabGames: 'Skala gry',
    tabVersions: 'Wersje Unity',
    tabPipelines: 'Render i Lightmap',
    tabPackages: 'Pakiety i XR',
    tabAi: 'AI i Local LLM',
    tabTools: 'IDE i narzędzia',
    searchPlaceholder: 'Szukaj Unity 6, HDRP, Sentis, Qwen, Rider...',
    filterAllStatus: 'Wszystkie statusy',
    statusCanRun: 'Działa świetnie',
    statusSlow: 'Działa (umiarkowanie)',
    statusTight: 'Na styk / Ograniczenia',
    statusCannot: 'Niezalecane',
    colTarget: 'Cel Unity / Obciążenie',
    colGrade: 'Ocena',
    colStatus: 'Status',
    colPerf: 'Szac. Scena / Kompilacja',
    colNotes: 'Wąskie gardła i uwagi',
    upgradesTitle: 'Co jeśli ulepszę sprzęt?',
    upgradesSub: 'Symulowany wzrost wyniku i nowo odblokowane możliwości Unity.',
    upgradeFromTo: '{from} → {to} (Ocena {grade})',
    upgradeDeltaFmt: '+{delta} pkt',
    upgradeMacNote: 'Pamięć RAM i GPU w Apple Silicon są zunifikowane i nie podlegają rozbudowie — przy zakupie Maca wybierz 16–24+ GB Unified Memory.',
    upgradeLaptopGpuNote: 'Karty graficznej w laptopie nie wymienisz osobno — skup się na rozbudowie RAM (16–32 GB) i dysku NVMe SSD, jeśli laptop ma wolne sloty.',
    tierShortFmt: 'Poziom {n}/10',
    tierOnlyFmt: 'Poziom {n}',
    mobileOsLabel: 'Mobilny OS',
    doctorTitle: 'Unity Doctor: przyspiesz ten PC',
    doctorSub: 'Konkretne ustawienia Edytora dopasowane do obecnych wąskich gardeł sprzętu.',
    seoKicker: 'PORADNIK INŻYNIERSKI I WYMAGANIA SYSTEMOWE',
    seoTitle: 'Jak Unity 6, potoki renderowania, dysk i lokalne AI skalują się na realnym sprzęcie',
    seoLead: 'Can I Run Unity? łączy sondowanie WebGL2/WebGPU z praktycznymi progami obserwowanymi w Unity 6 (6000.x), 2022.3 LTS, buildach PC/iOS/Android i WebGL, goglach OpenXR oraz lokalnej inferencji ONNX/LLM.',
    seoCards: [
      {
        title: '1. Built-in vs URP vs HDRP',
        body: 'Built-in i URP 2D działają płynnie nawet na Intel UHD lub Apple M1/M2 z 8 GB RAM. URP 3D z Shader Graph i Volumetric Fog celuje w 4–6 GB VRAM, natomiast HDRP 17.x + sprzętowy Raytracing wymaga 8–12+ GB VRAM i 32 GB RAM.'
      },
      {
        title: '2. Dlaczego RAM, IDE i NVMe SSD mają znaczenie',
        body: 'W Unity czas kompilacji zależy mocno od losowych operacji I/O na NVMe dla Library/Bee i Assembly Definitions. Uruchomienie Ridera (3,6 GB) lub Visual Studio (2,8 GB) obok Edytora łatwo zapełnia laptopy 8 GB — przejście na VS Code oszczędza ~2 GB.'
      },
      {
        title: '3. Sentis, ML-Agents i lokalne LLM',
        body: 'Uruchamianie Unity Sentis (ONNX) w grze lub Qwen-Coder 7B–14B lokalnie przez Ollama przy otwartym Unity współdzieli pamięć VRAM. Zarezerwuj ~2,5 GB VRAM dla widoku Unity URP przed oszacowaniem zapasu na model.'
      }
    ],
    seoTableTitle: 'Referencyjna macierz sprzętu według obciążenia Unity',
    seoTableCols: ['Obciążenie', 'CPU i dysk', 'RAM i IDE', 'Docelowe GPU / VRAM'],
    seoTableRows: [
      ['2D / Mobile / WebGL', '4+ wątki · SATA/NVMe SSD', '8–16 GB · VS Code', '2 GB VRAM / iGPU / M1+'],
      ['3D Indie (Unity 6 URP)', '6+ rdzeni (12T) · NVMe SSD', '16 GB · VS2022 / Rider', '6–8 GB (RTX 3060 / RX 6600)'],
      ['VR / XR (Quest i PICO)', '8 rdzeni · NVMe SSD', '16–32 GB · Rider', '8–12 GB (RTX 3070 / 4070)'],
      ['HDRP + lokalny Qwen-Coder 14B', '8–12+ rdzeni · PCIe 4.0 NVMe', '32–64 GB · Rider', '12–24 GB (RTX 4070S / 4090)']
    ],
    seoEcoTitle: 'Stworzone przez dewelopera Unity',
    seoEcoLead: 'Projekt Ihora Sivochki (Figarist) jako część otwartego zestawu narzędzi dla twórców Unity, uczestników game jamów i uczniów:',
    faqTitle: 'Najczęściej zadawane pytania (FAQ)',
    footerMade: 'Stworzone przez Ihora Sivochkę (Figarist) — od dewa Unity dla dewa Unity.',
    footerPrivacy: 'Polityka prywatności',
    footerPrivacyUrl: 'https://sivochka.com/privacy/',
    verdicts: {
      S: { title: 'Gotowy na światy skali GTA 6', sub: 'Sprzęt z najwyższej półki: realistyczne 3D, VR, testy multiplayer i lokalny asystent AI bez zacięć.' },
      A: { title: 'Gotowy na Subnautica / Rust / PCVR', sub: 'Radzi sobie z ciężkim 3D, realistycznym oświetleniem, szybkim wypalaniem światła i płynnym VR 90 Hz.' },
      B: { title: 'Złoty środek dla Lethal Company / Valheim', sub: 'Świetna maszyna do gier indie 3D: Unity 6, nowoczesne efekty oraz buildy na Steam lub mobile.' },
      C: { title: 'Stworzony do Hollow Knight / Vampire Survivors', sub: 'Płynne 2D, pixel art, WebGL i gry mobilne. Świetny punkt startowy.' },
      D: { title: 'Tylko Game Jamy i prototypy 2D', sub: 'Trzymaj lekki zestaw: projekty 2D, VS Code i zamknij zbędne karty w przeglądarce.' },
      F: { title: 'Edytor tu nie ruszy (tylko dokumentacja)', sub: 'Edytor Unity wymaga desktopowego systemu z większą ilością RAM i pamięci graficznej.' }
    },
    wfNames: {
      'wf-2d-mobile': '2D, Mobile i WebGL',
      'wf-3d-indie': '3D Indie i Stylizowane',
      'wf-multiplayer': '3D Multiplayer i FPS',
      'wf-hdrp': 'AAA Fotorealizm (HDRP)',
      'wf-xr': 'VR / XR (Quest i PICO)',
      'wf-ai': 'AI: Sentis, ML-Agents i Local LLM',
      'wf-edu': 'Laptop szkolny i Game Jamy'
    },
    bottlenecks: {
      os_not_desktop: 'Edytor Unity wymaga systemu Windows, macOS lub Linux desktop.',
      ram_low: 'RAM {actual} GB < {req} GB minimum (ryzyko błędu OOM).',
      ram_tight: 'RAM {actual} GB < {req} GB zalecane (zamknij karty przeglądarki).',
      vram_low: 'VRAM {actual} GB < {req} GB minimum.',
      vram_tight: 'VRAM {actual} GB < {req} GB zalecane (obniż mipmapy tekstur).',
      cpu_low: 'Wątki CPU poniżej poziomu {req} (wolniejsze buildy C# i IL2CPP).',
      gpu_low: 'Poziom GPU poniżej {req} dla płynnego Scene View.',
      hdd_slow: 'Dysk HDD spowalnia import Library i Domain Reload 2–4×.',
      no_rt: 'GPU nie ma sprzętowych rdzeni Raytracing.',
      no_dx12: 'Sprzętowy Raytracing DX12 wymaga systemu Windows.',
      no_fp16: 'GPU nie ma szybkich obliczeń FP16 dla sieci neuronowych.',
      rider_8gb: 'JetBrains Rider zużywa ~3,6 GB RAM; VS Code jest bezpieczniejszy przy 8 GB.'
    },
    doctorTipsMap: {
      doc_low_ram_ide: 'Przełącz się z Ridera/Visual Studio na VS Code / Antigravity, aby oszczędzić ~2 GB RAM obok Unity.',
      doc_enter_play_mode: 'Włącz „Enter Play Mode Options” (Project Settings → Editor), aby pominąć Domain Reload i testować 5× szybciej.',
      doc_hdd_ssd: 'Przenieś projekt Unity i folder Library/ na dysk SSD/NVMe — HDD mocno spowalnia import zasobów.',
      doc_urp_low_vram: 'Użyj URP zamiast HDRP i ustaw Quality → Texture Mipmap Limit na Half Res dla płynnego podglądu.',
      doc_asmdef: 'Podziel skrypty C# na Assembly Definitions (.asmdef), aby Unity rekompilowało tylko zmienione moduły.',
      doc_gpu_lightmapper: 'Zmień Lighting → Lightmapper na „Progressive GPU”, aby wypalać światło 4–8× szybciej na GPU.',
      doc_pro_optimal: 'Twój sprzęt jest optymalny! Możesz włączyć Progressive GPU Lightmapper, Multiplayer Play Mode i lokalny Qwen-Coder 7B+ obok Unity.'
    },
    faqItems: [
      {
        q: 'Czy Can I Run Unity? wysyła specyfikację mojego sprzętu na zewnętrzny serwer?',
        a: 'Nie. Sondowanie WebGL2/WebGPU, 60ms/3s testy CPU i shaderów oraz obliczanie kompatybilności działają w 100% lokalnie w pamięci przeglądarki.'
      },
      {
        q: 'Dlaczego autodetekcja czasem pokazuje 8 GB RAM na PC z 16 lub 32 GB?',
        a: 'Aby chronić przed fingerprintingiem, Chrome, Edge i Brave ograniczają navigator.deviceMemory do 8 GB. Gdy zgłoszone jest 8 GB przy GPU średniej lub wysokiej klasy (np. RTX 3060 lub RTX 4070 Super), narzędzie szacuje realny RAM i pozwala go skorygować jednym kliknięciem.'
      },
      {
        q: 'Jaka jest różnica w wymaganiach między Unity 6 a Unity 2022.3 LTS?',
        a: 'Unity 6 (6000.x) wprowadza Render Graph w URP/HDRP, GPU Resident Drawer oraz nowsze kompilatory shaderów, które wyraźnie korzystają z dysku NVMe SSD i 16+ GB RAM. Na laptopach 8 GB ze zintegrowaną grafiką Unity 2022.3 LTS z Built-in lub URP 2D pozostaje nieco lżejsze.'
      },
      {
        q: 'Czy mogę używać HDRP na zintegrowanym GPU lub laptopie z 8 GB RAM?',
        a: 'Niezalecane. HDRP wymaga Shader Model 5.0+, wysokiej przepustowości VRAM (zalecane 8+ GB dedykowanego VRAM) oraz 16–32 GB RAM. Dla laptopów i gier indie 3D potok URP daje świetną grafikę przy 2–3× wyższym FPS w Scene View.'
      },
      {
        q: 'Ile RAM naprawdę potrzebuję do Unity + JetBrains Rider lub Visual Studio?',
        a: 'Windows/macOS zajmuje ~3,5 GB, Edytor Unity 2,5–4,5 GB, Rider ~3,6 GB, a Visual Studio ~2,8 GB. Na komputerze 8 GB edytor VS Code (~1 GB) zostawia kluczowy zapas; 16 GB jest wygodne dla URP, a 32 GB idealne do HDRP, Multiplayer Play Mode lub Blender + Unity.'
      },
      {
        q: 'Dlaczego dysk SSD vs HDD tak mocno wpływa na szybkość Edytora Unity?',
        a: 'Projekty Unity zawierają tysiące małych plików w Assets/ i Library/Bee/. Dysk HDD powoduje 2–4× wolniejsze otwieranie projektu, rozwiązywanie pakietów i przeładowania domeny C# w porównaniu z NVMe M.2 SSD.'
      },
      {
        q: 'Czy mogę uruchamiać lokalny model AI do kodu (Ollama / Qwen-Coder) obok Edytora Unity?',
        a: 'Tak! Zarezerwuj ~2,5 GB VRAM dla widoku Unity URP. Model 3B Q4_K_M (~2,5 GB VRAM) mieści się na GPU 6–8 GB, 7B–8B (~5,5 GB VRAM) działa komfortowo na GPU 8–12 GB, a 14B (~9,5 GB VRAM) błyszczy na kartach 12–16+ GB jak RTX 3060 12GB / RTX 4070 Super lub 24–32 GB Apple Silicon.'
      },
      {
        q: 'Jak dobrze Apple Silicon (M1, M2, M3, M4) radzi sobie z Unity?',
        a: 'Bardzo dobrze w 2D, buildach iOS/Android i URP 3D dzięki szybkim rdzeniom jednowątkowym i zunifikowanej pamięci Metal. MacBooki 8 GB nadal jednak przytykają się przy buildach IL2CPP lub z Riderem (zdecydowanie zalecane 16–24+ GB Unified Memory), a raytracing DX12 jest dostępny tylko na Windows.'
      },
      {
        q: 'Jakie są wymagania do tworzenia gier VR / XR (Meta Quest Link i PICO SDK)?',
        a: 'Samodzielne pliki Android APK dla Quest/PICO zbudujesz na średnim laptopie, ale testowanie na żywo w Edytorze Unity przez Quest Link / PCVR wymaga wysokiego klatkażu stereo (72–90 Hz), 16+ GB RAM oraz co najmniej GPU klasy RTX 3060 / 4060 z 6–8+ GB VRAM.'
      },
      {
        q: 'Jak wykorzystać raport sprzętu, gdy chcę zacząć naukę Unity i C#?',
        a: 'Kliknij „Kopiuj raport sprzętu” w karcie telemetrii, aby skopiować przejrzyste podsumowanie OS, CPU, GPU, RAM, wyniku oraz idealnej wersji startowej Unity.'
      },
      {
        q: 'Jakie są minimalne wymagania systemowe Unity 6?',
        a: 'Unity publikuje własne oficjalne wymagania w dokumentacji. Ten test używa własnych progów: dla Unity 6.7 LTS oczekuje co najmniej 8 GB RAM, 2 GB VRAM i GPU poziomu 3 z 10, a do płynnego Scene View zaleca 16 GB RAM, 6 GB VRAM i GPU poziomu 6.'
      },
      {
        q: 'Czy do nauki Unity potrzebny jest komputer gamingowy?',
        a: 'Do projektów 2D — nie. W tym teście scenariusze 2D oraz Szkolny / Startowy wymagają tylko 8 GB RAM, 1 GB VRAM i podstawowego GPU, więc zwykły laptop szkolny w zupełności wystarczy. Mocniejszy sprzęt ma znaczenie przy ciężkim 3D, HDRP, VR i lokalnym AI.'
      }
    ],
    reqSummary: {
      title: 'Wymagania Unity 6 w skrócie',
      official: 'Oficjalne minimum dla Unity 6.7 LTS: Windows 10 21H1+ (x64) lub Windows 11 na Arm, macOS Ventura 13+, Ubuntu 24.04 lub 26.04; karta graficzna z DirectX 10+, Metal lub Vulkan.',
      twoD: '2D i gry mobilne: {minRam} GB RAM (zalecane {recRam} GB), {minVram}-{recVram} GB VRAM.',
      urp: '3D na URP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM, SSD.',
      hdrp: 'HDRP: {minRam}-{recRam} GB RAM, {minVram}-{recVram} GB VRAM.',
      diskLabel: 'Miejsce na dysku',
      disk: ' w Windows: około {editorRound} GB na edytor, około {mobileWebRound} GB razem z Androidem i WebGL.',
      docsBefore: 'Pełna oficjalna lista jest w ',
      docsLabel: 'dokumentacji Unity 6',
      docsAfter: '. Test poniżej porównuje Twój PC z tymi liczbami.',
      docsUrl: 'https://docs.unity.com/en-us/engine/6000.7/manual/get-started/install-and-upgrade/getting-started-installing-unity/system-requirements'
    },
    sizeSection: {
      title: 'Ile zajmuje Unity 6',
      lead: 'W systemie Windows sam edytor Unity 6 zajmuje około {editorRound} GB na dysku, a z modułami Android i WebGL około {mobileWebRound} GB. Edytor do pobrania ma {editorDl} GB.',
      caption: 'Unity {version} (6.7 LTS) dla Windows x64. 1 GB = 1 mld bajtów. Źródło: dane wydań Unity, sprawdzono {date}',
      cols: ['Składnik', 'Pobieranie', 'Na dysku'],
      unit: 'GB',
      rows: {
        editor: 'Edytor Unity',
        android: 'Android (razem z SDK, NDK, JDK)',
        webgl: 'WebGL',
        ios: 'iOS',
        il2cpp: 'Windows IL2CPP'
      },
      total: 'Wszystko razem',
      notes: [
        'macOS na Apple Silicon: edytor to {macDl} GB do pobrania i {macDisk} GB na dysku.',
        'Sam edytor na Windows, inne wersje. 6.6: {v66} GB; 6.3 LTS: {v63} GB; 6.0: {v60} GB.',
        'Nasz własny pomiar: Unity 6.6 z Androidem i WebGL zajęło {measured} GB na Macu; według danych Unity powinno być {listed} GB.',
        'Projekty potrzebują dodatkowego miejsca. W sześciu prawdziwych projektach Unity 6, które zmierzyliśmy, sam folder Library zajmował od {libMin} do {libMax} GB.'
      ]
    },
    reqSection: {
      title: 'Wymagania systemowe Unity',
      intro: 'Czy Twój PC obsłuży Unity? Narzędzie ocenia sprzęt w siedmiu scenariuszach Unity — od projektów 2D i szkolnych po HDRP, VR i lokalne AI. Poniższa tabela powstaje z tych samych danych, których używa kalkulator.',
      caption: 'Minimum / zalecane dla scenariusza. CPU i GPU to poziomy narzędzia od 1 do 10.',
      cols: [
        'Scenariusz',
        'RAM (min / zal)',
        'VRAM (min / zal)',
        'Poziom CPU',
        'Poziom GPU',
        'Szybki SSD'
      ],
      ssdYes: 'Zalecany NVMe',
      ssdNo: 'Niewymagany',
      notes: [
        'API graficzne i GPU: narzędzie odczytuje kartę graficzną przez WebGL2 i, jeśli dostępne, WebGPU. Część celów ma twarde warunki: sprzętowy raytracing wymaga GPU z RT i DirectX 12 (tylko Windows), a Sentis oznacza karty bez wsparcia FP16.',
        'CPU: pokazane jako poziom od 1 do 10 (poziom: rdzenie, {cpuTiers}).',
        'GPU: poziom 1 to renderer programowy, a poziom 10 to flagowa karta RTX. VRAM jest oceniany niezależnie od poziomu GPU.',
        'RAM i dysk: budżet RAM uwzględnia system i edytor kodu, więc Rider wymaga więcej zapasu niż VS Code. Dysk talerzowy (HDD) obniża ocenę dla celów preferujących NVMe.',
        'Telefony, tablety i ChromeOS nie uruchomią Edytora Unity — narzędzie oznacza je jako „niezalecane”.'
      ],
      howTitle: 'Jak działa sprawdzanie',
      howBody: [
        'Test działa lokalnie w przeglądarce. Po wczytaniu odczytuje nazwę karty graficznej z WebGL2 (oraz WebGPU, jeśli jest dostępne), liczbę wątków CPU i pamięć zgłaszaną przez przeglądarkę, dopasowuje je do wbudowanej tabeli sprzętu i na bieżąco ocenia każdy scenariusz Unity.',
        'Dane Twojego sprzętu nie są nigdzie wysyłane. Przeglądarki ograniczają zgłaszaną pamięć do 8 GB, dlatego narzędzie szacuje RAM na podstawie GPU i pozwala ręcznie skorygować RAM, VRAM, dysk oraz edytor. Opcjonalny 3-sekundowy test obciążenia również wykonuje się w całości na Twoim urządzeniu.',
        'Strona używa GoatCounter do anonimowych statystyk odwiedzin i kliknięć; wykryty sprzęt nie jest w nich zawarty.'
      ],
      learnTitle: 'Nauka Unity: czy potrzebujesz komputera gamingowego?',
      learnBody: [
        'Do projektów 2D zazwyczaj nie. W tym teście scenariusze 2D i Szkolny / Startowy mają najniższy próg: od {ram} GB RAM, {vram} GB VRAM i GPU poziomu {gpu}, bez wymogu dysku NVMe. Uczeń zaczynający z Unity i C# może śmiało korzystać ze zwykłego laptopa szkolnego lub starszego PC.',
        'Mocniejszy sprzęt zaczyna mieć znaczenie przy ciężkim 3D, HDRP, VR i lokalnym AI. Najpierw wykonaj test, a potem dobierz projekt do wyniku.',
        'Rodzice i uczniowie mogą uzyskać pomoc w wyborze wersji Unity i pierwszego projektu podczas indywidualnych lekcji Unity.'
      ]
    },
    overallKicker: 'GOTOWOŚĆ TWOJEGO PC DO UNITY',
    kpiMilestone: 'Maks. poziom',
    kpiTargets: 'Gotowe scenariusze',
    kpiTargetsFmt: '{ok} z {total}',
    kpiBottleneck: 'Słaby punkt',
    kpiAiCeiling: 'Lokalny asystent AI',
    kpiNone: 'Brak',
    pinYou: 'TY',
    waveTitle: 'Balans podzespołów',
    findingsLabel: 'KLUCZOWE WNIOSKI',
    whatWorks: 'CO DZIAŁA',
    whatsBlocking: 'CO BLOKUJE',
    showDetails: 'Pokaż szczegóły',
    hideDetails: 'Ukryj szczegóły',
    noBlockers: 'Brak ograniczeń sprzętowych dla tego scenariusza.',
    noStrengths: 'Desktopowy Edytor Unity nie jest obsługiwany na tym systemie.',
    pillarCpu: 'CPU',
    pillarGpu: 'GPU',
    pillarVram: 'VRAM',
    pillarRam: 'RAM',
    pillarDisk: 'SSD',
    metricScene: 'Scena',
    metricReload: 'Przeład. kodu',
    metricGrade: 'Ocena',
    findingWebgpuOk: 'Nowoczesna grafika przeglądarki aktywna',
    findingWebgpuNo: 'Podstawowa grafika przeglądarki aktywna',
    findingRamCap: 'Przeglądarka ukrywa dokładny RAM · szac. ~{ram} GB',
    findingRamOk: '{ram} GB RAM · {free} GB wolnego zapasu',
    findingRamLow: '{ram} GB RAM · ciasny zapas dla Unity + IDE',
    findingGpuRt: '{gpu} · gotowe na ciężkie 3D, raytracing i AI',
    findingGpuNoRt: '{gpu} ({vram} GB) · dobre do 2D i standardowego 3D',
    findingGpuIgpu: '{gpu} ({vram} GB) · odpowiednie tylko do 2D i lekkich projektów',
    findingDiskHdd: 'Dysk HDD spowalnia wczytywanie projektu i tryb Play',
    heroVerdicts: {
      S: 'Bez wysiłku.',
      A: 'Płynnie.',
      B: 'Bez problemu.',
      C: '2D i lekkie 3D.',
      D: 'Tylko 2D.',
      F: 'Jeszcze nie.'
    },
    milestoneLabels: {
      '2d': 'Gry 2D',
      mobile: '2D i Mobile',
      urp: 'Lekkie 3D',
      urp_pro: 'Indie 3D',
      hdrp_vr: 'Ciężkie 3D i VR',
      rt_ai: 'Maks: 3D, VR, AI'
    },
    milestoneTicks: ['Start 2D', 'Mobile/Web', 'Lekkie 3D', 'Indie 3D', 'Ciężkie 3D/VR', 'Maks + AI'],
    aiCeilings: {
      'llm-32b': 'Maks (Offline)',
      'llm-14b': 'Mocny (Offline)',
      'llm-7b': 'Średni (Offline)',
      'llm-3b': 'Lekki (Offline)',
      'ai-sentis': 'AI w grze',
      cloud: 'Tylko chmura'
    },
    strengths: {
      ram_ok: 'Pamięć RAM ({actual} GB) spełnia lub przewyższa zalecane {req} GB.',
      ram_min_ok: 'Pamięć RAM ({actual} GB) spełnia minimalne wymaganie.',
      vram_ok: 'Pamięć VRAM ({actual} GB) pokrywa {req} GB dla płynnego podglądu sceny.',
      gpu_ok: '{actual} spełnia zalecany poziom grafiki.',
      cpu_ok: 'Procesor klasy {actual}-rdzeniowej szybko kompiluje kod C# przed Play.',
      nvme_ok: 'NVMe SSD przyspiesza wczytywanie projektu i buildy.',
      rt_ok: 'Obsługa sprzętowego Raytracingu + DirectX 12.',
      fp16_ok: 'Karta graficzna przyspiesza funkcje AI.',
      os_desktop: 'Desktopowy OS obsługuje pełny Edytor Unity i natywne buildy.'
    },
    reportTemplate: 'Can I Run Unity? Raport sprzętu\nWynik: {score}/100 (Ocena {grade}) — {verdict}\nOS: {os} | CPU: {cpu} | GPU: {gpu} ({vram} GB VRAM)\nRAM: {ram} GB | Dysk: {disk} | IDE: {ide}\nNajlepszy wybór: {bestWf} ({bestVer})'
  }
};
