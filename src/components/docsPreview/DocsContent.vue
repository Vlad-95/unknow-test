<template>
  <div class="preview">
    <div class="preview__status" v-if="!doc">
      Выберите документ, чтобы посмотреть его содержимое
    </div>
    <div class="preview__wrap" v-else>
      <div class="preview__image">
        <img
          :src="doc.image ? doc.image : '/img/big-doc_no-image.png'"
          alt=""
        />
      </div>
      <div class="preview__content">
        <div class="preview__block">
          <div class="preview__block-caption">{{ doc.name }}</div>

          <div class="preview__btns">
            <Btn text="Скачать" @click="downloadHandler" />
            <Btn
              text="Удалить"
              type="danger"
              :disabled="!doc.image"
              @click="removeHandler"
            />
          </div>
        </div>

        <div class="preview__block">
          <div class="preview__block-caption">Описание</div>

          <div class="preview__descr">
            <Wysiwyg>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </Wysiwyg>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Btn from '../elementsReusable/Btn.vue';
import Wysiwyg from '../elementsReusable/Wysiwyg.vue';
import type { Document } from '../../types';
import { downloadTextAsFile } from '../../utils/downloadUtils';

const props = defineProps<{ doc: Document | null }>();

const downloadHandler = () => {
  if (!props.doc) return;
  const content = `Название: ${props.doc.name}\n\n${
    props.doc.description || 'Содержимое документа'
  }`;

  // Формируем имя файла (убираем недопустимые символы)
  const filename = `${props.doc.name.replace(
    /[^a-zA-Z0-9а-яА-ЯёЁ\s]/g,
    ''
  )}.txt`;

  downloadTextAsFile(content, filename);
};
const removeHandler = () => {
  console.log('remove');
};
</script>

<style scoped>
.preview {
  padding: 27px 28px;

  .preview__status {
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--gray2);
    font-size: 14px;
    text-align: center;
    height: 100%;
  }

  .preview__wrap {
    display: grid;
    grid-template-columns: 0.965fr 1fr;
    gap: 61px;
  }

  .preview__image {
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--gray1);
    overflow: hidden;

    img {
      max-width: 100%;
      max-height: 100%;
    }
  }

  .preview__block {
    .preview__block-caption {
      font-size: 16px;
      font-weight: 600;
      margin-bottom: 16px;
    }

    &:not(:last-child) {
      margin-bottom: 49px;
    }
  }

  .preview__btns {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 17px;
  }
}

@media screen and (max-width: 768px) {
  .preview {
    .preview__wrap {
      grid-template-columns: 1fr;
    }
  }
}
</style>
