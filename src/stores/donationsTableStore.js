import { defineStore } from "pinia";
import { ref } from "vue";
import { useGlobalStore } from "@/stores/globalStore";
import { useShowAlertStore } from "@/stores/showAlertStore";
import { useDonationActionDialogStore } from "@/stores/donationActionDialogStore";
import { useDonorsTableStore } from "@/stores/donorsTableStore";
import { statusNames } from "@/utils/statusNames";
import pusherService from "../services/pusherService";

export const useDonationsTableStore = defineStore("donationsTableStore", {
  state: () => ({
    data: ref([]),
    search: "",
    status: "Yeni Bağış",
    totalItems: ref(0),
    firstPage: ref(1),
    lastPage: ref(1),
    currentPage: ref(1),
    isPreviousPageActive: ref(false),
    isNextPageActive: ref(false),
    loading: ref(false)
  }),
  getters: {
    getHeaders(state) {
      return [
        { title: "Bağışçı Adı", align: "start", sortable: false, key: "name" },
        { title: "Telefon", key: "phone", sortable: false, align: "center" },
        { title: "Bağış Türü", key: "donation_type", sortable: false, align: "center" },
        { title: "Bağış Adeti", key: "quantity", sortable: false, align: "center" },
        { title: "Durumu", key: "status", sortable: false, align: "end" },
      ];
    },
    getStatusNames(state) {
      return statusNames.map((item) => item.label);
    },
    getStatusKeyByName(state) {
      return (key) => statusNames.find((status) => status.label == key);
    },
  },
  actions: {
    setData(value) {
      this.data = value;
    },
    setLoading(value){
      this.loading = value
    },
    setMetaData(value) {
      this.firstPage = value.from;
      this.lastPage = value.last_page;
      this.totalItems = value.total;
    },
    updateSearch(value) {
      this.search = value;

      if (this.search.length == 0 || this.search.length > 2) {
        this.getDonations();
      }
    },
    updateStatus(value) {
      this.status = value;
      this.getDonations();
    },
    updateCurrentPage(value) {
      this.currentPage = value;
      this.getDonations();
    },
    async getDonation(donation) {
      const globalStore = useGlobalStore();
      const dialogStore = useDonationActionDialogStore();

      if (donation?.status == "idle") {
        const dataDonation = await globalStore
          .apiService
          .get(`get-donation/${donation.id}`);

        if (dataDonation) {
          dialogStore.openDialog(dataDonation.data);
          this.getDonations();
        }
      }
    },
    async getDonations() {
      const globalStore = useGlobalStore();
      const donorsTableStore = useDonorsTableStore();
      const status = this.getStatusKeyByName(this.status);
      this.setLoading(true);

      const donations = await globalStore.apiService.get(`get-donations/${donorsTableStore.selectedDonor.id}`, {
        page: this.currentPage,
        search: this.search,
        status: status.key,
      });

      if (donations) {
        this.setData(donations?.data);
        this.setMetaData(donations?.meta);
        this.setLoading(false);
      }
    },
    setupPusher() {
      const showAlertStore = useShowAlertStore();
      const donorsTableStore = useDonorsTableStore();

      pusherService.subscribe(
        "refresh-donations-channel",
        "refresh-donations-event",
        (data) => {
          if (data?.isNewDonation) {
            showAlertStore.openShowMessage("Yeni bir bağış yapıldı.", "blue");
          }
          this.getDonations();
          donorsTableStore.getDonors();
        }
      );
    },
    cleanupPusher() {
      pusherService.unsubscribe("refresh-donations-channel");
    },
  },
});
