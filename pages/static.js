
      app.component('page-static', {
        setup() {
          const openFaq = ref(0);
          const faqs = [
            { q: 'Kargo ücreti ne kadardır?', a: '5.000 TL ve üzeri tüm ASUS E-Store siparişlerinde kargo ücretsizdir.' },
            { q: 'ASUS Kusursuz Güvence nedir?', a: 'Cihazınızı satın alma sonrası kaydederek 4000 TL değerinde ek koruma avantajından yararlanabilirsiniz.' },
            { q: 'Garanti süresi nedir?', a: 'Tüm ASUS ürünleri 2 yıl resmi ASUS Türkiye garantisi kapsamındadır; seçili ProArt modellerinde 5 yıl garanti sunulur.' },
            { q: 'İade koşulları nelerdir?', a: 'Teslim tarihinden itibaren 14 gün içinde koşulsuz iade hakkınız vardır.' }
          ];
          const titles = {
            about: 'Hakkımızda',
            faq: 'Sürücü, Rehber ve Sıkça Sorulan Sorular',
            contact: 'İletişim',
            privacy: 'Gizlilik Koşulları',
            returns: 'İade ve Değişim Koşulları',
            terms: 'Kullanım Koşulları',
            repair: 'Onarım Durumu Sorgula'
          };
          const form = reactive({ name: '', email: '', message: '' });
          const serialQuery = ref('');
          const serialResult = ref(null);
          const checkSerial = () => {
            if (serialQuery.value.trim().length < 5) {
              uiStore.addToast('Lütfen en az 5 karakterli bir RMA / Seri Numarası girin.', 'error');
              return;
            }
            serialResult.value = { code: serialQuery.value.trim().toUpperCase(), status: 'Test ve Kalite Kontrol Aşamasında (Simüle)', center: 'ASUS Türkiye Yetkili Servisi — İstanbul' };
          };
          const send = () => {
            if (!form.name.trim() || !form.email.includes('@') || !form.message.trim()) { uiStore.addToast('Tüm alanları doldurun.', 'error'); return; }
            form.name = ''; form.email = ''; form.message = '';
            uiStore.addToast('Mesajınız alındı (simüle).', 'success');
          };
          return { router, titles, faqs, openFaq, form, send, serialQuery, serialResult, checkSerial };
        },
        template: `
          <div class="max-w-3xl mx-auto px-4 sm:px-6 py-10 space-y-6">
            <breadcrumb-bar :items="[{ label: titles[router.page] || 'Bilgilendirme' }]"></breadcrumb-bar>
            <h1 class="text-3xl font-semibold">{{ titles[router.page] }}</h1>

            <div v-if="router.page === 'faq'" class="space-y-3">
              <accordion-item v-for="(f, i) in faqs" :key="i" :title="f.q" :open="openFaq === i" @toggle="openFaq = openFaq === i ? -1 : i">{{ f.a }}</accordion-item>
            </div>

            <div v-else-if="router.page === 'repair'" class="bg-[#f5f5f5] border border-[#e5e5e5] p-6 space-y-4">
              <p class="text-sm text-[#595959]">RMA veya cihaz seri numaranızı girerek onarım durumunuzu sorgulayın (simülasyon).</p>
              <form @submit.prevent="checkSerial" class="flex flex-col sm:flex-row gap-2">
                <app-input v-model="serialQuery" placeholder="Örn: TR2026ASUS01"></app-input>
                <app-button type="submit">Sorgula</app-button>
              </form>
              <div v-if="serialResult" class="p-4 bg-white border border-emerald-200 text-sm space-y-1">
                <p class="font-bold text-[#006ce1]">Kayıt: {{ serialResult.code }}</p>
                <p><strong>Durum:</strong> {{ serialResult.status }}</p>
                <p><strong>Servis Merkezi:</strong> {{ serialResult.center }}</p>
              </div>
            </div>

            <form v-else-if="router.page === 'contact'" @submit.prevent="send" class="bg-[#f5f5f5] border border-[#e5e5e5] p-6 space-y-4">
              <form-field label="Ad Soyad"><app-input v-model="form.name"></app-input></form-field>
              <form-field label="E-posta"><app-input v-model="form.email" type="email"></app-input></form-field>
              <form-field label="Mesajınız"><app-input v-model="form.message"></app-input></form-field>
              <app-button type="submit">Gönder</app-button>
            </form>

            <div v-else class="bg-[#f5f5f5] border border-[#e5e5e5] p-6 text-sm text-[#333333] leading-relaxed space-y-2">
              <p>ASUS Türkiye resmi sitesi klonu, Web Programlama dersi dönem projesi kapsamında Vue 3 Composition API, Atomic Design ve duyarlı e-ticaret mimarisini göstermek amacıyla hazırlanmıştır.</p>
            </div>
          </div>
        `
      });
