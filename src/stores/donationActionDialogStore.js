import { defineStore } from "pinia";
import { ref } from "vue";
import { useGlobalStore } from "@/stores/globalStore";
import { useDonationsTableStore } from "@/stores/donationsTableStore";

export const useDonationActionDialogStore = defineStore(
  "donationActionDialogStore",
  {
    state: () => ({
      dialog: ref(false),
      donation: ref({}),
    }),
    actions: {
      openDialog(donation) {
        this.dialog = true;
        this.donation = donation;
      },
      closeDialog() {
        this.dialog = false;
      },
      async updateDonation(status, id) {
        const globalStore = useGlobalStore();
        const donationsTableStore = useDonationsTableStore();

        if (this.donation.status == "donor_contacted") {
          const resp = await globalStore
            .apiService
            .post(`update-donation/${id}`, { status });

          if (resp) {
            this.closeDialog()
            donationsTableStore.getDonations()
          }
        }
      },
    },
  }
);
