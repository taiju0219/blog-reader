import { ref } from "vue";
import type { User } from "../type";
export function useUsers() {
  const users = ref<User[]>([]);
  const isLoading = ref(true);
  const error = ref<unknown>(null);
  const fetchUsers = async () => {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/users');
      users.value = await res.json();
    } catch (e) {
      error.value = e;
    } finally {
      isLoading.value = false;
    }
  };
  return { users, isLoading, error, fetchUsers };
}