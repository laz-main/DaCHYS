// DaCHYS Animated SVG Pets & Category Icons
window.Mascots = {
  chyron(size = 32) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="mascot-svg">
      <circle cx="32" cy="32" r="28" fill="#9BE468"/>
      <g class="pet-gaze">
        <g class="pet-blink">
          <rect x="19" y="20" width="8.5" height="17" rx="4.25" fill="#050505"/>
          <rect x="20.3" y="21.8" width="4.2" height="8.5" rx="2.1" fill="#F3F4F6"/>
          <rect x="36.5" y="20" width="8.5" height="17" rx="4.25" fill="#050505"/>
          <rect x="37.8" y="22.2" width="4.2" height="8.5" rx="2.1" fill="#F3F4F6"/>
        </g>
      </g>
      <path d="M17.5 21.5Q22.5 18 28.5 22.2" stroke="#050505" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M35.5 19.2Q40.8 23.5 46 19.5" stroke="#050505" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M21.5 45Q32 50.5 42.5 45" stroke="#050505" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    </svg>`;
  },

  stealth(size = 152) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 160 160" class="mascot-float">
      <defs>
        <radialGradient id="stealthFur" cx="0.45" cy="0.35" r="0.65">
          <stop offset="0" stop-color="#FDE047"/>
          <stop offset="1" stop-color="#F59E0B"/>
        </radialGradient>
      </defs>
      <ellipse cx="52" cy="36" rx="12" ry="24" transform="rotate(-15 52 36)" fill="#D97706" class="pet-ear-left"/>
      <ellipse cx="108" cy="36" rx="12" ry="24" transform="rotate(15 108 36)" fill="#D97706" class="pet-ear-right"/>
      <rect x="44" y="52" width="72" height="84" rx="36" fill="url(#stealthFur)"/>
      <ellipse cx="80" cy="104" rx="24" ry="26" fill="#FEF3C7"/>
      <g class="pet-mask-bounce">
        <rect x="46" y="64" width="68" height="20" rx="10" fill="#1E1B4B"/>
        <g class="pet-gaze">
          <circle cx="65" cy="74" r="5" fill="#FFFFFF"/>
          <circle cx="95" cy="74" r="5" fill="#FFFFFF"/>
          <circle cx="66" cy="74" r="2.5" fill="#1E1B4B"/>
          <circle cx="96" cy="74" r="2.5" fill="#1E1B4B"/>
        </g>
      </g>
      <ellipse cx="42" cy="96" rx="10" ry="16" transform="rotate(20 42 96)" fill="#F59E0B"/>
      <ellipse cx="118" cy="96" rx="10" ry="16" transform="rotate(-20 118 96)" fill="#F59E0B"/>
    </svg>`;
  },

  corgi(size = 164) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
      <defs>
        <linearGradient id="corgiCoat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FBBF24"/>
          <stop offset="1" stop-color="#D97706"/>
        </linearGradient>
        <linearGradient id="corgiBelly" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFFFFF"/>
          <stop offset="1" stop-color="#FEF3C7"/>
        </linearGradient>
      </defs>
      <g class="pet-ear-left">
        <path d="M52 56L38 20L72 42Z" fill="#D97706" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>
        <path d="M53 50L44 27L66 42Z" fill="#FDE68A"/>
      </g>
      <g class="pet-ear-right">
        <path d="M128 56L142 20L108 42Z" fill="#D97706" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>
        <path d="M127 50L136 27L114 42Z" fill="#FDE68A"/>
      </g>
      <rect x="46" y="42" width="88" height="106" rx="44" fill="url(#corgiCoat)"/>
      <path d="M64 86C64 70 116 70 116 86L112 142C112 148 68 148 68 142Z" fill="url(#corgiBelly)"/>
      <path d="M84 44L96 44L93 74L87 74Z" fill="#FFFFFF"/>
      <g class="pet-blink">
        <circle cx="71" cy="64" r="5.5" fill="#1F2937"/>
        <circle cx="109" cy="64" r="5.5" fill="#1F2937"/>
        <circle cx="73" cy="62" r="2" fill="#FFFFFF"/>
        <circle cx="111" cy="62" r="2" fill="#FFFFFF"/>
      </g>
      <ellipse cx="90" cy="76" rx="8" ry="6" fill="#1F2937"/>
      <path d="M58 92Q90 102 122 92" stroke="#EF4444" stroke-width="7" stroke-linecap="round" fill="none"/>
      <circle cx="96" cy="102" r="7" fill="#FACC15" stroke="#CA8A04" stroke-width="1.5" class="pet-twinkle"/>
      <rect x="64" y="138" width="18" height="16" rx="8" fill="#F59E0B"/>
      <rect x="98" y="138" width="18" height="16" rx="8" fill="#F59E0B"/>
    </svg>`;
  },

  unicorn(size = 164) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
      <defs>
        <linearGradient id="uniBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#FFFFFF"/>
          <stop offset="1" stop-color="#F3E8FF"/>
        </linearGradient>
        <linearGradient id="goldHorn" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FDE047"/>
          <stop offset="1" stop-color="#D97706"/>
        </linearGradient>
      </defs>
      <polygon points="90,14 81,46 99,46" fill="url(#goldHorn)" class="pet-horn-glow"/>
      <ellipse cx="68" cy="46" rx="7" ry="12" transform="rotate(-20 68 46)" fill="#FFFFFF" class="pet-ear-left"/>
      <ellipse cx="112" cy="46" rx="7" ry="12" transform="rotate(20 112 46)" fill="#FFFFFF" class="pet-ear-right"/>
      <ellipse cx="112" cy="46" rx="4" ry="8" transform="rotate(20 112 46)" fill="#F9A8D4" class="pet-ear-right"/>
      <rect x="52" y="42" width="76" height="106" rx="38" fill="url(#uniBody)"/>
      <ellipse cx="86" cy="78" rx="22" ry="15" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
      <g class="pet-blink">
        <circle cx="76" cy="58" r="4.5" fill="#1F2937"/>
        <circle cx="102" cy="58" r="4.5" fill="#1F2937"/>
        <circle cx="77" cy="57" r="1.5" fill="#FFFFFF"/>
        <circle cx="103" cy="57" r="1.5" fill="#FFFFFF"/>
      </g>
      <circle cx="79" cy="77" r="2.5" fill="#CBD5E1"/>
      <circle cx="93" cy="77" r="2.5" fill="#CBD5E1"/>
      <ellipse cx="48" cy="108" rx="9" ry="22" transform="rotate(12 48 108)" fill="#FFFFFF"/>
      <path d="M41 122Q46 132 53 123Z" fill="#F472B6"/>
      <ellipse cx="132" cy="108" rx="9" ry="22" transform="rotate(-12 132 108)" fill="#FFFFFF"/>
      <path d="M127 123Q134 132 139 122Z" fill="#F472B6"/>
      <rect x="64" y="140" width="18" height="14" rx="7" fill="#F472B6"/>
      <rect x="98" y="140" width="18" height="14" rx="7" fill="#F472B6"/>
    </svg>`;
  },

  categoryMascot(categoryId, size = 160) {
    const map = {
      category_001: () => `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
        <path d="M66 52V40C66 26 76 16 90 16C104 16 114 26 114 40V52" stroke="#9A3412" stroke-width="9" fill="none" stroke-linecap="round"/>
        <rect x="42" y="46" width="96" height="112" rx="30" fill="#FB923C"/>
        <rect x="56" y="70" width="68" height="34" rx="14" fill="#FFEDD5"/>
        <path d="M62 76H118" stroke="#C2410C" stroke-width="5" stroke-linecap="round"/>
        <g class="pet-blink"><circle cx="70" cy="98" r="5" fill="#1F2937"/><circle cx="110" cy="98" r="5" fill="#1F2937"/></g>
        <path d="M76 116Q90 128 104 116" stroke="#7C2D12" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="90" cy="142" r="7" fill="#FFE066" class="pet-twinkle"/>
      </svg>`,
      category_002: () => `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
        <path d="M40 78C40 42 140 42 140 78Z" fill="#F59E0B"/>
        <rect x="34" y="80" width="112" height="14" rx="7" fill="#22C55E"/>
        <rect x="38" y="96" width="104" height="18" rx="9" fill="#78350F"/>
        <path d="M42 116H138C138 134 42 134 42 116Z" fill="#F59E0B"/>
        <g class="pet-blink"><circle cx="76" cy="68" r="5" fill="#1F2937"/><circle cx="104" cy="68" r="5" fill="#1F2937"/></g>
        <path d="M84 72Q90 78 96 72" stroke="#1F2937" stroke-width="3" fill="none" stroke-linecap="round"/>
      </svg>`,
      category_003: () => this.corgi(size),
      category_004: () => `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
        <circle cx="90" cy="96" r="52" fill="#38BDF8" stroke="#BAE6FD" stroke-width="4"/>
        <path d="M58 74Q78 64 88 84T68 116Z" fill="#4ADE80"/>
        <path d="M102 88Q128 84 122 116T96 130Z" fill="#4ADE80"/>
        <path d="M90 26C72 26 58 40 58 56C58 78 90 102 90 102C90 102 122 78 122 56C122 40 108 26 90 26Z" fill="#F43F5E" class="pet-mask-bounce"/>
        <circle cx="90" cy="56" r="11" fill="#FFFFFF" class="pet-mask-bounce"/>
      </svg>`,
      category_007: () => `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
        <path d="M72 108L90 150L108 108Z" fill="#F97316" class="pet-flame"/>
        <path d="M80 116L90 138L100 116Z" fill="#FDE047" class="pet-flame"/>
        <path d="M64 86L36 112L62 112Z" fill="#3B82F6"/>
        <path d="M116 86L144 112L118 112Z" fill="#3B82F6"/>
        <path d="M90 14C112 34 122 66 116 108H64C58 66 68 34 90 14Z" fill="#F8FAFC" stroke="#BFDBFE" stroke-width="4"/>
        <circle cx="90" cy="62" r="16" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>
        <circle cx="90" cy="62" r="7" fill="#E0F2FE"/>
      </svg>`,
      category_009: () => `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
        <line x1="90" y1="24" x2="90" y2="48" stroke="#FDE047" stroke-width="6" stroke-linecap="round"/>
        <circle cx="90" cy="22" r="9" fill="#FDE047" class="pet-twinkle"/>
        <rect x="44" y="48" width="92" height="78" rx="24" fill="#F8FAFC"/>
        <rect x="56" y="62" width="68" height="36" rx="14" fill="#1E1B4B"/>
        <g class="pet-blink"><circle cx="76" cy="80" r="7" fill="#38BDF8"/><circle cx="104" cy="80" r="7" fill="#38BDF8"/></g>
        <rect x="72" y="108" width="36" height="7" rx="3.5" fill="#94A3B8"/>
      </svg>`,
      category_011: () => `<svg width="${size}" height="${size}" viewBox="0 0 180 180" class="mascot-float">
        <g class="pet-spin-slow">
          <circle cx="90" cy="92" r="54" fill="#1E293B" stroke="#F472B6" stroke-width="4"/>
          <circle cx="90" cy="92" r="38" fill="none" stroke="#334155" stroke-width="2.5"/>
          <circle cx="90" cy="92" r="22" fill="#EC4899"/>
          <circle cx="90" cy="92" r="7" fill="#FFFFFF"/>
        </g>
        <path d="M126 36L130 48L142 52L130 56L126 68L122 56L110 52L122 48Z" fill="#FACC15" class="pet-twinkle"/>
      </svg>`
    };
    return (map[categoryId] || (() => this.corgi(size)))();
  },

  categoryIcon(categoryId, size = 40) {
    const icons = {
      category_001: `<path d="M32 12V48C32 52 26 52 26 48" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M12 30C12 10 52 10 52 30Q42 27 32 30Q22 27 12 30Z" fill="#38BDF8"/>`,
      category_002: `<path d="M14 30C14 18 50 18 50 30Z" fill="#F59E0B"/><rect x="12" y="31" width="40" height="6" rx="3" fill="#22C55E"/><rect x="13" y="38" width="38" height="7" rx="3.5" fill="#92400E"/><path d="M15 46H49C49 52 15 52 15 46Z" fill="#F59E0B"/>`,
      category_003: `<ellipse cx="20" cy="18" rx="6" ry="12" fill="#F59E0B"/><ellipse cx="44" cy="18" rx="6" ry="12" fill="#F59E0B"/><circle cx="32" cy="36" r="20" fill="#FBBF24"/><ellipse cx="32" cy="40" rx="11" ry="9" fill="#FFFBEB"/><circle cx="25" cy="32" r="3" fill="#1F2937"/><circle cx="39" cy="32" r="3" fill="#1F2937"/><ellipse cx="32" cy="38" rx="4" ry="3" fill="#374151"/>`,
      category_004: `<circle cx="32" cy="32" r="20" fill="#38BDF8"/><path d="M20 22Q28 18 32 26T24 38Z" fill="#4ADE80"/><path d="M32 10C25 10 20 15 20 21C20 29 32 38 32 38C32 38 44 29 44 21C44 15 39 10 32 10Z" fill="#F43F5E"/><circle cx="32" cy="21" r="4" fill="#fff"/>`,
      category_005: `<circle cx="32" cy="22" r="10" fill="#FDE68A"/><path d="M14 52C14 41.5 21.8 36 32 36C42.2 36 50 41.5 50 52Z" fill="#2563EB"/><polygon points="32,36 28.5,43 32,50 35.5,43" fill="#FACC15"/>`,
      category_006: `<circle cx="32" cy="32" r="19" fill="#F97316"/><path d="M13 32H51M32 13V51" stroke="#7C2D12" stroke-width="2.5"/>`,
      category_007: `<polygon points="28,46 32,57 36,46" fill="#F97316"/><path d="M26 46L20 52L26 50ZM38 46L44 52L38 50Z" fill="#EF4444"/><path d="M32 12C42 22 42 38 38 46H26C22 38 22 22 32 12Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/><circle cx="32" cy="33" r="5" fill="#38BDF8"/>`,
      category_008: `<rect x="14" y="26" width="36" height="24" rx="4" fill="#1E293B"/><path d="M14 26L50 18L48 12L12 20Z" fill="#F43F5E"/><polygon points="28,32 28,44 39,38" fill="#FACC15"/>`,
      category_009: `<circle cx="32" cy="34" r="18" fill="#E2E8F0"/><rect x="20" y="25" width="24" height="14" rx="7" fill="#1E293B"/><circle cx="27" cy="31" r="2.5" fill="#38BDF8"/><circle cx="37" cy="31" r="2.5" fill="#38BDF8"/>`,
      category_010: `<circle cx="38" cy="24" r="10" fill="#FACC15"/><path d="M20 44H44C49 44 52 40 52 36C52 32 48 29 44 29C42 23 34 22 30 27C24 26 18 30 18 36C18 41 17 44 20 44Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>`,
      category_011: `<circle cx="32" cy="32" r="22" fill="#1E293B"/><circle cx="32" cy="32" r="9" fill="#EC4899"/><circle cx="32" cy="32" r="3" fill="#fff"/>`,
      category_012: `<path d="M18 20L13 10L24 15ZM46 20L51 10L40 15Z" fill="#FACC15"/><circle cx="32" cy="34" r="20" fill="#8B5CF6"/><circle cx="25" cy="31" r="3" fill="#fff"/><circle cx="39" cy="31" r="3" fill="#fff"/><path d="M22 40Q32 50 42 40Z" fill="#fff"/>`
    };
    return `<svg class="cat-icon-svg" width="${size}" height="${size}" viewBox="0 0 64 64">${icons[categoryId] || icons.category_003}</svg>`;
  },

  impostorBadge(size = 40) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64">
      <polygon points="16,22 11,8 25,16" fill="#FACC15"/>
      <polygon points="48,22 53,8 39,16" fill="#FACC15"/>
      <circle cx="32" cy="34" r="22" fill="#E11D48"/>
      <path d="M20 26L29 29M44 26L35 29" stroke="#4C0519" stroke-width="3" stroke-linecap="round"/>
      <circle cx="24.5" cy="32" r="3" fill="#fff"/>
      <circle cx="39.5" cy="32" r="3" fill="#fff"/>
      <g class="pet-gaze">
        <circle cx="24.5" cy="32" r="1.5" fill="#4C0519"/>
        <circle cx="39.5" cy="32" r="1.5" fill="#4C0519"/>
      </g>
      <path d="M22 42Q32 49 42 42" stroke="#fff" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    </svg>`;
  }
};
