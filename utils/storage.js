
      // =========================================================================
      // 2. SAFE STORAGE, SCROLL & TURKISH FORMAT HELPERS
      // =========================================================================
      function safeGet(key, fallback) {
        try {
          const raw = window.localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (_) {
          return fallback;
        }
      }
      function safeSet(key, val) {
        try {
          window.localStorage.setItem(key, JSON.stringify(val));
        } catch (_) {}
      }
      function safeScrollTop() {
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (_) {}
      }
