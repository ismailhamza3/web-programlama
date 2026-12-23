
      app.component('page-account-favorites', {
        setup() { return { products: computed(() => catalogStore.products.filter(p => favoritesStore.ids.includes(p.id))) }; },
        template: `
          <div class="space-y-4">
            <h1 class="text-xl font-bold">Favorilerim ({{ products.length }})</h1>
            <div v-if="products.length" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"><product-card v-for="p in products" :key="p.id" :product="p"></product-card></div>
            <empty-state v-else title="Favori Ürününüz Yok" desc="Ürün kartlarındaki kalp ikonuna tıklayarak favori ekleyebilirsiniz." cta-text="Ürünleri Keşfet" cta-page="home"></empty-state>
          </div>
        `
      });
