
      app.component('architecture-modal', {
        setup() { return { uiStore, router, catalogStore }; },
        template: `
          <transition name="fade">
            <div v-if="uiStore.architectureModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" @click.self="uiStore.architectureModalOpen = false">
              <div class="bg-white max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
                <div class="flex justify-between items-center"><h3 class="text-lg font-bold">Proje Mimarisi (Dönem Projesi Özeti)</h3><button type="button" @click="uiStore.architectureModalOpen = false"><icon-svg name="x"></icon-svg></button></div>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div class="p-3 bg-[#f5f5f5]"><p class="text-2xl font-bold text-[#006ce1]">{{ catalogStore.products.length }}</p><p class="text-[11px] text-[#595959]">Ürün (JSON)</p></div>
                  <div class="p-3 bg-[#f5f5f5]"><p class="text-2xl font-bold text-[#006ce1]">5</p><p class="text-[11px] text-[#595959]">Store (Pinia)</p></div>
                  <div class="p-3 bg-[#f5f5f5]"><p class="text-2xl font-bold text-[#006ce1]">6</p><p class="text-[11px] text-[#595959]">Composable</p></div>
                  <div class="p-3 bg-[#f5f5f5]"><p class="text-2xl font-bold text-[#006ce1]">{{ router.renderMode }}</p><p class="text-[11px] text-[#595959]">Aktif Mod</p></div>
                </div>
                <div class="text-xs text-[#333333] bg-[#f5f5f5] p-4 space-y-1.5">
                  <p><strong>Aktif Sayfa:</strong> {{ router.page }} &nbsp;|&nbsp; <strong>Layout:</strong> {{ router.layout }}</p>
                  <p><strong>Store'lar:</strong> authStore, cartStore, favoritesStore, catalogStore, uiStore</p>
                  <p><strong>Composable'lar:</strong> useAuth, useCart, useProducts, useDebounce, useFormValidation, useToast</p>
                  <p><strong>Route Guard'lar:</strong> auth, guest, cart-not-empty</p>
                  <p><strong>Atomic Design:</strong> 16 Atom • 12 Molecule • 13 Organism • 4 Layout • 100 Ürün</p>
                </div>
              </div>
            </div>
          </transition>
        `
      });
