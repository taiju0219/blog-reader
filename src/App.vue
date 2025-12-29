<script setup lang = "ts">
import { onMounted, ref } from 'vue';
import { useUsers } from './composable/useUsers';
import { usePosts } from './composable/usePosts';
import UserList from './components/UserList.vue';
import PostList from './components/PostList.vue';
const { users, isLoading: isLoadingUsers, fetchUsers } = useUsers();
const { posts, isLoading: isLoadingPosts, fetchPostsByUserId } = usePosts();
onMounted(() => {
  fetchUsers();
});
const selectedUserId = ref<number | null>(null);
const onUserSelect = (id: number) => {
  selectedUserId.value = id
  fetchPostsByUserId(id);
};
</script>

<template>
  <h1>ブログ記事リーダー</h1>
  <div class = "main-container">
    <div class = "sidebar">
      <p v-if = "isLoadingUsers">ユーザーを読み込み中...</p>
      <UserList v-else :users = "users" :selected-id= "selectedUserId" @select = "onUserSelect"/>
    </div>
    <div class = "content">
      <p v-if = "isLoadingPosts">記事を読み込み中...</p>
      <PostList v-else :posts = "posts"/>
    </div>
  </div>
</template>

<style scoped>
.main-container {
  display: flex; /* 横並びにする魔法 */
  gap: 20px;     /* 間の隙間 */
}

.sidebar {
  width: 30%;    /* 左側はちょっと狭く */
  border-right: 1px solid #ccc; /* 区切り線 */
  padding-right: 20px;
}

.content {
  width: 70%;    /* 右側は広く */
}
</style>