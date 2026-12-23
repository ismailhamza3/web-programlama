
      app.component('page-search', {
        setup() {
          const q = computed(() => router.query?.q || '');
          const results = computed(() => catalogStore.search(q.value));
          return { q, results };
        },
        template: `
          <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-6">
            <breadcrumb-bar :items="[{ label: q ? 'Arama' : 'ASUS E-Store' }]"></breadcrumb-bar>
            <h1 class="text-2xl sm:text-3xl font-semibold">{{ q ? '"' + q + '" için sonuçlar' : 'ASUS E-Store — Tüm Ürünler' }}</h1>
            <p class="text-xs font-medium text-[#595959]">{{ results.length }} ürün bulundu</p>
            <div v-if="results.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><product-card v-for="p in results" :key="p.id" :product="p"></product-card></div>
            <empty-state v-else title="Sonuç Bulunamadı" desc="Farklı bir anahtar kelime ile tekrar deneyin."></empty-state>
          </div>
        `
      });
