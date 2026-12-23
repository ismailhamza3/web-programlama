
      app.component('mobile-menu-drawer', {
        setup() { return { uiStore, categories: catalogStore.categories, brands: catalogStore.brands }; },
        template: `
          <transition name="fade">
            <div v-if="uiStore.mobileMenuOpen" class="fixed inset-0 z-50 flex bg-black/45" @click.self="uiStore.mobileMenuOpen = false">
              <div class="w-80 max-w-[85vw] bg-white h-full shadow-2xl overflow-y-auto p-5 space-y-5">
                <div class="flex items-center justify-between"><asus-logo></asus-logo><button type="button" @click="uiStore.mobileMenuOpen = false"><icon-svg name="x"></icon-svg></button></div>
                <div class="space-y-1">
                  <p class="text-[11px] font-bold uppercase text-[#595959] mb-2">Kategoriler</p>
                  <button v-for="c in categories" :key="c.slug" type="button" @click="$navigate('category', { slug: c.slug })" class="w-full text-left px-3 py-2 text-sm hover:bg-[#f5f5f5]">{{ c.name }}</button>
                </div>
                <app-divider></app-divider>
                <div class="space-y-1">
                  <p class="text-[11px] font-bold uppercase text-[#595959] mb-2">Seriler</p>
                  <div class="flex flex-wrap gap-1.5">
                    <button v-for="b in brands" :key="b.slug" type="button" @click="$navigate('brand', { slug: b.slug })" class="px-2.5 py-1 text-xs font-medium bg-[#f5f5f5] hover:text-[#006ce1]">{{ b.name }}</button>
                  </div>
                </div>
                <app-divider></app-divider>
                <div class="space-y-1 text-sm">
                  <button type="button" @click="$navigate('campaigns')" class="w-full text-left px-3 py-2 hover:bg-[#f5f5f5]">Kampanyalar</button>
                  <button type="button" @click="$navigate('repair')" class="w-full text-left px-3 py-2 hover:bg-[#f5f5f5]">Onarım Durumu Sorgula</button>
                  <button type="button" @click="$navigate('faq')" class="w-full text-left px-3 py-2 hover:bg-[#f5f5f5]">Destek / SSS</button>
                </div>
              </div>
            </div>
          </transition>
        `
      });
