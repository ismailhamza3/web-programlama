
      const authStore = reactive({
        user: safeGet('asus_tr_user', null),
        users: safeGet('asus_tr_users', [
          { id: 'usr-demo', name: 'Ahmet Yılmaz', email: 'test@asus-klon.edu.tr', password: '123456', phone: '0532 555 12 34' }
        ]),
        addresses: safeGet('asus_tr_addresses', [
          { id: 'addr-1', userId: 'usr-demo', title: 'Ev Adresim', fullName: 'Ahmet Yılmaz', phone: '0532 555 12 34', city: 'İstanbul', district: 'Kadıköy', detail: 'Caferağa Mah. Moda Cad. No: 42 D: 8' }
        ]),
        orders: safeGet('asus_tr_orders', [
          {
            id: 'ORD-2026-4108', userId: 'usr-demo', date: '18.12.2026', status: 'Teslim Edildi',
            items: [{ id: 'asus-054', name: 'ROG Strix Scope RX Optik Klavye', variant: 'Standart', price: 4999, qty: 1, image: OFFICIAL_ASUS_IMAGES.kb_scope, fallbackKind: 'keyboard' }],
            subtotal: 4999, discount: 0, shipping: 0, total: 4999,
            address: { title: 'Ev Adresim', city: 'İstanbul', district: 'Kadıköy', detail: 'Caferağa Mah. Moda Cad. No: 42 D: 8' }
          }
        ]),
        reviews: safeGet('asus_tr_reviews', [
          { id: 'rev-1', productId: 'asus-031', userId: 'usr-other', userName: 'Kerem D.', rating: 5, comment: 'RTX 4090 performansı 4K oyunlarda kusursuz.', date: '15.12.2026' },
          { id: 'rev-2', productId: 'asus-001', userId: 'usr-demo', userName: 'Ahmet Yılmaz', rating: 5, comment: 'Zenbook 14 OLED çok hafif, ekranı ve pil ömrü harika.', date: '12.12.2026' }
        ]),
        persist() {
          safeSet('asus_tr_user', this.user);
          safeSet('asus_tr_users', this.users);
          safeSet('asus_tr_addresses', this.addresses);
          safeSet('asus_tr_orders', this.orders);
          safeSet('asus_tr_reviews', this.reviews);
        },
        isAuthenticated() { return !!this.user; },
        login(email, password) {
          const u = this.users.find(x => x.email.toLowerCase() === String(email || '').trim().toLowerCase() && x.password === password);
          if (!u) return { ok: false, error: 'E-posta veya şifre hatalı.' };
          this.user = { id: u.id, name: u.name, email: u.email, phone: u.phone || '' };
          this.persist();
          return { ok: true };
        },
        demoLogin() { return this.login('test@asus-klon.edu.tr', '123456'); },
        register(name, email, password) {
          const cleanEmail = String(email || '').trim().toLowerCase();
          if (this.users.some(x => x.email.toLowerCase() === cleanEmail)) {
            return { ok: false, error: 'Bu e-posta adresi zaten kayıtlı.' };
          }
          const created = { id: 'usr-' + Date.now(), name: name.trim(), email: cleanEmail, password, phone: '' };
          this.users.push(created);
          this.user = { id: created.id, name: created.name, email: created.email, phone: '' };
          this.persist();
          return { ok: true };
        },
        logout() { this.user = null; this.persist(); },
        userAddresses() { return this.user ? this.addresses.filter(a => a.userId === this.user.id) : []; },
        saveAddress(addr) {
          if (!this.user) return;
          if (addr.id) {
            const idx = this.addresses.findIndex(a => a.id === addr.id);
            if (idx !== -1) this.addresses[idx] = { ...addr, userId: this.user.id };
          } else {
            this.addresses.push({ ...addr, id: 'addr-' + Date.now(), userId: this.user.id });
          }
          this.persist();
        },
        deleteAddress(id) { this.addresses = this.addresses.filter(a => a.id !== id); this.persist(); },
        userOrders() { return this.user ? this.orders.filter(o => o.userId === this.user.id) : []; },
        addOrder(order) { this.orders.unshift(order); this.persist(); },
        addReview(productId, rating, comment) {
          if (!this.user) return;
          this.reviews.unshift({
            id: 'rev-' + Date.now(), productId, userId: this.user.id, userName: this.user.name,
            rating: Number(rating), comment: comment.trim(), date: new Date().toLocaleDateString('tr-TR')
          });
          this.persist();
        }
      });
