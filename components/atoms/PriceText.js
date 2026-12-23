      app.component('price-text', {
        props: { price: Number, oldPrice: Number, large: Boolean },
        template: `
          <div class="flex flex-col">
            <span v-if="oldPrice && oldPrice > price" class="text-xs text-[#767676] line-through">{{ $formatTL(oldPrice) }}</span>
            <span :class="['font-bold text-[#181818]', large ? 'text-2xl sm:text-3xl' : 'text-[19px] leading-tight']">{{ $formatTL(price) }}</span>
          </div>
        `
      });
