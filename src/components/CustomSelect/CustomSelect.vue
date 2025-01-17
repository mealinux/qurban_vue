<template>
  <v-select
    v-model="selectedValue"
    :items="items"
    :label="label"
    class="custom-select"
    required
  ></v-select>
</template>

<script>
import { computed } from "vue";
import { useFormStore } from "@/stores/formStore";

export default {
  name: "CustomcSelect",
  props: {
    type: {
      type: String,
      required: true,
    },
    items: {
      type: Array,
      required: true,
    },
    label: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const formStore = useFormStore();

    const selectedValue = computed({
      get: () => formStore[props.type],
      set: (value) => {
        formStore[props.type] = value
      },
    });

    return {
      selectedValue,
    };
  },
};
</script>

<style scoped src="./style.css"></style>