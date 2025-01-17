<template>
  <v-alert class="alert" v-if="exceptionStore.getErrorMessages().length > 0" closable type="error" variant="tonal">
    <ul>
      <li v-for="(item, index) in exceptionStore.getErrorMessages()" :key="index">{{ index + 1 }}. {{ item[0] }}</li>
    </ul>
  </v-alert>
</template>

<script>
import { useExceptionStore } from '@/stores/exceptionStore';

export default {
  name: 'ExceptionCard',
  setup() {
    const exceptionStore = useExceptionStore();

    return {
      exceptionStore,
    };
  },
};
</script>

<style scoped src="./style.css"></style>