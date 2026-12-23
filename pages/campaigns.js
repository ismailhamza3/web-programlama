
      app.component('page-campaigns', {
        setup() {
          const discounted = computed(() => catalogStore.products.filter(p => p.discount > 0));
          const copy = (code) => {
            try {
              const el = document.createElement('textarea');
              el.value = code; document.body.appendChild(el); el.select(); document.execCommand('copy'); document.body.removeChild(el);
            } catch (_) {}
            uiStore.addToast(code + ' kupon kodu kopyalandı!', 'success');
          };
          return { campaigns: catalogStore.campaigns, discounted, copy };
        },
        template: `
          <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-8">
            <breadcrumb-bar :items="[{ label: 'Kampanyalar' }]"></breadcrumb-bar>
            <h1 class="text-3xl font-semibold">Kampanyalar ve Özel Teklifler</h1>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div v-for="c in campaigns" :key="c.id" class="p-6 hero-dark-bg text-white flex flex-col justify-between space-y-4">
                <div><app-badge tone="blue">{{ c.badge }}</app-badge><h3 class="text-xl font-semibold mt-3">{{ c.title }}</h3><p class="text-xs text-gray-300 mt-1">{{ c.desc }}</p></div>
                <div class="flex items-center justify-between border-t border-white/20 pt-3">
                  <span class="font-mono font-bold">{{ c.code }}</span>
                  <button type="button" @click="copy(c.code)" class="px-3 py-1.5 bg-white text-[#181818] text-xs font-semibold">Kopyala</button>
                </div>
              </div>
            </div>
            <h2 class="text-xl font-semibold">İndirimli Ürünler</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><product-card v-for="p in discounted" :key="p.id" :product="p"></product-card></div>
          </div>
        `
      });
