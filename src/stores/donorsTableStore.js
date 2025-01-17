import { defineStore } from "pinia";
import { ref } from "vue";
import { useGlobalStore } from "@/stores/globalStore";
import { useShowAlertStore } from "@/stores/showAlertStore";
import { useDonationsTableStore } from "@/stores/donationsTableStore";
import { statusNames } from "@/utils/statusNames";
import pusherService from "../services/pusherService";

export const useDonorsTableStore = defineStore("donorsTableStore", {
  state: () => ({
    data: ref([]),
    selectedDonor: ref(null),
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
        { title: "Telefon", key: "phone", sortable: false, align: "start" },
        { title: "Toplam Bağış Adeti", key: "total_donations_count", sortable: false, align: "center" },
        { title: "Aktif Bağış Adeti", key: "active_donations_count", sortable: false, align: "center" },
        { title: "Durumu", key: "status", sortable: false, align: "center" },
        { title: "İşlemler", key: "actions", sortable: false, align: "end" },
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
    setSelectedDonor(value){
      this.selectedDonor = value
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
        this.getDonors();
      }
    },
    updateStatus(value) {
      this.status = value;
      this.getDonors();
    },
    updateCurrentPage(value) {
      this.currentPage = value;
      this.getDonors();
    },
    async getDonors() {
      const globalStore = useGlobalStore();
      const status = this.getStatusKeyByName(this.status);

      this.setLoading(true);
      const donors = await globalStore
        .apiService
        .get("get-donors", {
          page: this.currentPage,
          search: this.search,
          status: status.key,
        });

      if (donors) {
        this.setData(donors?.data);
        this.setMetaData(donors?.meta);
        this.setLoading(false);
      }
    },
    setupPusher() {
      const showAlertStore = useShowAlertStore();
      const donationsTableStore = useDonationsTableStore()

      pusherService.subscribe(
        "refresh-donors-channel",
        "refresh-donors-event",
        (data) => {
          if (data?.isNewDonation) {
            showAlertStore.openShowMessage("Yeni bir bağış yapıldı.", "blue");
          }
          this.getDonors();

          if(this.selectedDonor){
            donationsTableStore.getDonations();
          }
        }
      );
    },
    cleanupPusher() {
      pusherService.unsubscribe("refresh-donors-channel");
    },
  },
});
