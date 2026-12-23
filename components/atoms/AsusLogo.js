
      // =========================================================================
      // 8. ATOMS (16 Reusable Store-Free Components)
      // =========================================================================
      app.component('asus-logo', {
        props: { light: { type: Boolean, default: false } },
        template: `
          <svg viewBox="0 0 112 22" class="h-[18px] sm:h-[20px] w-auto select-none shrink-0" :fill="light ? '#FFFFFF' : '#181818'" aria-label="ASUS">
            <text x="0" y="18" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="22" letter-spacing="3">ASUS</text>
          </svg>
        `
      });
