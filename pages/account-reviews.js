
      app.component('page-account-reviews', {
        setup() { return { reviews: computed(() => authStore.reviews.filter(r => r.userId === authStore.user?.id)) }; },
        template: `
          <div class="space-y-4">
            <h1 class="text-xl font-bold">Yorumlarım</h1>
            <div v-for="r in reviews" :key="r.id" class="p-4 border border-[#e5e5e5] bg-white space-y-1">
              <div class="flex justify-between text-xs"><button type="button" @click="$navigate('product', { id: r.productId })" class="font-bold text-[#006ce1]">Ürüne Git ›</button><span class="text-gray-400">{{ r.date }}</span></div>
              <rating-stars :value="r.rating"></rating-stars>
              <p class="text-sm text-[#333333]">{{ r.comment }}</p>
            </div>
            <empty-state v-if="!reviews.length" title="Henüz yorumunuz yok" desc="Ürün detay sayfalarından yorum bırakabilirsiniz."></empty-state>
          </div>
        `
      });
