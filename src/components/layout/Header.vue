<template>
  <header class="header">
    <div class="header__wrap">
      <div class="header__logo">MyApp</div>
      <div class="header__user">Username</div>
    </div>
  </header>
</template>

<script setup lang="ts"></script>

<style scoped>
.header {
  padding: 0 0 32px;

  .header__wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
  }

  .header__logo {
    font-size: 35px;
    font-weight: 700;
  }

  .header__user {
    font-size: 16px;
  }
}
</style>
