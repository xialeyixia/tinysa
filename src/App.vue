<script setup>
import HelloWorld from './components/HelloWorld.vue'
import LanguageSwitcher from './components/LanguageSwitcher.vue'
import CurrentTime from './components/CurrentTime.vue'
</script>

<template>
  <div class="app-container">
    <LanguageSwitcher />
    <CurrentTime />
    <div class="logo-container">
      <a href="https://vite.dev" target="_blank">
        <img src="/vite.svg" class="logo" alt="Vite logo" />
      </a>
      <a href="https://vuejs.org/" target="_blank">
        <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
      </a>
    </div>
    <HelloWorld :msg="$t('app.title')" />
  </div>
</template>

<style lang="scss" scoped>
@use './styles/variables' as *;

.app-container {
  width: 100%;
  max-width: 100%;
  position: relative;
}

.logo-container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2em;
  margin: 2em 0;
  flex-wrap: wrap;
}

.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: all 300ms ease;
  border-radius: 12px;
  background: $card-bg;
  backdrop-filter: blur(10px);
  border: 1px solid $border-color;
  
  &:hover {
    filter: drop-shadow(0 0 2em #{$primary-color}aa);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(100, 108, 255, 0.2);
  }
  
  &.vue:hover {
    filter: drop-shadow(0 0 2em #{$secondary-color}aa);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(66, 184, 131, 0.2);
  }
}

// 响应式Logo
@media (max-width: 768px) {
  .logo-container {
    gap: 1em;
    margin: 1em 0;
  }
  
  .logo {
    height: 4em;
    padding: 1em;
  }
}

@media (min-width: 1024px) {
  .logo-container {
    gap: 2.5em;
    margin: 2.5em 0;
  }
  
  .logo {
    height: 7em;
    padding: 1.8em;
  }
}

@media (min-width: 1440px) {
  .logo-container {
    gap: 3em;
    margin: 3em 0;
  }
  
  .logo {
    height: 8em;
    padding: 2em;
  }
}

@media (min-width: 1920px) {
  .logo-container {
    gap: 4em;
    margin: 4em 0;
  }
  
  .logo {
    height: 9em;
    padding: 2.5em;
  }
}

// 浅色主题下的Logo样式
@media (prefers-color-scheme: light) {
  .logo {
    background: $card-bg-light;
    border: 1px solid $border-color-light;
  }
}
</style>
