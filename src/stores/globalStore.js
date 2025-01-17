import { defineStore } from 'pinia';
import ApiService from '@/services/apiService';
import { countryCodes } from '@/utils/countryCodes';

export const useGlobalStore = defineStore('globalStore', {
  state: () => ({
    loading: false,
    apiService: null,
  }),
  getters: {
    getCountryCodes(state) {
      return countryCodes.map((item) => {
        return `${item.countryCode} ${item.intCode}`;
      });
    },
    getIntCode(state) {
      return (fullCountryCode) => fullCountryCode.split(' ')[1];
    },
    getQueryParamsFormatted(state){
      return (data) => new URLSearchParams(data).toString();
    }
  },
  actions: {
    setLoading(value) {
      this.loading = value;
    },
    initializeApiService() {
      this.apiService = new ApiService('http://127.0.0.1:8000/api');
    },
  },
});
