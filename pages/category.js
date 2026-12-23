
      app.component('page-category', {
        setup() {
          const category = computed(() => catalogStore.getCategory(router.params?.slug));
          const selectedBrands = ref([]);
          const onlyInStock = ref(false);
          const onlyDiscount = ref(false);
          const maxPrice = ref(500000);
          const sortBy = ref('featured');
          const page = ref(1);
          const perPage = 8;

          const toggleBrand = (s) => {
            if (selectedBrands.value.includes(s)) selectedBrands.value = selectedBrands.value.filter(x => x !== s);
            else selectedBrands.value.push(s);
            page.value = 1;
          };
          const reset = () => { selectedBrands.value = []; onlyInStock.value = false; onlyDiscount.value = false; maxPrice.value = 500000; page.value = 1; };
          const filtered = computed(() => {
            let list = catalogStore.products.filter(p => p.category === router.params?.slug);
            if (selectedBrands.value.length) list = list.filter(p => selectedBrands.value.includes(p.brand));
            if (onlyInStock.value) list = list.filter(p => p.stock > 0);
            if (onlyDiscount.value) list = list.filter(p => p.discount > 0);
            list = list.filter(p => p.price <= maxPrice.value);
            if (sortBy.value === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
            else if (sortBy.value === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
            else if (sortBy.value === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
            return list;
          });
          const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / perPage)));
          const paged = computed(() => filtered.value.slice((page.value - 1) * perPage, page.value * perPage));
          return { category, brands: catalogStore.brands, selectedBrands, onlyInStock, onlyDiscount, maxPrice, sortBy, page, totalPages, filtered, paged, toggleBrand, reset, router };
        },
        template: `
          <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-8">
            <breadcrumb-bar :items="[{ label: category?.name || 'Kategori' }]"></breadcrumb-bar>
            <div class="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div><h1 class="text-2xl sm:text-3xl font-semibold">{{ category?.name || 'Ürünler' }}</h1><p class="text-sm text-[#595959] mt-1">{{ category?.desc }}</p></div>
              <div class="w-44"><app-select v-model="sortBy"><option value="featured">Öne Çıkanlar</option><option value="price-asc">Fiyat: Artan</option><option value="price-desc">Fiyat: Azalan</option><option value="rating">Puana Göre</option></app-select></div>
            </div>
            <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
              <div><filter-sidebar :brands="brands" :selected-brands="selectedBrands" :only-in-stock="onlyInStock" :only-discount="onlyDiscount" :max-price="maxPrice" @toggle-brand="toggleBrand" @update:only-in-stock="onlyInStock = $event" @update:only-discount="onlyDiscount = $event" @update:max-price="maxPrice = $event" @reset="reset"></filter-sidebar></div>
              <div class="lg:col-span-3 space-y-5">
                <p class="text-xs font-medium text-[#595959]">{{ filtered.length }} ürün listeleniyor</p>
                <div v-if="paged.length" class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4"><product-card v-for="p in paged" :key="p.id" :product="p"></product-card></div>
                <empty-state v-else title="Ürün Bulunamadı" desc="Filtreleri sıfırlayıp tekrar deneyebilirsiniz."></empty-state>
                <pagination-bar :page="page" :total-pages="totalPages" @change="page = $event"></pagination-bar>
              </div>
            </div>
          </div>
        `
      });
