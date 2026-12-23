
      // Subtle Official asus.com/tr/ "Need Help?" floating chip
      app.component('help-widget', {
        setup() { return { uiStore }; },
        template: `
          <div class="fixed bottom-4 left-4 z-40">
            <div v-if="uiStore.helpOpen" class="mb-2 w-64 bg-white border border-[#e5e5e5] shadow-2xl p-4 space-y-2 text-xs">
              <div class="flex justify-between items-center border-b border-[#f0f0f0] pb-2"><span class="font-bold text-[#181818]">Yardıma mı ihtiyacınız var?</span><button type="button" @click="uiStore.helpOpen = false">✕</button></div>
              <button type="button" @click="$navigate('repair')" class="w-full text-left py-1.5 hover:text-[#006ce1]">Onarım Durumu Sorgula ›</button>
              <button type="button" @click="$navigate('faq')" class="w-full text-left py-1.5 hover:text-[#006ce1]">Sıkça Sorulan Sorular ›</button>
              <button type="button" @click="$navigate('contact')" class="w-full text-left py-1.5 hover:text-[#006ce1]">Bize Ulaşın ›</button>
              <button type="button" @click="$navigate('returns')" class="w-full text-left py-1.5 hover:text-[#006ce1]">İade ve Değişim ›</button>
            </div>
            <button type="button" @click="uiStore.helpOpen = !uiStore.helpOpen"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#006ce1] hover:bg-[#0056b8] text-white text-xs font-semibold shadow-lg transition">
              <icon-svg name="chat"></icon-svg>
              <span class="hidden sm:inline">Yardım</span>
            </button>
          </div>
        `
      });
