<template>
  <v-btn class="ma-2" :color="color" :icon="icon" @click="onClick" density="comfortable"></v-btn>
</template>

<script>
export default {
  name: "ActionButton",
  props: {
    color: {
      type: String,
      required: true,
    },
    icon: {
      type: String,
      required: true
    },  
    onClick: {
      type: Function,
      required: true
    }
  }
};
</script>
