import { defineStore } from 'pinia';
import { useGlobalStore } from '@/stores/globalStore';
import { useDonationTypesStore } from '@/stores/donationTypesStore';
import { useShowAlertStore } from "@/stores/showAlertStore";

export const useFormStore = defineStore('formStore', {
  state: () => ({
    donorName: '',
    fullCountryCode: 'TR +90',
    donorPhone: '',
    donationQuantity: 1,
    donationType: null
  }),
  actions: {
    initialize() {
      this.fetchDonations();
    },

    setDonorName(value) {
      this.donorName = value;
    },
    setDonorPhone(value) {
      this.donorPhone = value;
    },
    setDonationQuantity(value) {
      this.donationQuantity = value;
    },
    setDonationType(value) {
      this.donationType = value;
    },
    setFullCountryCode(value) {
      this.fullCountryCode = value;
    },
    clearFields() {
      this.donorName = '';
      this.fullCountryCode = 'TR +90',
      this.donorPhone = '';
      this.donationQuantity = 1;
      this.donationType = null;
    },

    async fetchDonations() {
      const globalStore = useGlobalStore();
      const donationTypesStore = useDonationTypesStore();

      const data = await globalStore.apiService.get('get-donation-types')
      
      donationTypesStore.setDonationTypes(data?.data ?? []);
    },

    async sendDonation(data) {
      const globalStore = useGlobalStore();
      const showAlertStore = useShowAlertStore()

      const resp = await globalStore.apiService.post('create-donation', data);

      if (resp) {
        showAlertStore.openShowMessage('Bağış başarıyla oluşturuldu.', 'green')
        this.clearFields();
      }
    }
  },
});
