
      // =========================================================================
      // 7. APP INITIALIZATION
      // =========================================================================
      const app = createApp({
        setup() {
          const activeLayoutComponent = computed(() => 'layout-' + router.layout);
          const activePageComponent = computed(() => {
            if (['about', 'faq', 'contact', 'privacy', 'returns', 'terms', 'repair'].includes(router.page)) return 'page-static';
            return 'page-' + router.page;
          });
          const routerKey = computed(() => router.page + '-' + JSON.stringify(router.params) + '-' + JSON.stringify(router.query));
          return { activeLayoutComponent, activePageComponent, routerKey };
        }
      });

      app.config.globalProperties.$formatTL = formatTL;
      app.config.globalProperties.$navigate = navigate;
      app.config.globalProperties.$router = router;
