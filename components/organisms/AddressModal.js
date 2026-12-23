
      app.component('address-modal', {
        setup() {
          const form = reactive({ id: null, title: '', fullName: '', phone: '', city: 'İstanbul', district: '', detail: '' });
          const errors = reactive({});
          watch(() => uiStore.editingAddress, (a) => {
            Object.keys(errors).forEach(k => delete errors[k]);
            if (a) Object.assign(form, a);
            else Object.assign(form, { id: null, title: '', fullName: authStore.user?.name || '', phone: '', city: 'İstanbul', district: '', detail: '' });
          });
          const save = () => {
            Object.keys(errors).forEach(k => delete errors[k]);
            if (!form.title.trim()) errors.title = 'Başlık zorunlu.';
            if (!form.fullName.trim()) errors.fullName = 'Ad soyad zorunlu.';
            if (!form.district.trim()) errors.district = 'İlçe zorunlu.';
            if (!form.detail.trim()) errors.detail = 'Açık adres zorunlu.';
            if (Object.keys(errors).length) return;
            authStore.saveAddress({ ...form });
            uiStore.addressModalOpen = false;
            uiStore.addToast('Adres kaydedildi.', 'success');
          };
          return { uiStore, form, errors, save };
        },
        template: `
          <transition name="fade">
            <div v-if="uiStore.addressModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55" @click.self="uiStore.addressModalOpen = false">
              <div class="bg-white max-w-md w-full p-6 shadow-2xl space-y-4">
                <div class="flex justify-between items-center"><h3 class="text-lg font-bold">{{ form.id ? 'Adresi Düzenle' : 'Yeni Adres Ekle' }}</h3><button type="button" @click="uiStore.addressModalOpen = false"><icon-svg name="x"></icon-svg></button></div>
                <form @submit.prevent="save" class="space-y-3">
                  <form-field label="Adres Başlığı" :error="errors.title"><app-input v-model="form.title" placeholder="Ev, İş vb."></app-input></form-field>
                  <div class="grid grid-cols-2 gap-3">
                    <form-field label="Ad Soyad" :error="errors.fullName"><app-input v-model="form.fullName"></app-input></form-field>
                    <form-field label="Telefon"><app-input v-model="form.phone" placeholder="05XX..."></app-input></form-field>
                  </div>
                  <div class="grid grid-cols-2 gap-3">
                    <form-field label="İl"><app-input v-model="form.city"></app-input></form-field>
                    <form-field label="İlçe" :error="errors.district"><app-input v-model="form.district"></app-input></form-field>
                  </div>
                  <form-field label="Açık Adres" :error="errors.detail"><app-input v-model="form.detail"></app-input></form-field>
                  <div class="flex justify-end gap-2 pt-2">
                    <app-button variant="outlineGray" @click="uiStore.addressModalOpen = false">İptal</app-button>
                    <app-button type="submit">Kaydet</app-button>
                  </div>
                </form>
              </div>
            </div>
          </transition>
        `
      });
