
      const cartStore = reactive({
        items: safeGet('asus_tr_cart', []),
        couponCode: safeGet('asus_tr_coupon', ''),
        persist() {
          safeSet('asus_tr_cart', this.items);
          safeSet('asus_tr_coupon', this.couponCode);
        },
        addItem(product, variantLabel = 'Standart', price = null, qty = 1) {
          const unitPrice = price !== null ? price : product.price;
          const found = this.items.find(i => i.id === product.id && i.variant === variantLabel);
          if (found) found.qty += qty;
          else this.items.push({ id: product.id, name: product.name, image: product.image, fallbackKind: product.fallbackKind, variant: variantLabel, price: unitPrice, qty });
          this.persist();
          uiStore.addToast(`${product.name} sepete eklendi.`, 'success');
        },
        updateQty(id, variant, qty) {
          const item = this.items.find(i => i.id === id && i.variant === variant);
          if (!item) return;
          if (qty <= 0) this.removeItem(id, variant);
          else { item.qty = qty; this.persist(); }
        },
        removeItem(id, variant) {
          this.items = this.items.filter(i => !(i.id === id && i.variant === variant));
          this.persist();
        },
        clear() { this.items = []; this.couponCode = ''; this.persist(); },
        applyCoupon(code) {
          const c = String(code || '').trim().toUpperCase();
          if (c === 'ASUS10') { this.couponCode = 'ASUS10'; this.persist(); return { ok: true, msg: 'ASUS10 uygulandı (%10 indirim).' }; }
          if (c === 'TUFKAMP') { this.couponCode = 'TUFKAMP'; this.persist(); return { ok: true, msg: 'TUFKAMP uygulandı (%15 indirim).' }; }
          if (c === 'ESTORE1000') { this.couponCode = 'ESTORE1000'; this.persist(); return { ok: true, msg: 'ESTORE1000 uygulandı (1.000 TL indirim).' }; }
          return { ok: false, msg: 'Geçersiz kupon. Geçerli kodlar: ASUS10, TUFKAMP, ESTORE1000' };
        },
        itemCount() { return this.items.reduce((s, i) => s + i.qty, 0); },
        subtotal() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); },
        discount() {
          if (this.couponCode === 'ASUS10') return Math.round(this.subtotal() * 0.10);
          if (this.couponCode === 'TUFKAMP') return Math.round(this.subtotal() * 0.15);
          if (this.couponCode === 'ESTORE1000') return this.subtotal() >= 1000 ? 1000 : 0;
          return 0;
        },
        shipping() {
          const sub = this.subtotal() - this.discount();
          return sub <= 0 ? 0 : (sub >= 5000 ? 0 : 199);
        },
        total() { return Math.max(0, this.subtotal() - this.discount() + this.shipping()); }
      });
