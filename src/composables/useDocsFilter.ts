import { computed, ref, type Ref } from 'vue';
import { useDebounceFn } from '@vueuse/core';
import type { Document } from '../types/index';
import { useFilterStore } from '../stores/useFilterStore';
import { getDocs } from '../api/api';

export function useDocsFilter() {
  const docs: Ref<Document[] | null> = ref(null);
  const isLoading: Ref<boolean> = ref(false);
  const error: Ref<string | null> = ref(null);

  const filterStore = useFilterStore();

  const fetchDocs = async (query: string = '') => {
    isLoading.value = true;
    error.value = null;

    try {
      const response = await getDocs(query);
      docs.value = response.data.result;
    } catch (err) {
      error.value = 'Ошибка при загрузке документов';
    } finally {
      isLoading.value = false;
    }
  };

  const debouncedSearch = useDebounceFn((searchValue: string) => {
    fetchDocs(searchValue);
  }, 300);

  const updateFilter = (value: string) => {
    filterStore.setFilter(value);

    if (value.trim() === '') {
      docs.value = null;
    } else {
      debouncedSearch(value);
    }
  };

  // Отфильтрованные документы (client-side фильтрация как fallback)
  const filteredDocs = computed(() => {
    if (!docs.value) return null;

    if (!filterStore.filter) return docs.value;

    return docs.value.filter(
      (doc) => doc.id === parseInt(filterStore.filter)
      // doc.name.toLowerCase().includes(filterStore.filter.toLowerCase())
    );
  });

  // Загружаем документы при инициализации
  // onMounted(() => {
  //   fetchDocs();
  // });

  return {
    docs: filteredDocs,
    isLoading,
    error,
    filter: computed(() => filterStore.filter),
    updateFilter,
    fetchDocs,
  };
}
