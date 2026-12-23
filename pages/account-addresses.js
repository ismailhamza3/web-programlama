
      app.component('page-account-addresses', {
        setup() { return { addresses: computed(() => authStore.userAddresses()), uiStore, authStore }; },
        template: `
          <div class="space-y-4">
            <div class="flex justify-between items-center"><h1 class="text-xl font-bold">Adreslerim</h1><app-button size="sm" @click="uiStore.editingAddress = null; uiStore.addressModalOpen = true">+ Yeni Adres</app-button></div>
            <div v-for="a in addresses" :key="a.id" class="p-4 border border-[#e5e5e5] bg-white flex justify-between items-start">
              <div><p class="font-bold text-sm">{{ a.title }}</p><p class="text-xs text-[#595959]">{{ a.fullName }} • {{ a.phone }}</p><p class="text-xs text-[#595959]">{{ a.detail }}, {{ a.district }} / {{ a.city }}</p></div>
              <div class="flex gap-2 text-xs"><button type="button" @click="uiStore.editingAddress = a; uiStore.addressModalOpen = true" class="text-[#006ce1] font-semibold">Düzenle</button><button type="button" @click="authStore.deleteAddress(a.id)" class="text-red-600 font-semibold">Sil</button></div>
            </div>
          </div>
        `
      });
