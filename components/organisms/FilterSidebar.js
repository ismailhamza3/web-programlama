
      app.component('filter-sidebar', {
        props: ['brands', 'selectedBrands', 'onlyInStock', 'onlyDiscount', 'maxPrice'],
        emits: ['toggle-brand', 'update:onlyInStock', 'update:onlyDiscount', 'update:maxPrice', 'reset'],
        template: `
          <aside class="bg-white border border-[#e5e5e5] p-5 space-y-5">
            <div class="flex items-center justify-between">
              <h3 class="text-sm font-bold text-[#181818]">Filtreler</h3>
              <button type="button" @click="$emit('reset')" class="text-xs font-semibold text-[#006ce1] hover:underline">Sıfırla</button>
            </div>
            <div>
              <h4 class="text-xs font-bold uppercase text-[#595959] mb-2">Seri / Marka</h4>
              <div class="space-y-1.5 max-h-56 overflow-y-auto pr-1">
                <app-checkbox v-for="b in brands" :key="b.slug" :model-value="selectedBrands.includes(b.slug)" @update:model-value="$emit('toggle-brand', b.slug)" :label="b.name"></app-checkbox>
              </div>
            </div>
            <app-divider></app-divider>
            <div>
              <h4 class="text-xs font-bold uppercase text-[#595959] mb-2">Maks. Fiyat: {{ $formatTL(maxPrice) }}</h4>
              <input type="range" min="1000" max="500000" step="2000" :value="maxPrice" @input="$emit('update:maxPrice', Number($event.target.value))" class="w-full accent-[#006ce1]" />
            </div>
            <app-divider></app-divider>
            <div class="space-y-2">
              <app-checkbox :model-value="onlyInStock" @update:model-value="$emit('update:onlyInStock', $event)" label="Sadece Stokta Olanlar"></app-checkbox>
              <app-checkbox :model-value="onlyDiscount" @update:model-value="$emit('update:onlyDiscount', $event)" label="İndirimli Ürünler"></app-checkbox>
            </div>
          </aside>
        `
      });
