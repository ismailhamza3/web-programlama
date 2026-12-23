
      app.component('accordion-item', {
        props: ['title', 'open'],
        emits: ['toggle'],
        template: `
          <div class="border border-[#e5e5e5] bg-white overflow-hidden">
            <button type="button" @click="$emit('toggle')" class="w-full px-4 py-3.5 text-left text-sm font-semibold text-[#181818] flex items-center justify-between hover:bg-[#fafafa]">
              <span>{{ title }}</span>
              <span class="text-[#006ce1] text-lg leading-none">{{ open ? '−' : '+' }}</span>
            </button>
            <div v-if="open" class="px-4 pb-4 pt-1 text-sm text-[#595959] leading-relaxed border-t border-[#f0f0f0]"><slot></slot></div>
          </div>
        `
      });
