<script setup lang = "ts">
import type { Post } from '../type';
defineProps<{
  posts: Post[];
}>();
</script>

<template>
  <ul v-if = "posts.length > 0">
    <li v-for="post in posts" :key = "post.id">
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
    </li>
  </ul>
  <p v-else>ユーザーを選択してください</p>
</template>