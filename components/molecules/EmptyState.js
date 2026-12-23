
      app.component('empty-state', {
        props: ['title', 'desc', 'ctaText', 'ctaPage'],
        template: `
          <div class="text-center py-14 px-6 bg-[#f5f5f5] border border-[#e5e5e5]">
            <h3 class="text-lg font-bold text-[#181818]">{{ title }}</h3>
            <p class="text-sm text-[#595959] mt-1 max-w-md mx-auto">{{ desc }}</p>
            <app-button v-if="ctaText && ctaPage" class="mt-5" @click="$navigate(ctaPage)">{{ ctaText }}</app-button>
          </div>
        `
      });
