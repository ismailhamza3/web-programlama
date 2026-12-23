
      app.component('product-card', {
        props: { product: { type: Object, required: true } },
        template: `<estore-deal-card :product="product"></estore-deal-card>`
      });
