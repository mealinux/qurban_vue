import { defineStore } from 'pinia';

export const useExceptionStore = defineStore('exceptionStore', {
  state: () => ({
    errors: [],
  }),
  getters: {
    getErrorMessages(state) {
      return () => Object.values(this.errors).map((item) => item);
    }
  },
  actions: {
    setErrors(value) {
      this.errors = value;
    },
    clearErrors() {
      this.errors = [];
    },
  },
});
