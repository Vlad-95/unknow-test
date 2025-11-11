<template>
  <div class="docs-plate">
    <div class="docs-plate__wrap">
      <DocsSidebar
        :filter="filter"
        :isLoading="isLoading"
        :docs="docs"
        @update:filter="updateFilter"
        @emitChooseDoc="chooseDoc = $event"
      />
      <DocsContent :doc="chooseDoc" />
    </div>
  </div>
</template>

<script setup lang="ts">
import DocsSidebar from './DocsSidebar.vue';
import DocsContent from './DocsContent.vue';
import type { Document } from '../../types';
import { useDocsFilter } from '../../composables/useDocsFilter';
import { ref, watch, type Ref } from 'vue';
const { docs, isLoading, error, filter, updateFilter } = useDocsFilter();

watch(error, () => {
  alert(error.value);
});

const chooseDoc: Ref<Document | null> = ref(null);
</script>

<style scoped>
.docs-plate {
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  background-color: var(--white);

  .docs-plate__wrap {
    display: grid;
    grid-template-columns: 0.29fr 1fr;
    min-height: calc(100vh - 154px);
  }
}

@media screen and (max-width: 992px) {
  .docs-plate {
    .docs-plate__wrap {
      grid-template-columns: 1fr;
    }
  }
}
</style>
