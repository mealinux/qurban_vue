<template>
  <div class="donations-view">
    <DonationsTable />
    <DonorsTable />
  </div>
  <ActionDialog />
  <ShowAlert />
</template>
<script>
import DonationsTable from "../DonationsView/DonationTables/DonationsTable.vue";
import DonorsTable from "../DonationsView/DonationTables/DonorsTable.vue";
import ActionDialog from "@/components/ActionDialog/ActionDialog.vue";
import ShowAlert from "@/components/ShowAlert/ShowAlert.vue";

export default {
  components: { DonationsTable, DonorsTable, ActionDialog, ShowAlert },
  setup() {},
}
</script>


<style scoped src="./style.css"></style>