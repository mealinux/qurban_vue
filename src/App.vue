<template>
   <div
      class="app-container"
    >
    <router-view />
</div>
</template>

<script>
export default {
  name: 'App',
};
</script>

<style scoped>
.app-container {
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: var(--primary-color);
  min-height: 100vh;
}
</style>
