
      app.component('product-image', {
        props: { src: String, alt: { type: String, default: 'ASUS ürün görseli' }, fallbackKind: { type: String, default: 'laptop' } },
        setup(props) {
          const useSvg = computed(() => !props.src || !!failedImages[props.src]);
          const onErr = () => markImageFailed(props.src);
          return { useSvg, onErr };
        },
        template: `
          <div class="w-full h-full flex items-center justify-center overflow-hidden">
            <img v-if="!useSvg" :src="src" :alt="alt" referrerpolicy="no-referrer" loading="lazy" @error="onErr"
                 class="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-[1.03]" />

            <!-- Detailed Studio SVG: Dual-Screen Zenbook DUO / Zephyrus Duo -->
            <svg v-else-if="fallbackKind === 'dual-laptop'" viewBox="0 0 320 200" class="w-full h-full max-w-[340px]">
              <defs>
                <linearGradient id="screenTop" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0f172a"/><stop offset="50%" stop-color="#1e3a8a"/><stop offset="100%" stop-color="#020617"/></linearGradient>
                <linearGradient id="screenBot" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0b1120"/><stop offset="50%" stop-color="#006ce1"/><stop offset="100%" stop-color="#090d16"/></linearGradient>
                <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/></linearGradient>
              </defs>
              <ellipse cx="160" cy="182" rx="118" ry="8" fill="rgba(0,0,0,0.22)"/>
              <rect x="66" y="18" width="188" height="82" rx="6" fill="#1e293b" stroke="url(#metal)" stroke-width="2"/>
              <rect x="72" y="24" width="176" height="70" rx="3" fill="url(#screenTop)"/>
              <circle cx="160" cy="59" r="24" fill="none" stroke="rgba(147,197,253,0.45)" stroke-width="2"/>
              <rect x="66" y="103" width="188" height="62" rx="5" fill="#1e293b" stroke="url(#metal)" stroke-width="2"/>
              <rect x="72" y="108" width="176" height="52" rx="3" fill="url(#screenBot)"/>
              <rect x="44" y="168" width="232" height="10" rx="4" fill="#334155"/>
              <g fill="#475569">
                <rect x="58" y="170" width="14" height="3" rx="1"/><rect x="76" y="170" width="14" height="3" rx="1"/><rect x="94" y="170" width="14" height="3" rx="1"/>
                <rect x="112" y="170" width="76" height="3" rx="1"/><rect x="192" y="170" width="14" height="3" rx="1"/><rect x="210" y="170" width="14" height="3" rx="1"/><rect x="228" y="170" width="24" height="3" rx="1"/>
              </g>
            </svg>

            <!-- Detailed Studio SVG: ROG Chakram Gaming Mouse -->
            <svg v-else-if="fallbackKind === 'rog-mouse' || fallbackKind === 'mouse'" viewBox="0 0 220 180" class="w-4/5 h-4/5 max-w-[260px]">
              <defs>
                <linearGradient id="mBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3f3f46"/><stop offset="50%" stop-color="#18181b"/><stop offset="100%" stop-color="#09090b"/></linearGradient>
                <radialGradient id="rogGlow" cx="50%" cy="72%" r="32%"><stop offset="0%" stop-color="#ef4444" stop-opacity="0.8"/><stop offset="100%" stop-color="#ef4444" stop-opacity="0"/></radialGradient>
              </defs>
              <ellipse cx="110" cy="158" rx="70" ry="9" fill="rgba(0,0,0,0.45)"/>
              <path d="M74 62 C74 28, 146 28, 146 62 L152 122 C154 148, 134 156, 110 156 C86 156, 66 148, 68 122 Z" fill="url(#mBody)" stroke="#52525b" stroke-width="1.5"/>
              <path d="M74 72 L146 72" stroke="#27272a" stroke-width="1.5"/>
              <line x1="110" y1="31" x2="110" y2="78" stroke="#09090b" stroke-width="3"/>
              <rect x="105" y="42" width="10" height="22" rx="5" fill="#27272a" stroke="#ef4444" stroke-width="1.2"/>
              <circle cx="67" cy="96" r="8" fill="#27272a" stroke="#71717a" stroke-width="1.5"/>
              <circle cx="67" cy="96" r="3" fill="#ef4444"/>
              <ellipse cx="110" cy="126" rx="22" ry="18" fill="url(#rogGlow)"/>
              <path d="M97 124 L110 116 L123 124 L110 130 Z" fill="none" stroke="#ef4444" stroke-width="2"/>
            </svg>

            <!-- Detailed Studio SVG: ASUS Fragrance Mouse MD101 (Pearl/Rose Clay) -->
            <svg v-else-if="fallbackKind === 'md101-mouse'" viewBox="0 0 220 180" class="w-4/5 h-4/5 max-w-[260px]">
              <defs>
                <linearGradient id="mdBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#f5e6e4"/><stop offset="100%" stop-color="#e2c5c2"/></linearGradient>
                <radialGradient id="mdGlow" cx="50%" cy="100%" r="55%"><stop offset="0%" stop-color="#f472b6" stop-opacity="0.55"/><stop offset="100%" stop-color="#f472b6" stop-opacity="0"/></radialGradient>
              </defs>
              <ellipse cx="110" cy="154" rx="64" ry="10" fill="url(#mdGlow)"/>
              <path d="M76 68 C76 34, 144 34, 144 68 L148 118 C149 144, 132 152, 110 152 C88 152, 71 144, 72 118 Z" fill="url(#mdBody)" stroke="#d6b9b6" stroke-width="1.5"/>
              <line x1="110" y1="36" x2="110" y2="82" stroke="#dcc0bc" stroke-width="1.5"/>
              <rect x="106" y="49" width="8" height="17" rx="4" fill="#d6b9b6"/>
              <circle cx="110" cy="76" r="2.2" fill="#b48d88"/>
              <path d="M84 146 Q110 155 136 146" fill="none" stroke="#f9a8d4" stroke-width="2" opacity="0.8"/>
            </svg>

            <!-- Detailed Studio SVG: ROG Ally Handheld Console -->
            <svg v-else-if="fallbackKind === 'handheld'" viewBox="0 0 260 150" class="w-4/5 h-4/5 max-w-[260px]">
              <defs>
                <linearGradient id="allyScr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="50%" stop-color="#0f172a"/><stop offset="100%" stop-color="#020617"/></linearGradient>
              </defs>
              <ellipse cx="130" cy="130" rx="108" ry="8" fill="rgba(0,0,0,0.16)"/>
              <rect x="16" y="30" width="228" height="86" rx="28" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
              <rect x="64" y="38" width="132" height="70" rx="4" fill="url(#allyScr)" stroke="#006ce1" stroke-width="1.2"/>
              <circle cx="40" cy="58" r="10" fill="#27272a" stroke="#006ce1" stroke-width="1.5"/>
              <rect x="34" y="80" width="12" height="4" rx="1" fill="#52525b"/>
              <rect x="38" y="76" width="4" height="12" rx="1" fill="#52525b"/>
              <circle cx="220" cy="84" r="10" fill="#27272a" stroke="#ef4444" stroke-width="1.5"/>
              <circle cx="220" cy="52" r="3" fill="#71717a"/><circle cx="228" cy="58" r="3" fill="#71717a"/>
              <circle cx="212" cy="58" r="3" fill="#71717a"/><circle cx="220" cy="64" r="3" fill="#71717a"/>
            </svg>

            <!-- Detailed Studio SVG: Gaming Headset -->
            <svg v-else-if="fallbackKind === 'headset'" viewBox="0 0 180 150" class="w-4/5 h-4/5 max-w-[200px]">
              <ellipse cx="90" cy="134" rx="46" ry="7" fill="rgba(0,0,0,0.12)"/>
              <path d="M44 82 C44 26, 136 26, 136 82" fill="none" stroke="#1f2937" stroke-width="10" stroke-linecap="round"/>
              <path d="M52 78 C52 38, 128 38, 128 78" fill="none" stroke="#374151" stroke-width="4" stroke-linecap="round"/>
              <rect x="32" y="74" width="24" height="46" rx="11" fill="#111827" stroke="#006ce1" stroke-width="2"/>
              <rect x="124" y="74" width="24" height="46" rx="11" fill="#111827" stroke="#006ce1" stroke-width="2"/>
              <path d="M44 114 Q62 128 88 124" fill="none" stroke="#4b5563" stroke-width="3.5" stroke-linecap="round"/>
            </svg>

            <!-- Detailed Studio SVG: AIO 360mm Liquid Cooler -->
            <svg v-else-if="fallbackKind === 'cooler'" viewBox="0 0 220 140" class="w-4/5 h-4/5 max-w-[220px]">
              <rect x="18" y="34" width="144" height="60" rx="6" fill="#18181b" stroke="#3f3f46" stroke-width="2"/>
              <g v-for="cx in [46, 90, 134]" :key="cx">
                <circle :cx="cx" cy="64" r="19" fill="#09090b" stroke="#38bdf8" stroke-width="1.8"/>
                <circle :cx="cx" cy="64" r="6" fill="#27272a"/>
              </g>
              <path d="M162 56 Q188 56 188 86" fill="none" stroke="#27272a" stroke-width="7" stroke-linecap="round"/>
              <circle cx="188" cy="96" r="22" fill="#111827" stroke="#006ce1" stroke-width="2"/>
              <circle cx="188" cy="96" r="11" fill="#0f172a"/>
            </svg>

            <!-- Detailed Studio SVG: Backpack / Accessory -->
            <svg v-else-if="fallbackKind === 'bag'" viewBox="0 0 180 150" class="w-3/4 h-3/4 max-w-[180px]">
              <rect x="50" y="28" width="80" height="98" rx="14" fill="#1f2937" stroke="#374151" stroke-width="2"/>
              <path d="M70 28 C70 14, 110 14, 110 28" fill="none" stroke="#1f2937" stroke-width="6" stroke-linecap="round"/>
              <line x1="56" y1="68" x2="124" y2="68" stroke="#006ce1" stroke-width="2.5"/>
              <rect x="64" y="80" width="52" height="32" rx="6" fill="#111827"/>
            </svg>

            <!-- Default Studio SVG: Sleek Ultrabook Laptop -->
            <svg v-else viewBox="0 0 240 150" class="w-4/5 h-4/5 max-w-[240px]">
              <ellipse cx="120" cy="128" rx="88" ry="6" fill="rgba(0,0,0,0.12)"/>
              <rect x="38" y="24" width="164" height="92" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="1.8"/>
              <rect x="44" y="30" width="152" height="80" rx="2" fill="#0f172a"/>
              <path d="M22 118 H218 L206 126 H34 Z" fill="#475569"/>
            </svg>
          </div>
        `
      });
