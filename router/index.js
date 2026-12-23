
      // =========================================================================
      // 6. SANDBOX-SAFE REACTIVE ROUTER & 3 ROUTE GUARDS
      // =========================================================================
      const router = reactive({
        page: 'home',
        params: {},
        query: {},
        layout: 'default',
        renderMode: 'SSR',
        seq: 0
      });

      function resolveLayoutAndMode(page) {
        if (['login', 'register', 'forgot'].includes(page)) return { layout: 'auth', mode: 'CSR' };
        if (['checkout', 'order-confirmation'].includes(page)) return { layout: 'checkout', mode: 'CSR' };
        if (page.startsWith('account-')) return { layout: 'account', mode: 'CSR' };
        if (page === 'cart') return { layout: 'default', mode: 'CSR' };
        if (['about', 'faq', 'contact', 'privacy', 'returns', 'terms', 'repair', 'not-found'].includes(page)) return { layout: 'default', mode: 'SSG' };
        return { layout: 'default', mode: 'SSR' };
      }

      function navigate(page, params = {}, query = {}) {
        uiStore.mobileMenuOpen = false;
        uiStore.miniCartOpen = false;
        uiStore.quickViewProduct = null;
        uiStore.helpOpen = false;

        // Guard 1: auth
        if (page.startsWith('account-') && !authStore.isAuthenticated()) {
          uiStore.addToast('Hesabım sayfasına erişmek için lütfen giriş yapın.', 'info');
          page = 'login'; params = {}; query = {};
        }
        // Guard 2: guest
        if ((page === 'login' || page === 'register') && authStore.isAuthenticated()) {
          page = 'account-profile'; params = {}; query = {};
        }
        // Guard 3: cart-not-empty
        if (page === 'checkout' && cartStore.items.length === 0) {
          uiStore.addToast('Ödeme adımına geçmek için sepetinizde ürün olmalıdır.', 'info');
          page = 'cart'; params = {}; query = {};
        }

        const meta = resolveLayoutAndMode(page);
        router.page = page;
        router.params = { ...params };
        router.query = { ...query };
        router.layout = meta.layout;
        router.renderMode = meta.mode;
        router.seq += 1;

        try {
          window.location.hash = '/' + page + (params.id ? '/' + params.id : params.slug ? '/' + params.slug : '');
        } catch (_) {}
        safeScrollTop();
      }
