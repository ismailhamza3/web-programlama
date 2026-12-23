
      app.component('page-account-profile', {
        setup() { return { authStore }; },
        template: `
          <div class="border border-[#e5e5e5] p-6 space-y-4">
            <h1 class="text-xl font-bold">ASUS Hesabım — Profilim</h1>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div class="p-4 bg-[#f5f5f5]"><p class="text-xs text-[#595959]">Ad Soyad</p><p class="font-bold">{{ authStore.user?.name }}</p></div>
              <div class="p-4 bg-[#f5f5f5]"><p class="text-xs text-[#595959]">E-posta</p><p class="font-bold">{{ authStore.user?.email }}</p></div>
              <div class="p-4 bg-[#f5f5f5]"><p class="text-xs text-[#595959]">Siparişlerim</p><p class="font-bold">{{ authStore.userOrders().length }}</p></div>
              <div class="p-4 bg-[#f5f5f5]"><p class="text-xs text-[#595959]">Kayıtlı Adresler</p><p class="font-bold">{{ authStore.userAddresses().length }}</p></div>
            </div>
          </div>
        `
      });
