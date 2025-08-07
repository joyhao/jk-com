<script setup lang="ts">
import { ref } from "vue";
interface Test {
  name: string;
}
const count = ref(0);

const name = ref<Test>({
  name: "-----",
});
</script>

<template>
  <h1>test {{ name }}</h1>

  <div class="card">
    <button type="button" @click="count++">count is {{ count }}</button>
  </div>
</template>

<style scoped>
h1 {
  color: blue;
}
.card {
  border: 1px solid #ddd;
}
</style>
