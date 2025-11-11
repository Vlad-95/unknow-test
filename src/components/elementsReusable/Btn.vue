<template>
  <button type="button" class="btn" :class="btnClass">{{ text }}</button>
</template>

<script setup lang="ts">
import { computed } from 'vue';

defineOptions({
  inheritAttrs: true,
});

const props = defineProps<{ text: string; type?: string }>();

const btnClass = computed(() => {
  switch (props.type) {
    case 'danger':
      return 'btn_danger';
    default:
      return 'btn_primary';
  }
});
</script>

<style scoped>
.btn {
  border-radius: 8px;
  font-family: 'Montserrat', sans-serif;
  font-size: 14px;
  padding: 6px 27px;
  background-color: var(--white);
  cursor: pointer;
  transition: 0.3s;

  &.btn_primary {
    border: 1px solid var(--blue);
    color: var(--blue);

    &:hover {
      background-color: var(--blue);
      color: var(--white);
    }
  }

  &.btn_danger {
    border: 1px solid var(--red);
    color: var(--red);

    &:hover {
      background-color: var(--red);
      color: var(--white);
    }
  }

  &[disabled] {
    opacity: 0.2;
    pointer-events: none;
  }
}
</style>
