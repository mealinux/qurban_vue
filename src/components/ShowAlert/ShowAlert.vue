<template>
  <div class="text-center">
    <v-snackbar
      v-model="showMessage"
      timeout="4000"
      :color="color"
    >
      {{ message }}

      <template v-slot:actions>
        <v-btn
          color="gray"
          @click="showMessage = false"
        >
          Close
        </v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script>
import { useShowAlertStore } from '@/stores/showAlertStore';
import { storeToRefs } from 'pinia';

export default {
  name: 'ShowAlert',
  setup(){
    const { showMessage, message, color } = storeToRefs(useShowAlertStore())

    return {
      showMessage,
      message,
      color
    }
  }
};
</script>

<style scoped src="./style.css"></style>