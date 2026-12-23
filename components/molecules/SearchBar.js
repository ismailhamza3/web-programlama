
      app.component('search-bar', {
        emits: ['done'],
        setup(_, { emit }) {
          const query = ref('');
          const open = ref(false);
          const results = ref([]);
          const doSearch = useDebounce((val) => {
            results.value = val.trim() ? catalogStore.search(val).slice(0, 6) : [];
          }, 160);
          watch(query, (v) => doSearch(v));
          const submit = () => {
            open.value = false;
            emit('done');
            navigate('search', {}, { q: query.value.trim() });
          };
          const pick = (p) => {
            open.value = false;
            emit('done');
            navigate('product', { id: p.id });
          };
          const blurClose = () => setTimeout(() => { open.value = false; }, 180);
          return { query, open, results, submit, pick, blurClose };
        },
        template: `
          <div class="relative w-full">
            <form @submit.prevent="submit" class="relative">
              <input v-model="query" @focus="open = true" @blur="blurClose" type="text"
                     placeholder="ASUS.com'da ara (ör. Zenbook, Zephyrus, RTX 4090, MD101)"
                     class="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-[#f5f5f5] border border-[#e5e5e5] focus:bg-white focus:border-[#006ce1] focus:outline-none" />
              <span class="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#595959]"><icon-svg name="search"></icon-svg></span>
            </form>
            <div v-if="open && results.length" class="absolute left-0 right-0 mt-1 bg-white border border-[#e5e5e5] shadow-xl z-50 overflow-hidden">
              <button v-for="p in results" :key="p.id" type="button" @click="pick(p)"
                      class="w-full text-left flex items-center gap-3 p-2.5 hover:bg-[#f5f5f5] border-b border-[#f0f0f0] last:border-b-0">
                <div class="w-12 h-9 shrink-0 bg-[#f5f5f5] p-1">
                  <product-image :src="p.image" :alt="p.name" :fallback-kind="p.fallbackKind"></product-image>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-xs font-semibold text-[#181818] truncate">{{ p.name }}</p>
                  <p class="text-[11px] font-bold text-[#006ce1]">{{ $formatTL(p.price) }}</p>
                </div>
              </button>
              <button type="button" @click="submit" class="w-full py-2 text-xs font-semibold text-[#006ce1] bg-blue-50 hover:bg-blue-100">Tüm sonuçları gör ›</button>
            </div>
          </div>
        `
      });
