<template>
  <div class="sidebar">
    <div class="sidebar__item">
      <div class="sidebar__item-caption">Поиск документа</div>
      <div class="sidebar__item-content">
        <input
          v-model="filterValue"
          type="text"
          class="sidebar__item-input"
          placeholder="Введите ID документа"
        />
      </div>
    </div>

    <div class="sidebar__item">
      <div class="sidebar__item-caption">Результаты</div>

      <div class="sidebar__item-content">
        <div class="sidebar__status" v-if="docs === null || docs.length === 0">
          Ничего не найдено
        </div>
        <div class="sidebar__status" v-else-if="isLoading">Загрузка</div>

        <template v-else>
          <DocsSidebarElem
            v-for="item in docs"
            :key="item.id"
            :item="item"
            @emitChooseDoc="$emit('emitChooseDoc', item)"
          />
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import DocsSidebarElem from './DocsSidebarElem.vue';
import type { Document } from '../../types';
import { computed } from 'vue';
// import { onMounted, watch, ref, type Ref } from 'vue';

const props = defineProps<{
  filter: string;
  docs: Document[] | null;
  isLoading: boolean;
}>();

const filterValue = computed({
  get: () => {
    return props.filter;
  },
  set: (value: string) => {
    emit('update:filter', value);
  },
});

const emit = defineEmits<{
  'update:filter': [value: string];
  emitChooseDoc: [value: Document];
}>();
</script>

<style scoped>
.sidebar {
  background-color: var(--main);
  border-right: 1px solid var(--gray1);
  padding: 30px 20px;
  padding-right: 23px;

  .sidebar__status {
    color: var(--gray2);
    font-size: 14px;
  }

  .sidebar__item {
    .sidebar__item-caption {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 15px;
    }

    .sidebar__item-input {
      border: 1px solid var(--gray1);
      height: 49px;
      width: 100%;
      font-size: 14px;
      border-radius: 8px;
      padding: 23px;

      &::placeholder {
        font-size: 14px;
        font-family: 'Montserrat', sans-serif;
      }
    }

    &:not(:last-child) {
      margin-bottom: 30px;
    }
  }
}

@media screen and (max-width: 992px) {
  .sidebar {
    border: none;
  }
}
</style>
