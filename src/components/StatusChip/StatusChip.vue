<template>
  <v-chip :color="statusColor">
    {{ statusLabel }}
  </v-chip>
</template>

<script>
import { useDonationStatusStore } from "@/stores/donationStatusStore";
import { computed } from "vue";

export default {
  name: "StatusChip",
  props: {
    status: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const statusStore = useDonationStatusStore();

    const statusData = computed(() => statusStore.getStatusByKey(props.status));
    const statusLabel = computed(() => statusData.value.label || "Bilinmiyor");
    const statusColor = computed(() => statusData.value.color || "grey");

    return { statusLabel, statusColor };
  },
};
</script>
