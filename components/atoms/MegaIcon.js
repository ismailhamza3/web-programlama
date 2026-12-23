
      // Minimalist outline icons used inside the 4-column ASUS Mega Menu
      app.component('mega-icon', {
        props: { name: { type: String, default: 'doc' }, label: { type: String, default: '' } },
        template: `
          <span class="inline-flex items-center justify-center w-6 h-5 shrink-0 text-[#4a4a4a]">
            <!-- Screen size monitor icon with number inside (like 17.9, 27, 31) -->
            <svg v-if="name === 'size'" viewBox="0 0 26 20" class="w-6 h-5" fill="none" stroke="currentColor" stroke-width="1.2">
              <rect x="1.5" y="1.5" width="23" height="14" rx="1.2"/>
              <path d="M9.5 18.5 H16.5 M13 15.5 V18.5"/>
              <text x="13" y="11" text-anchor="middle" fill="currentColor" stroke="none" font-size="7.4" font-family="Inter, Arial, sans-serif" font-weight="600">{{ label }}</text>
            </svg>
            <!-- Copilot+ PC icon -->
            <svg v-else-if="name === 'copilot'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor">
              <path d="M8.5 5C6 5 4.2 6.8 3.6 9.3L2.2 15c-.4 1.7.9 3.2 2.6 3.2h4.1l1.7-7.2H8.1L8.5 5zm7 0h-3.8L9.8 18.2h5.7c2.4 0 4.3-1.7 4.9-4.1l1.3-5.3C22.2 6.7 20.6 5 18.5 5h-3z" opacity="0.9"/>
            </svg>
            <!-- Thin & light laptop silhouette -->
            <svg v-else-if="name === 'thin'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M16 4l-3 12H5"/>
              <path d="M13 16l7 3"/>
            </svg>
            <!-- OLED rounded badge icon -->
            <svg v-else-if="name === 'oled'" viewBox="0 0 26 18" class="w-6 h-4" fill="none" stroke="currentColor" stroke-width="1.3">
              <rect x="1" y="2" width="24" height="14" rx="2"/>
              <text x="13" y="11.5" text-anchor="middle" fill="currentColor" stroke="none" font-size="6.8" font-family="Inter, Arial, sans-serif" font-weight="700">OLED</text>
            </svg>
            <!-- 2-in-1 convertible -->
            <svg v-else-if="name === '2in1'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="5" y="5" width="14" height="10" rx="1"/>
              <path d="M3 18h18l-2-3H5l-2 3z"/>
            </svg>
            <!-- Daily usage dial/clock -->
            <svg v-else-if="name === 'daily'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <circle cx="12" cy="12" r="8.5" stroke-dasharray="2.2 2"/>
              <path d="M12 7v5l3.2 2"/>
            </svg>
            <!-- Intel tiny mark -->
            <svg v-else-if="name === 'intel'" viewBox="0 0 28 16" class="w-6 h-4" fill="currentColor">
              <text x="14" y="11.5" text-anchor="middle" font-size="9" font-family="Inter, Arial, sans-serif" font-weight="700" letter-spacing="-0.3">intel</text>
            </svg>
            <!-- AMD tiny mark -->
            <svg v-else-if="name === 'amd'" viewBox="0 0 24 24" class="w-[17px] h-[17px]" fill="currentColor">
              <path d="M4 4h16v16l-4.5-4.5V8.5H8.5L4 4zm0 16v-6.5l4.5 4.5H15l-4.5-4.5v-4L4 13.5V20z"/>
            </svg>
            <!-- Snapdragon swirl -->
            <svg v-else-if="name === 'snapdragon'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor">
              <circle cx="12" cy="12" r="9" opacity="0.88"/>
              <path d="M15.5 8.5c-2-1-4.8-.6-6 1.2-.8 1.2-.3 2.7 1.1 3.1 1.7.5 3.1 1 2.7 2.4-.3 1-1.6 1.7-3.2 1.5" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
            <!-- Sparkle / AI -->
            <svg v-else-if="name === 'star'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z"/>
            </svg>
            <!-- Shield / Warranty -->
            <svg v-else-if="name === 'shield'" viewBox="0 0 24 24" class="w-[17px] h-[17px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z"/>
              <path d="M9 12l2 2 4-4"/>
            </svg>
            <!-- Monitor display -->
            <svg v-else-if="name === 'display'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="2.5" y="4" width="19" height="12.5" rx="1"/>
              <path d="M8.5 20h7M12 16.5V20"/>
            </svg>
            <!-- Chip / Motherboard -->
            <svg v-else-if="name === 'chip'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="6" y="6" width="12" height="12" rx="1"/>
              <rect x="9.5" y="9.5" width="5" height="5"/>
              <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>
            </svg>
            <!-- GPU card -->
            <svg v-else-if="name === 'gpu'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="2.5" y="7" width="19" height="10" rx="1.5"/>
              <circle cx="8.5" cy="12" r="2.6"/>
              <circle cx="15.5" cy="12" r="2.6"/>
            </svg>
            <!-- WiFi arcs -->
            <svg v-else-if="name === 'wifi'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <path d="M2.5 9a14 14 0 0 1 19 0"/>
              <path d="M6 12.8a9.5 9.5 0 0 1 12 0"/>
              <path d="M9.5 16.5a4.8 4.8 0 0 1 5 0"/>
              <circle cx="12" cy="19.5" r="0.9" fill="currentColor"/>
            </svg>
            <!-- Keyboard -->
            <svg v-else-if="name === 'keyboard'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="2.5" y="6.5" width="19" height="11" rx="1.5"/>
              <path d="M6 10h1.5M9.5 10H11M13 10h1.5M16.5 10H18M6.5 14h11"/>
            </svg>
            <!-- Mouse -->
            <svg v-else-if="name === 'mouse'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="7" y="3.5" width="10" height="17" rx="5"/>
              <path d="M12 7v3.5"/>
            </svg>
            <!-- Headset -->
            <svg v-else-if="name === 'headset'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M4 13v-1a8 8 0 0 1 16 0v1"/>
              <rect x="3" y="12.5" width="3.5" height="6" rx="1.2"/>
              <rect x="17.5" y="12.5" width="3.5" height="6" rx="1.2"/>
            </svg>
            <!-- Handheld console -->
            <svg v-else-if="name === 'handheld'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="2" y="7" width="20" height="10" rx="4"/>
              <rect x="7.5" y="8.8" width="9" height="6.4" rx="0.5"/>
              <circle cx="5" cy="11.5" r="0.8" fill="currentColor"/>
              <circle cx="19" cy="12.5" r="0.8" fill="currentColor"/>
            </svg>
            <!-- Desktop tower -->
            <svg v-else-if="name === 'desktop'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="6" y="3" width="12" height="18" rx="1.5"/>
              <line x1="9" y1="7.5" x2="15" y2="7.5"/>
              <circle cx="12" cy="16" r="1.2"/>
            </svg>
            <!-- Mini PC / NUC -->
            <svg v-else-if="name === 'nuc'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="4" y="6" width="16" height="12" rx="2"/>
              <circle cx="8" cy="12" r="1" fill="currentColor"/>
              <line x1="11.5" y1="12" x2="16.5" y2="12"/>
            </svg>
            <!-- Bag / Accessory -->
            <svg v-else-if="name === 'bag'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M8 8V6a4 4 0 0 1 8 0v2"/>
              <rect x="5" y="8" width="14" height="12" rx="2"/>
            </svg>
            <!-- PSU / Power -->
            <svg v-else-if="name === 'psu'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M13 3L5 14h6l-1 7 8-11h-6l1-7z"/>
            </svg>
            <!-- Cooler fan -->
            <svg v-else-if="name === 'cooler'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <circle cx="12" cy="12" r="8.5"/>
              <circle cx="12" cy="12" r="2"/>
              <path d="M12 10V5.5M14 12h4.5M12 14v4.5M10 12H5.5"/>
            </svg>
            <!-- Projector -->
            <svg v-else-if="name === 'proj'" viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="3" y="8" width="18" height="9" rx="1.5"/>
              <circle cx="15.5" cy="12.5" r="2.2"/>
              <line x1="6" y1="12.5" x2="10" y2="12.5"/>
            </svg>
            <!-- Wrench / Support -->
            <svg v-else-if="name === 'wrench'" viewBox="0 0 24 24" class="w-[17px] h-[17px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-2.4 2-3.2z"/>
            </svg>
            <!-- Default doc/list icon -->
            <svg v-else viewBox="0 0 24 24" class="w-[17px] h-[17px]" fill="none" stroke="currentColor" stroke-width="1.4">
              <rect x="5" y="4" width="14" height="16" rx="1.5"/>
              <path d="M8.5 9h7M8.5 13h7M8.5 16.5h4"/>
            </svg>
          </span>
        `
      });
