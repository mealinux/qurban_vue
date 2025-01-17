<template>
  <v-data-table class="data-table" :headers="headers" :items="data" :server-items-length="totalItems" :loading="loading" noDataText="Seçilmiş Bağış Yok"
    hide-default-footer>
    <template v-slot:top>
      <h2>Bağış Tablosu</h2> 
      <v-card-title class="card-title">
        <v-select density="compact" label="Filtre (Bağış Durumu)" v-model="localStatus" @update:model-value="onStatus"
          :items="statusNames"></v-select>

        <v-spacer></v-spacer>

        <v-text-field v-model="localSearch" @input="onSearch" density="compact" label="Ara"
          prepend-inner-icon="fas fa-search" flat></v-text-field>
      </v-card-title>
    </template>
    <template v-slot:body="{ items }">
      <tr v-for="item in items" :key="item.id">
        <td>{{ item.name }}</td>
        <td>{{ item.phone }}</td>
        <td>{{ item.donation_type }}</td>
        <td>{{ item.quantity }}</td>
        <td>
          <StatusChip :status="item.status" />
        </td>
        <td>
          <ActionButton :icon="getColorAndIcon(item.status).icon" :color="getColorAndIcon(item.status).color" :onClick="() => getDonation(item)"/>
        </td>
      </tr>
    </template>
    <template v-slot:bottom>
      <div class="pagination">
        <v-pagination v-model="currentPage" :length="lastPage" @update:model-value="onPageChange"
        prevIcon="fas fa-arrow-left" nextIcon="fas fa-arrow-right"></v-pagination>
      </div>
    </template>
  </v-data-table>
</template>
<script>
import StatusChip from "@/components/StatusChip/StatusChip.vue";
import ActionButton from "@/components/ActionButton/ActionButton.vue";
import { useDonationsTableStore } from '@/stores/donationsTableStore';
import { storeToRefs } from 'pinia';
import { onMounted, onUnmounted, ref } from 'vue';
import { useDonationStatusStore } from "@/stores/donationStatusStore";

export default {
  name: "DonationsTable",
  components: { StatusChip, ActionButton },
  setup() {
    const statusStore = useDonationStatusStore();
    const donationsTableStore = useDonationsTableStore();
    const localSearch = ref(donationsTableStore.search);
    const localStatus = ref(donationsTableStore.status);

    const {
      data,
      totalItems,
      loading,
      lastPage,
      currentPage
    } = storeToRefs(useDonationsTableStore());

    onMounted(() => {
      donationsTableStore.setupPusher();
    });

    onUnmounted(() => {
      donationsTableStore.cleanupPusher();
    });

    const onSearch = () => {
      donationsTableStore.updateSearch(localSearch.value);
    };

    const onStatus = () => {
      donationsTableStore.updateStatus(localStatus.value);
    };

    const onPageChange = (page) => {
      donationsTableStore.updateCurrentPage(page);
    };

    const getDonation = (donation) => {
      donationsTableStore.getDonation(donation)
    } 

    const getColorAndIcon = (status) => {
      const actionData = statusStore.getStatusByKey(status)

      return {
        icon: actionData.icon || "fas fa-times",
        color: actionData.color || "grey"
      }
    }
    
    return {
      data,
      headers: donationsTableStore.getHeaders,
      localSearch,
      localStatus,
      onSearch,
      onStatus,
      statusNames: donationsTableStore.getStatusNames,
      loading,
      totalItems,
      lastPage,
      currentPage,
      onPageChange,
      getDonation,
      getColorAndIcon,
    }
  },
}
</script>


<style scoped src="./style.css"></style>