
      const favoritesStore = reactive({
        ids: safeGet('asus_tr_favorites', ['asus-011', 'asus-001']),
        has(id) { return this.ids.includes(id); },
        toggle(id) {
          if (this.has(id)) {
            this.ids = this.ids.filter(x => x !== id);
            uiStore.addToast('Ürün favorilerden çıkarıldı.', 'info');
          } else {
            this.ids.push(id);
            uiStore.addToast('Ürün favorilere eklendi.', 'success');
          }
          safeSet('asus_tr_favorites', this.ids);
        }
      });
