
      // =========================================================================
      // 4. 5 REACTIVE STORES (Pinia Pattern + Safe localStorage Persistence)
      // =========================================================================
      const uiStore = reactive({
        miniCartOpen: false,
        mobileMenuOpen: false,
        quickViewProduct: null,
        authModalOpen: false,
        addressModalOpen: false,
        editingAddress: null,
        cookieModalOpen: false,
        architectureModalOpen: false,
        helpOpen: false,
        toasts: [],
        addToast(message, type = 'success') {
          const id = Date.now() + Math.random();
          this.toasts.push({ id, message, type });
          setTimeout(() => { this.toasts = this.toasts.filter(t => t.id !== id); }, 3200);
        },
        removeToast(id) { this.toasts = this.toasts.filter(t => t.id !== id); }
      });
