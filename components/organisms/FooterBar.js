
      // Authentic https://www.asus.com/tr/ Multi-Column Footer
      app.component('footer-bar', {
        setup() {
          const email = ref('');
          const subscribe = () => {
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
              uiStore.addToast('Lütfen geçerli bir e-posta adresi girin.', 'error');
              return;
            }
            email.value = '';
            uiStore.addToast('E-bülten kaydınız başarıyla alındı!', 'success');
          };
          return { uiStore, email, subscribe };
        },
        template: `
          <footer class="bg-[#f5f5f5] border-t border-[#e5e5e5] mt-12 text-[#333333]">
            <!-- Links Grid -->
            <div class="max-w-[1440px] mx-auto px-4 sm:px-8 pt-12 pb-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-[12px]">
              <div>
                <h4 class="font-bold text-[#181818] mb-3.5">Satın Al ve Bilgi Edin</h4>
                <ul class="space-y-2 text-[#595959]">
                  <li><button type="button" @click="$navigate('category', { slug: 'el-konsolu' })" class="hover:text-[#006ce1]">Mobil / Oyun El Bilgisayarı</button></li>
                  <li><button type="button" @click="$navigate('category', { slug: 'dizustu-bilgisayar' })" class="hover:text-[#006ce1]">Dizüstü Bilgisayar</button></li>
                  <li><button type="button" @click="$navigate('category', { slug: 'oyun-dizustu' })" class="hover:text-[#006ce1]">Oyuncu Dizüstü Bilgisayarları</button></li>
                  <li><button type="button" @click="$navigate('category', { slug: 'monitor' })" class="hover:text-[#006ce1]">Monitör / Masaüstü Bilgisayar</button></li>
                  <li><button type="button" @click="$navigate('category', { slug: 'anakart' })" class="hover:text-[#006ce1]">Anakart / Donanım</button></li>
                  <li><button type="button" @click="$navigate('category', { slug: 'ag-urunleri' })" class="hover:text-[#006ce1]">Ağ Ürünleri / IoT / Sunucu</button></li>
                  <li><button type="button" @click="$navigate('category', { slug: 'klavye-aksesuar' })" class="hover:text-[#006ce1]">Aksesuar</button></li>
                </ul>
              </div>
              <div>
                <h4 class="font-bold text-[#181818] mb-3.5">Daha Fazla</h4>
                <ul class="space-y-2 text-[#595959]">
                  <li><button type="button" @click="$navigate('search', {}, { q: '' })" class="hover:text-[#006ce1]">ASUS E-Store</button></li>
                  <li><button type="button" @click="$navigate('campaigns')" class="hover:text-[#006ce1]">Kampanyalar ve Özel Teklifler</button></li>
                  <li><button type="button" @click="$navigate('brand', { slug: 'rog' })" class="hover:text-[#006ce1]">ROG - Republic of Gamers</button></li>
                  <li><button type="button" @click="$navigate('brand', { slug: 'proart' })" class="hover:text-[#006ce1]">ProArt İçerik Üretimi</button></li>
                  <li><button type="button" @click="$navigate('brand', { slug: 'expertbook' })" class="hover:text-[#006ce1]">ASUS Business</button></li>
                  <li><button type="button" @click="$navigate('brand', { slug: 'rog-strix' })" class="hover:text-[#006ce1]">Powered by ASUS</button></li>
                </ul>
              </div>
              <div>
                <h4 class="font-bold text-[#181818] mb-3.5">Destek</h4>
                <ul class="space-y-2 text-[#595959]">
                  <li><button type="button" @click="$navigate('faq')" class="hover:text-[#006ce1]">Sürücü ve Rehber / SSS</button></li>
                  <li><button type="button" @click="$navigate('repair')" class="hover:text-[#006ce1]">Onarım Durumu Sorgula</button></li>
                  <li><button type="button" @click="$navigate('returns')" class="hover:text-[#006ce1]">İade ve Değişim Koşulları</button></li>
                  <li><button type="button" @click="$navigate('contact')" class="hover:text-[#006ce1]">Bize Ulaşın</button></li>
                  <li><button type="button" @click="$navigate('account-orders')" class="hover:text-[#006ce1]">Sipariş Takibi</button></li>
                  <li><button type="button" @click="$navigate('account-profile')" class="hover:text-[#006ce1]">ASUS Hesabım</button></li>
                </ul>
              </div>
              <div>
                <h4 class="font-bold text-[#181818] mb-3.5">Hakkımızda</h4>
                <ul class="space-y-2 text-[#595959]">
                  <li><button type="button" @click="$navigate('about')" class="hover:text-[#006ce1]">ASUS Hakkında</button></li>
                  <li><button type="button" @click="$navigate('privacy')" class="hover:text-[#006ce1]">Gizlilik Politikası</button></li>
                  <li><button type="button" @click="$navigate('terms')" class="hover:text-[#006ce1]">Kullanım Koşulları</button></li>
                  <li><button type="button" @click="uiStore.architectureModalOpen = true" class="hover:text-[#006ce1]">Proje Mimarisi Bilgisi</button></li>
                </ul>
              </div>
            </div>

            <!-- Payment Types + Newsletter Bar (Exact asus.com/tr/ layout) -->
            <div class="max-w-[1440px] mx-auto px-4 sm:px-8 py-6 border-t border-[#e0e0e0] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div class="space-y-2">
                <p class="text-[11px] font-semibold text-[#595959]">Desteklenen Ödeme Türleri</p>
                <div class="flex items-center gap-3">
                  <svg viewBox="0 0 48 28" class="h-7 w-auto border border-[#e0e0e0] bg-white px-1"><circle cx="19" cy="14" r="8" fill="#eb001b"/><circle cx="29" cy="14" r="8" fill="#f79e1b" opacity="0.9"/></svg>
                  <svg viewBox="0 0 48 28" class="h-7 w-auto border border-[#e0e0e0] bg-white px-1"><text x="24" y="19" text-anchor="middle" font-family="Inter, sans-serif" font-weight="800" font-size="13" fill="#1434cb">VISA</text></svg>
                </div>
              </div>

              <div class="w-full max-w-md space-y-2">
                <p class="text-xs font-semibold text-[#181818]">En son fırsatları ve daha fazlasını alın</p>
                <form @submit.prevent="subscribe" class="flex">
                  <input v-model="email" type="email" placeholder="E-posta adresinizi girin"
                         class="flex-1 px-3.5 py-2 text-xs bg-white border border-[#d1d5db] focus:outline-none focus:border-[#006ce1]" />
                  <button type="submit" class="px-5 py-2 bg-[#006ce1] hover:bg-[#0056b8] text-white text-xs font-semibold whitespace-nowrap">Kayıt Ol</button>
                </form>
              </div>
            </div>

            <!-- Legal Bottom Bar -->
            <div class="border-t border-[#e0e0e0] py-4 px-4 sm:px-8">
              <div class="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#595959]">
                <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1">
                  <span>©ASUSTeK Computer Inc. Bütün Hakları Saklıdır.</span>
                  <button type="button" @click="$navigate('terms')" class="hover:text-[#006ce1]">Kullanım Koşulları</button>
                  <button type="button" @click="$navigate('privacy')" class="hover:text-[#006ce1]">Gizlilik Koşulları</button>
                  <button type="button" @click="uiStore.cookieModalOpen = true" class="hover:text-[#006ce1]">Çerez Ayarı</button>
                </div>
                <button type="button" @click="uiStore.addToast('Bölge: Türkiye / Dil: Türkçe', 'info')" class="inline-flex items-center gap-1.5 hover:text-[#181818]">
                  <icon-svg name="globe"></icon-svg>
                  <span>Türkiye / Türkçe</span>
                </button>
              </div>
            </div>
          </footer>
        `
      });
