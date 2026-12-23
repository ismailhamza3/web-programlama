      app.component('stock-pill', {
        props: { stock: Number },
        template: `<app-badge :tone="stock > 0 ? 'green' : 'gray'">{{ stock > 0 ? 'Stokta Var' : 'Stokta Yok' }}</app-badge>`
      });
