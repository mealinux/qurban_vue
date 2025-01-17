<template>
  <v-text-field
      :label="label"
      :value="value"
      @input="updateValue"
      outlined
      clearable
      :rules="rules"
      :type="type"
      class="custom-text-field"
    ></v-text-field>
</template>

<script>
export default {
  name: 'CustomTextField',
  props: {
    label: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
    rules: {
      type: Array,
      default: () => [],
    },
    type: {
      type: String,
      default: 'text',
    },
  },
  methods: {
    updateValue(value) {
      this.$emit('update:value', value);
    },
  },
};
</script>

<style src="./style.css"></style>
