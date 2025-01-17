import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useDonationTypesStore = defineStore('donationTypesStore', {
  state: () => ({
    donationTypes: ref([])
  }),
  getters : {
    names(state) {
      return this.donationTypes.map((item) => item.name);
    },
    getIdByName(state) {
      return (name) => this.donationTypes.find((item) => item.name === name).id;
    }
  },
  actions: {
    setDonationTypes(value) {
      this.donationTypes = value;
    },
  },
});
