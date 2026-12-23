
      app.component('cookie-modal', {
        setup() {
          const prefs = reactive({ analytics: true, marketing: false });
          const savePrefs = (all) => {
            if (all === true) { prefs.analytics = true; prefs.marketing = true; }
            if (all === false) { prefs.analytics = false; prefs.marketing = false; }
            uiStore.cookieModalOpen = false;
            uiStore.addToast('Çerez tercihleriniz kaydedildi.', 'info');
          };
          return { uiStore, prefs, savePrefs };
        },
        template: `
          <transition name="fade">
            <div v-if="uiStore.cookieModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55" @click.self="uiStore.cookieModalOpen = false">
              <div class="bg-white max-w-lg w-full p-6 shadow-2xl space-y-4">
                <div class="flex justify-between items-center"><h3 class="text-lg font-bold">Çerez Ayarları</h3><button type="button" @click="uiStore.cookieModalOpen = false"><icon-svg name="x"></icon-svg></button></div>
                <p class="text-xs text-[#595959] leading-relaxed">ASUSTeK COMPUTER INC. kimlik doğrulama ve güvenlik gibi temel işlevler için zorunlu çerezleri kullanır.</p>
                <div class="space-y-2 border-y border-[#e5e5e5] py-3">
                  <label class="flex items-center justify-between text-sm"><span>Zorunlu Çerezler</span><span class="text-xs text-emerald-700 font-semibold">Her zaman aktif</span></label>
                  <app-checkbox v-model="prefs.analytics" label="Analitik ve Performans Çerezleri"></app-checkbox>
                  <app-checkbox v-model="prefs.marketing" label="Hedefleme ve Reklam Çerezleri"></app-checkbox>
                </div>
                <div class="flex flex-wrap justify-end gap-2">
                  <app-button variant="outlineGray" size="sm" @click="savePrefs(false)">Tümünü Reddet</app-button>
                  <app-button variant="outline" size="sm" @click="savePrefs()">Tercihleri Kaydet</app-button>
                  <app-button size="sm" @click="savePrefs(true)">Tümünü Kabul Et</app-button>
                </div>
              </div>
            </div>
          </transition>
        `
      });
