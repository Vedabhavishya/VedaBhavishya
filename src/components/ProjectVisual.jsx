import { motion } from 'framer-motion';

function CardioVisionVisual({ compact }) {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="CardioVision rPPG waveform and facial sensing visual"
    >
      <defs>
        <linearGradient id="cv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b0c16" />
          <stop offset="55%" stopColor="#121024" />
          <stop offset="100%" stopColor="#090c17" />
        </linearGradient>
        <linearGradient id="cv-wave" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.25" />
          <stop offset="45%" stopColor="#a78bfa" />
          <stop offset="75%" stopColor="#c4b5fd" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient id="cv-glow" cx="30%" cy="48%" r="45%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <pattern id="cv-grid" width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="url(#cv-bg)" />
      <rect width="640" height="360" fill="url(#cv-grid)" />
      <rect width="640" height="360" fill="url(#cv-glow)" />

      {/* Optical facial ROI mesh silhouette */}
      <g transform="translate(110, 62)" opacity="0.92">
        {/* Outer scan frame */}
        <path d="M12 36V12H36M148 12H172V36M172 198V222H148M36 222H12V198" fill="none" stroke="#a78bfa" strokeWidth="1.5" strokeOpacity="0.65" />
        {/* Face contour wireframe */}
        <path
          d="M92 26C52 26 30 62 32 106C34 150 56 194 92 204C128 194 150 150 152 106C154 62 132 26 92 26Z"
          fill="rgba(139,92,246,0.06)"
          stroke="#c4b5fd"
          strokeWidth="1.25"
          strokeOpacity="0.55"
        />
        {/* ROI cheek/forehead highlight zones */}
        <rect x="64" y="48" width="56" height="24" rx="5" fill="rgba(139,92,246,0.16)" stroke="#a78bfa" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="64" cy="126" rx="18" ry="12" fill="rgba(96,165,250,0.14)" stroke="#60a5fa" strokeWidth="1" strokeDasharray="3 3" />
        <ellipse cx="120" cy="126" rx="18" ry="12" fill="rgba(96,165,250,0.14)" stroke="#60a5fa" strokeWidth="1" strokeDasharray="3 3" />
        {/* Geometric landmark lines */}
        <g stroke="rgba(196,181,253,0.28)" strokeWidth="0.9">
          <line x1="92" y1="26" x2="92" y2="204" />
          <line x1="34" y1="100" x2="150" y2="100" />
          <line x1="64" y1="126" x2="92" y2="162" />
          <line x1="120" y1="126" x2="92" y2="162" />
          <line x1="64" y1="60" x2="64" y2="126" />
          <line x1="120" y1="60" x2="120" y2="126" />
        </g>
        {/* Landmark nodes */}
        {[
          [92, 26], [64, 60], [120, 60], [64, 100], [120, 100],
          [64, 126], [120, 126], [92, 162], [92, 204], [48, 100], [136, 100],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="2.6" fill={idx % 2 === 0 ? '#c4b5fd' : '#60a5fa'} />
        ))}
        {/* Horizontal optical scan beam */}
        {!compact && (
          <motion.line
            x1="16"
            x2="168"
            stroke="#a78bfa"
            strokeWidth="1.5"
            strokeOpacity="0.6"
            initial={{ y1: 30, y2: 30 }}
            animate={{ y1: [30, 205, 30], y2: [30, 205, 30] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
      </g>

      {/* Connector lines to waveform */}
      <path d="M282 122 C315 122, 315 180, 340 180" fill="none" stroke="rgba(167,139,250,0.35)" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d="M282 188 C312 188, 318 180, 340 180" fill="none" stroke="rgba(96,165,250,0.35)" strokeWidth="1.2" strokeDasharray="4 4" />

      {/* Right side signal panel */}
      <g transform="translate(335, 92)">
        <rect width="248" height="176" rx="14" fill="rgba(13,14,24,0.78)" stroke="rgba(255,255,255,0.1)" />
        <text x="16" y="26" fill="#a1a1b5" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1.6">RPPG OPTICAL SIGNAL</text>
        <circle cx="226" cy="22" r="4" fill="#a78bfa" />
        {/* Baseline */}
        <line x1="16" y1="98" x2="232" y2="98" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        {/* rPPG PPG Waveform */}
        <motion.path
          d="M16 98 L40 98 L52 90 L62 106 L74 52 L84 128 L94 82 L106 98 L130 98 L142 90 L152 105 L164 48 L174 126 L184 82 L196 98 L232 98"
          fill="none"
          stroke="url(#cv-wave)"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0.7, opacity: 0.85 }}
          animate={{ pathLength: [0.7, 1, 0.7], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Secondary subtle harmonic wave */}
        <path
          d="M16 142 Q40 128, 64 142 T112 142 T160 142 T208 142 T232 142"
          fill="none"
          stroke="rgba(96,165,250,0.45)"
          strokeWidth="1.4"
        />
        {/* Bottom signal indicator bars (abstract, no fake metrics) */}
        <g transform="translate(16, 154)">
          <rect width="48" height="4" rx="2" fill="rgba(167,139,250,0.45)" />
          <rect x="56" width="32" height="4" rx="2" fill="rgba(96,165,250,0.35)" />
          <rect x="96" width="60" height="4" rx="2" fill="rgba(255,255,255,0.12)" />
        </g>
      </g>
    </svg>
  );
}

function EcommerceVisual() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Multi-Tenant E-Commerce Platform architecture visual"
    >
      <defs>
        <linearGradient id="ec-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#090a14" />
          <stop offset="50%" stopColor="#101122" />
          <stop offset="100%" stopColor="#090c18" />
        </linearGradient>
        <linearGradient id="ec-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="rgba(28,30,48,0.9)" />
          <stop offset="100%" stopColor="rgba(14,15,26,0.92)" />
        </linearGradient>
        <radialGradient id="ec-glow" cx="50%" cy="42%" r="50%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.2" />
          <stop offset="65%" stopColor="#8b5cf6" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#08080d" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="url(#ec-bg)" />
      <rect width="640" height="360" fill="url(#ec-glow)" />

      {/* Connecting architecture lines */}
      <g strokeWidth="1.4" fill="none">
        <path d="M168 175 L168 242" stroke="rgba(167,139,250,0.45)" strokeDasharray="4 4" />
        <path d="M320 156 L320 242" stroke="rgba(196,181,253,0.75)" />
        <path d="M472 175 L472 242" stroke="rgba(96,165,250,0.45)" strokeDasharray="4 4" />
        <path d="M168 242 H472" stroke="rgba(255,255,255,0.08)" />
      </g>

      {/* Tenant Storefront A (left) */}
      <g transform="translate(86, 82)">
        <rect width="164" height="104" rx="12" fill="url(#ec-card)" stroke="rgba(167,139,250,0.32)" />
        <rect x="12" y="12" width="140" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
        <circle cx="20" cy="17" r="2.2" fill="#a78bfa" />
        <rect x="12" y="32" width="64" height="40" rx="6" fill="rgba(139,92,246,0.22)" />
        <rect x="84" y="32" width="68" height="17" rx="4" fill="rgba(255,255,255,0.09)" />
        <rect x="84" y="55" width="48" height="17" rx="4" fill="rgba(96,165,250,0.2)" />
        <rect x="12" y="80" width="90" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
        <rect x="112" y="80" width="40" height="8" rx="4" fill="rgba(167,139,250,0.4)" />
      </g>

      {/* Tenant Storefront B (center elevated) */}
      <motion.g
        transform="translate(230, 56)"
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect width="180" height="114" rx="14" fill="url(#ec-card)" stroke="rgba(196,181,253,0.55)" strokeWidth="1.4" />
        <rect x="14" y="12" width="152" height="12" rx="6" fill="rgba(255,255,255,0.08)" />
        <circle cx="23" cy="18" r="2.5" fill="#c4b5fd" />
        <circle cx="33" cy="18" r="2.5" fill="#60a5fa" />
        <rect x="14" y="34" width="152" height="32" rx="7" fill="rgba(139,92,246,0.2)" />
        <rect x="24" y="44" width="70" height="12" rx="4" fill="rgba(237,233,254,0.45)" />
        <rect x="14" y="76" width="46" height="24" rx="5" fill="rgba(255,255,255,0.07)" />
        <rect x="67" y="76" width="46" height="24" rx="5" fill="rgba(255,255,255,0.07)" />
        <rect x="120" y="76" width="46" height="24" rx="5" fill="rgba(96,165,250,0.25)" />
      </motion.g>

      {/* Tenant Storefront C (right) */}
      <g transform="translate(390, 82)">
        <rect width="164" height="104" rx="12" fill="url(#ec-card)" stroke="rgba(96,165,250,0.34)" />
        <rect x="12" y="12" width="140" height="10" rx="5" fill="rgba(255,255,255,0.06)" />
        <circle cx="20" cy="17" r="2.2" fill="#60a5fa" />
        <rect x="12" y="32" width="42" height="40" rx="6" fill="rgba(96,165,250,0.2)" />
        <rect x="61" y="32" width="42" height="40" rx="6" fill="rgba(139,92,246,0.18)" />
        <rect x="110" y="32" width="42" height="40" rx="6" fill="rgba(255,255,255,0.08)" />
        <rect x="12" y="80" width="72" height="8" rx="4" fill="rgba(255,255,255,0.08)" />
        <rect x="94" y="80" width="58" height="8" rx="4" fill="rgba(96,165,250,0.38)" />
      </g>

      {/* Isolated SQLite Database Nodes */}
      {[
        { cx: 168, label: 'DB A', stroke: '#a78bfa' },
        { cx: 320, label: 'DB B', stroke: '#c4b5fd' },
        { cx: 472, label: 'DB C', stroke: '#60a5fa' },
      ].map(({ cx, label, stroke }) => (
        <g key={label} transform={`translate(${cx - 38}, 238)`}>
          <rect width="76" height="54" rx="12" fill="rgba(15,17,29,0.92)" stroke={stroke} strokeOpacity="0.45" />
          <ellipse cx="38" cy="16" rx="22" ry="7" fill="rgba(139,92,246,0.15)" stroke={stroke} strokeWidth="1.2" />
          <path d="M16 16 V32 C16 36 26 39 38 39 C50 39 60 36 60 32 V16" fill="none" stroke={stroke} strokeWidth="1.2" strokeOpacity="0.8" />
          <text x="38" y="49" textAnchor="middle" fill="#a1a1b5" fontSize="8.5" fontFamily="Inter, sans-serif" letterSpacing="1.2">{label}</text>
        </g>
      ))}
    </svg>
  );
}

function EyeSpyVisual() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="EyeSpy computer vision eye detection visual"
    >
      <defs>
        <linearGradient id="es-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#090a13" />
          <stop offset="50%" stopColor="#120f24" />
          <stop offset="100%" stopColor="#080c16" />
        </linearGradient>
        <radialGradient id="es-iris" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0c0e1d" />
          <stop offset="48%" stopColor="#5b21b6" stopOpacity="0.7" />
          <stop offset="80%" stopColor="#60a5fa" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <pattern id="es-grid" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.06)" />
        </pattern>
      </defs>

      <rect width="640" height="360" fill="url(#es-bg)" />
      <rect width="640" height="360" fill="url(#es-grid)" />

      {/* Precision YOLOv8 detection box */}
      <g transform="translate(150, 62)">
        <rect x="0" y="0" width="340" height="236" rx="14" fill="rgba(139,92,246,0.04)" stroke="rgba(167,139,250,0.22)" strokeDasharray="6 6" />
        {/* Corner brackets */}
        <path d="M0 30V10C0 4.5 4.5 0 10 0H30" fill="none" stroke="#c4b5fd" strokeWidth="2.4" />
        <path d="M310 0H330C335.5 0 340 4.5 340 10V30" fill="none" stroke="#c4b5fd" strokeWidth="2.4" />
        <path d="M340 206V226C340 231.5 335.5 236 330 236H310" fill="none" stroke="#60a5fa" strokeWidth="2.4" />
        <path d="M30 236H10C4.5 236 0 231.5 0 226V206" fill="none" stroke="#60a5fa" strokeWidth="2.4" />

        {/* Small label pill */}
        <rect x="12" y="-13" width="106" height="22" rx="6" fill="#151329" stroke="rgba(167,139,250,0.4)" />
        <circle cx="24" cy="-2" r="3" fill="#a78bfa" />
        <text x="34" y="2" fill="#ddd6fe" fontSize="9.5" fontFamily="Inter, sans-serif" letterSpacing="1.2">EYE ROI</text>

        {/* Crosshair */}
        <line x1="170" y1="24" x2="170" y2="212" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />
        <line x1="28" y1="118" x2="312" y2="118" stroke="rgba(255,255,255,0.07)" strokeWidth="1" />

        {/* Geometric almond eye outline */}
        <path
          d="M44 118 C92 52, 248 52, 296 118 C248 184, 92 184, 44 118 Z"
          fill="rgba(17,18,34,0.65)"
          stroke="rgba(196,181,253,0.65)"
          strokeWidth="1.6"
        />

        {/* Rotating aperture rings */}
        <circle cx="170" cy="118" r="56" fill="url(#es-iris)" />
        <motion.circle
          cx="170"
          cy="118"
          r="54"
          fill="none"
          stroke="rgba(167,139,250,0.5)"
          strokeWidth="1.2"
          strokeDasharray="10 8"
          animate={{ rotate: 360 }}
          style={{ originX: '170px', originY: '118px' }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        />
        <circle cx="170" cy="118" r="34" fill="none" stroke="rgba(96,165,250,0.65)" strokeWidth="1.4" />
        <circle cx="170" cy="118" r="16" fill="#090a14" stroke="#c4b5fd" strokeWidth="1.6" />
        <circle cx="163" cy="111" r="4" fill="rgba(237,233,254,0.65)" />

        {/* MediaPipe landmark points along eyelids */}
        {[
          [44, 118], [94, 79], [140, 69], [170, 66], [200, 69], [246, 79],
          [296, 118], [246, 157], [200, 167], [170, 170], [140, 167], [94, 157],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill={i % 2 === 0 ? '#c4b5fd' : '#60a5fa'} />
        ))}
      </g>
    </svg>
  );
}

function PrognosAIVisual() {
  return (
    <svg
      viewBox="0 0 640 360"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="PrognosAI turbofan engine predictive maintenance visual"
    >
      <defs>
        <linearGradient id="pr-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#080a14" />
          <stop offset="55%" stopColor="#0e1021" />
          <stop offset="100%" stopColor="#120d22" />
        </linearGradient>
        <linearGradient id="pr-curve" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="55%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#c4b5fd" />
        </linearGradient>
        <linearGradient id="pr-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="pr-glow" cx="28%" cy="50%" r="42%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#080a14" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="360" fill="url(#pr-bg)" />
      <rect width="640" height="360" fill="url(#pr-glow)" />

      {/* Left: minimal wireframe turbine rotor */}
      <g transform="translate(172, 180)">
        <circle r="86" fill="rgba(15,17,32,0.55)" stroke="rgba(96,165,250,0.35)" strokeWidth="1.4" />
        <circle r="68" fill="none" stroke="rgba(167,139,250,0.28)" strokeWidth="1" strokeDasharray="5 5" />
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <path
              key={i}
              d="M0 -18 C12 -32, 10 -58, 0 -76 C-6 -58, -8 -34, 0 -18 Z"
              fill={i % 2 === 0 ? 'rgba(96,165,250,0.18)' : 'rgba(167,139,250,0.18)'}
              stroke={i % 2 === 0 ? 'rgba(96,165,250,0.55)' : 'rgba(196,181,253,0.45)'}
              strokeWidth="1"
              transform={`rotate(${i * 30})`}
            />
          ))}
        </motion.g>
        <circle r="20" fill="#0d0f1d" stroke="#c4b5fd" strokeWidth="1.5" />
        <circle r="7" fill="#60a5fa" fillOpacity="0.7" />
      </g>

      {/* Right: BiLSTM Time-series RUL degradation curve panel */}
      <g transform="translate(292, 76)">
        <rect width="292" height="208" rx="14" fill="rgba(13,14,25,0.8)" stroke="rgba(255,255,255,0.1)" />
        <text x="18" y="26" fill="#a1a1b5" fontSize="10" fontFamily="Inter, sans-serif" letterSpacing="1.6">RUL SEQUENCE TREND</text>
        <circle cx="270" cy="22" r="3.5" fill="#60a5fa" />

        {/* Horizontal guide lines */}
        {[64, 104, 144, 174].map((gy) => (
          <line key={gy} x1="18" y1={gy} x2="274" y2={gy} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        ))}

        {/* Shaded confidence band area */}
        <path
          d="M18 68 C78 72, 128 96, 178 130 C216 154, 246 168, 274 174 L274 186 L18 186 Z"
          fill="url(#pr-area)"
        />
        {/* Secondary sensor trace */}
        <path
          d="M18 92 C66 86, 114 114, 162 124 C210 134, 242 158, 274 166"
          fill="none"
          stroke="rgba(96,165,250,0.38)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        {/* Primary BiLSTM trend */}
        <motion.path
          d="M18 68 C78 72, 128 96, 178 130 C216 154, 246 168, 274 174"
          fill="none"
          stroke="url(#pr-curve)"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0.75 }}
          animate={{ pathLength: [0.75, 1, 0.75] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Focus nodes along curve */}
        <circle cx="178" cy="130" r="5" fill="#0d0e19" stroke="#c4b5fd" strokeWidth="2" />
        <circle cx="274" cy="174" r="4" fill="#a78bfa" />
      </g>
    </svg>
  );
}

export default function ProjectVisual({ type, image, alt, compact = false }) {
  if (image) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
      />
    );
  }

  switch (type) {
    case 'cardiovision':
      return <CardioVisionVisual compact={compact} />;
    case 'ecommerce':
      return <EcommerceVisual />;
    case 'eyespy':
      return <EyeSpyVisual />;
    case 'prognosai':
      return <PrognosAIVisual />;
    default:
      return <CardioVisionVisual compact={compact} />;
  }
}
