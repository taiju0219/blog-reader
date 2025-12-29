import { ref } from "vue";
import type { Post } from "../type";
export function usePosts () {
  const posts = ref<Post[]>([]);
  const isLoading = ref(false);
  const error = ref<unknown>(null);
  const fetchPostsByUserId = async (userId: number) => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
      posts.value = await res.json()
    } catch (e) {
      error.value = e;
    } finally {
      isLoading.value = false;
    }
  }
  return { posts, isLoading, error, fetchPostsByUserId }
};