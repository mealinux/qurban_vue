<template>
  <div class="text-center pa-4">
    <v-dialog
      v-model="dialog"
      max-width="400"
      persistent
    >
      <v-card
        prepend-icon="fas fa-phone-volume"
        :title="donation.phone"
      >

      <v-card-text>
      <v-list lines="one">
        <v-list-item
          title="Bağışçı Adı"
          :subtitle="donation.name"
        ></v-list-item>
        <v-list-item
          title="Bağış Türü"
          :subtitle="donation.donation_type"
        ></v-list-item>
        <v-list-item
          title="Bağışçı Adeti"
          :subtitle="donation.quantity"
        ></v-list-item>
        <v-list-item
          title="Bağışçı Durumu"
          subtitle="Bağışçıyla iletişime geçiliyor..."
        ></v-list-item>
      </v-list>
    </v-card-text>
        <template v-slot:actions>
          <v-spacer></v-spacer>

          <v-btn @click="updateDonation('idle', donation.id)">
            İşlemi İptal Et
          </v-btn>

          <v-btn @click="updateDonation('donation_received', donation.id)" color="green"  prepend-icon="fas fa-check">
            Vekalet Alındı
          </v-btn>
        </template>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
import { useDonationActionDialogStore } from "@/stores/donationActionDialogStore";
import { storeToRefs } from 'pinia';

export default {
  name: "ActionDialog",
  setup(props) {
    const dialogStore = useDonationActionDialogStore()
    const { dialog, donation } = storeToRefs(useDonationActionDialogStore());

    const updateDonation = (status, id) => {
      dialogStore.updateDonation(status, id)
    }

    return { dialog, donation, updateDonation };
  },
};
</script>
