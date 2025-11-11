<template>
  <div class="wysiwyg">
    <slot />
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.wysiwyg {
  & > *:first-child {
    margin-top: 0;
  }

  & > *:last-child {
    margin-bottom: 0;
  }

  &:deep(p) {
    font-size: 14px;
    color: var(--gray2);
  }
}
</style>
