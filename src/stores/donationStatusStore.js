import { defineStore } from 'pinia';
import { statusNames } from "@/utils/statusNames";

export const useDonationStatusStore = defineStore('donationStatusStore', {
  state: () => ({
    statusNames: statusNames,
  }),
  getters: {
    getStatusByKey(state){
      return (key) => state.statusNames.find((status) => status.key === key) || {}
    }
  },
});
