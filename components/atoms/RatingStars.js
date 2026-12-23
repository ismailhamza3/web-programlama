      app.component('rating-stars', {
        props: { value: { type: Number, default: 0 }, count: { type: Number, default: null } },
        template: `
          <div class="inline-flex items-center gap-1 text-xs">
            <span class="text-amber-500 tracking-tighter"><span v-for="i in 5" :key="i">{{ i <= Math.round(value) ? '★' : '☆' }}</span></span>
            <span class="font-medium text-[#333333]">{{ Number(value).toFixed(1) }}</span>
            <span v-if="count !== null" class="text-[#767676]">({{ count }})</span>
          </div>
        `
      });
