
      // =========================================================================
      // 11. 4 LAYOUTS (default, auth, checkout, account)
      // =========================================================================
      app.component('layout-default', {
        template: `<div class="min-h-screen flex flex-col"><header-bar></header-bar><main class="flex-1"><slot></slot></main><footer-bar></footer-bar></div>`
      });
