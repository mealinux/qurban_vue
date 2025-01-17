import { defineStore } from "pinia";
import { statusNames } from "@/utils/statusNames";
import { useGlobalStore } from "@/stores/globalStore";
import { useDonationActionDialogStore } from "@/stores/donationActionDialogStore";
import { useDonationsTableStore } from "@/stores/donationsTableStore";

export const useDonationActionButtonStore = defineStore(
  "donationActionButtonStore",
  {
    state: () => ({
      statusNames: statusNames,
    }),
    actions: {
      async getDonation(donation) {
        const globalStore = useGlobalStore();
        const dialogStore = useDonationActionDialogStore();
        const donationsTableStore = useDonationsTableStore();

        if (donation.status == "idle") {
          const dataDonation = await globalStore
            .apiService
            .get(`get-donation/${donation.id}`);

          if (dataDonation) {
            dialogStore.openDialog(dataDonation.data);
            donationsTableStore.getDonations()
          }
        }
      },
    },
  }
);
