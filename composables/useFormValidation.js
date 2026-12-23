      function useFormValidation() {
        return {
          isEmail: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v || '').trim()),
          isRequired: (v) => String(v || '').trim().length > 0,
          minLen: (v, n) => String(v || '').trim().length >= n
        };
      }
