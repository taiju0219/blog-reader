<script setup lang = "ts">
import type { User } from '../type';
defineProps<{
  users: User[];
  selectedId: number | null;
}>();
const emit = defineEmits<{
  (e: 'select', id: number): void
}>();
</script>

<template>
  <ul class = "user-list">
    <li  v-for="user in users" :key = "user.id">
      <button @click = "emit('select', user.id)" :class = "{ active: user.id === selectedId }">{{ user.name }}</button>
    </li>
  </ul>
</template>

<style scoped>
button {
  width: 100%;
  text-align: left;
  padding: 10px;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: all 0.2s;
}

button:hover {
  background-color: #f0f0f0;
}

/* ★ 選択中のデザイン */
button.active {
  background-color: #42b883; /* Vueグリーン */
  color: white;
  font-weight: bold;
}
</style>