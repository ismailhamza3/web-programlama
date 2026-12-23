
      app.component('page-brand', {
        setup() {
          const brand = computed(() => catalogStore.getBrand(router.params?.slug) || { name: router.params?.slug || '', theme: 'light', tagline: '' });
          const products = computed(() => catalogStore.products.filter(p => p.brand === router.params?.slug));
          return { brand, products, allBrands: catalogStore.brands.slice(0, 8), router };
        },
        template: `
          <div>
            <section :class="['py-12 px-4 sm:px-8', brand.theme === 'dark' ? 'hero-dark-bg text-white' : 'bg-[#f5f5f5] text-[#181818]']">
              <div class="max-w-[1440px] mx-auto">
                <p class="text-[11px] font-bold uppercase tracking-[0.2em] text-[#006ce1]">ASUS SERİ MAĞAZASI</p>
                <h1 class="text-3xl sm:text-4xl font-semibold mt-1">{{ brand.name }}</h1>
                <p class="text-sm opacity-80 mt-1">{{ brand.tagline }}</p>
              </div>
            </section>
            <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-8 space-y-6">
              <div class="flex gap-2 overflow-x-auto no-scrollbar border-b border-[#e5e5e5]">
                <button v-for="b in allBrands" :key="b.slug" type="button" @click="$navigate('brand', { slug: b.slug })"
                        :class="['px-3 py-2.5 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap', router.params?.slug === b.slug ? 'border-[#006ce1] text-[#006ce1]' : 'border-transparent text-[#595959]']">{{ b.name }}</button>
              </div>
              <div v-if="products.length" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><product-card v-for="p in products" :key="p.id" :product="p"></product-card></div>
              <empty-state v-else title="Bu seride ürün bulunamadı" desc="Diğer serilerimize göz atabilirsiniz." cta-text="Ana Sayfaya Dön" cta-page="home"></empty-state>
            </div>
          </div>
        `
      });
