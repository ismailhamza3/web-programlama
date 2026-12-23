
      app.component('product-price-block', {
        props: ['price', 'oldPrice', 'discount'],
        template: `
          <div>
            <p class="text-[11px] text-[#595959] mb-0.5">ASUS estore fiyatı</p>
            <div class="flex items-end justify-between gap-2">
              <price-text :price="price" :old-price="oldPrice"></price-text>
              <app-badge v-if="discount > 0" tone="red">-%{{ discount }}</app-badge>
            </div>
          </div>
        `
      });
