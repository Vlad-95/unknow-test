<template>
  <div class="item" @click="handleClick">
    <div class="item__image">
      <img
        :src="item.image ? item.image : '/img/small-doc_no-image.png'"
        alt=""
      />
    </div>

    <div class="item__content">
      <div class="item__caption">{{ item.name }}</div>
      <div class="item__label">12 MB</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Document } from '../../types';
// import { getDoc } from '../../api/api';

const props = defineProps<{ item: Document }>();
const emit = defineEmits<{ emitChooseDoc: [value: Document] }>();

const handleClick = async () => {
  // const doc = await getDoc(props.item.id);
  emit('emitChooseDoc', props.item);
};
</script>

<style scoped>
.item {
  display: flex;
  background-color: var(--white);
  box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.1);
  border-radius: 10px;
  overflow: hidden;
  cursor: pointer;

  .item__image {
    border-right: 1px solid var(--gray1);
    width: 70px;
    min-width: 70px;
    /* height: 70px; */
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  .item__content {
    transition: 0.3s;
    padding: 16px 15px 10px;
    display: flex;
    flex-direction: column;
    gap: 7px;
    width: 100%;
  }

  .item__caption {
    font-size: 14px;
    font-weight: 600;
    transition: 0.3s;
    color: var(--black);
  }

  .item__label {
    font-size: 14px;
    font-weight: 400;
    transition: 0.3s;
    color: var(--gray2);
  }

  &:hover {
    .item__content {
      background-color: var(--blue);
    }

    .item__caption,
    .item__label {
      color: var(--white);
    }
  }

  &:not(:last-child) {
    margin-bottom: 18px;
  }
}
</style>
