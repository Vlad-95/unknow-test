import { defineStore } from 'pinia';
import { ref, type Ref } from 'vue';

export const useFilterStore = defineStore('filter', () => {
  const filter: Ref<string> = ref('');

  const setFilter = (value: string) => {
    filter.value = value;
  };

  return { filter, setFilter };
});
