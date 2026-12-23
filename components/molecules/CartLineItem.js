
      app.component('cart-line-item', {
        props: ['item'],
        emits: ['update-qty', 'remove'],
        template: `
          <div class="flex items-center gap-3 p-3 border border-[#e5e5e5] bg-white">
            <button type="button" @click="$navigate('product', { id: item.id })" class="w-20 h-16 shrink-0 bg-[#f5f5f5] p-1.5">
              <product-image :src="item.image" :alt="item.name" :fallback-kind="item.fallbackKind"></product-image>
            </button>
            <div class="flex-1 min-w-0">
              <button type="button" @click="$navigate('product', { id: item.id })" class="text-left text-sm font-semibold text-[#181818] hover:text-[#006ce1] line-clamp-1">{{ item.name }}</button>
              <p class="text-xs text-[#595959]">{{ item.variant }}</p>
              <div class="mt-2 flex items-center justify-between gap-2 flex-wrap">
                <quantity-selector :model-value="item.qty" @update:model-value="$emit('update-qty', $event)"></quantity-selector>
                <span class="text-sm font-bold text-[#181818]">{{ $formatTL(item.price * item.qty) }}</span>
              </div>
            </div>
            <button type="button" @click="$emit('remove')" class="text-gray-400 hover:text-red-600 p-1" aria-label="Sil"><icon-svg name="x"></icon-svg></button>
          </div>
        `
      });
