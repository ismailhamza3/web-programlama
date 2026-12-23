
      app.component('app-badge', {
        props: { tone: { type: String, default: 'blue' } },
        computed: {
          cls() {
            const map = {
              blue: 'bg-[#006ce1] text-white',
              softBlue: 'bg-blue-50 text-[#006ce1] border border-blue-200',
              dark: 'bg-[#181818] text-white',
              red: 'bg-red-600 text-white',
              green: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
              gray: 'bg-[#f5f5f5] text-[#555555] border border-[#e0e0e0]'
            };
            return 'inline-flex items-center px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ' + (map[this.tone] || map.blue);
          }
        },
        template: `<span :class="cls"><slot></slot></span>`
      });
