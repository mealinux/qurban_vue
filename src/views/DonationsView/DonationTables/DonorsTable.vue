<template>
  <v-data-table class="data-table" :headers="headers" :items="data" :server-items-length="totalItems" :loading="loading" noDataText="Kayıtlı Bağışçı Yok"
    hide-default-footer> 
    <template v-slot:top>
      <h2>Bağışçı Tablosu</h2> 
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
        <td>{{ item.phone }}</td>
        <td>{{ item.total_donations_count }}</td>
        <td>{{ item.active_donations_count }}</td>
        <td>
          <StatusChip :status="item.status" />
        </td>
        <td>
          <ActionButton :color="getDonorStatus(item).color" :icon="getDonorStatus(item).icon" :donation="item" :onClick="() => getDonations(item)"/>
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
import { useDonorsTableStore } from '@/stores/donorsTableStore';
import { useDonationsTableStore } from '@/stores/donationsTableStore';
import { storeToRefs } from 'pinia';
import { onMounted, onUnmounted, ref } from 'vue';

export default {
  name: "DonorsTable",
  components: { StatusChip, ActionButton },
  setup() {
    const donorsTableStore = useDonorsTableStore();
    const donationsTableStore = useDonationsTableStore();
    const localSearch = ref(donorsTableStore.search);
    const localStatus = ref(donorsTableStore.status);

    const {
      data,
      loading,
      status,
      totalItems,
      lastPage,
      currentPage,
    } = storeToRefs(useDonorsTableStore());

    onMounted(() => {
      donorsTableStore.getDonors();
      donorsTableStore.setupPusher();
    });
    

    onUnmounted(() => {
      donorsTableStore.cleanupPusher();
    });

    const onSearch = () => {
      donorsTableStore.updateSearch(localSearch.value);
    };

    const onStatus = () => {
      donorsTableStore.updateStatus(localStatus.value);
    };

    const onPageChange = (page) => {
      donorsTableStore.updateCurrentPage(page);
    };

    const getDonations = (donor) => {
      if(donor?.status != 'donor_contacted'){
        donorsTableStore.setSelectedDonor(donor);
        donationsTableStore.getDonations();
      }
    }

    const getDonorStatus = (donor) => {
      const donorStatus = 
      donor?.status == 'donor_contacted' ? 
      { color: 'blue', icon: 'fas fa-phone-volume' } : 
      { color: "orange", icon: "fas fa-user" }

      return donorStatus;
    }

    return {
      data,
      headers: donorsTableStore.getHeaders,
      localSearch,
      localStatus,
      onSearch,
      onStatus,
      status,
      statusNames: donorsTableStore.getStatusNames,
      loading,
      totalItems,
      lastPage,
      currentPage,
      onPageChange,
      getDonations,
      getDonorStatus
    }
  },
}
</script>


<style scoped src="./style.css"></style>