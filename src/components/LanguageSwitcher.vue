<template>
  <div class="language-switcher">
    <el-select
      v-model="currentLocale"
      @change="switchLanguage"
      class="language-select"
      size="default"
      :placeholder="$t('language.switch')"
    >
      <el-option
        v-for="item in languageOptions"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const currentLocale = ref(locale.value)

// 语言选项
const languageOptions = computed(() => [
  { value: 'zh-CN', label: t('language.chinese') },
  { value: 'en-US', label: t('language.english') }
])

onMounted(() => {
  // 从localStorage恢复语言设置
  const savedLocale = localStorage.getItem('locale')
  if (savedLocale) {
    currentLocale.value = savedLocale
    locale.value = savedLocale
  }
})

const switchLanguage = () => {
  locale.value = currentLocale.value
  localStorage.setItem('locale', currentLocale.value)
}
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;

.language-switcher {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 1000;
}

.language-select {
  min-width: 120px;
  
  :deep(.el-input__wrapper) {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    
    &:hover {
      box-shadow: 0 4px 12px rgba(100, 108, 255, 0.2);
    }
  }
  
  :deep(.el-input__inner) {
    font-weight: 500;
  }
}

// 响应式语言切换器
@media (max-width: 768px) {
  .language-switcher {
    top: 15px;
    right: 15px;
  }
  
  .language-select {
    min-width: 100px;
  }
}

@media (min-width: 1024px) {
  .language-switcher {
    top: 25px;
    right: 25px;
  }
  
  .language-select {
    min-width: 130px;
  }
}

@media (min-width: 1440px) {
  .language-switcher {
    top: 30px;
    right: 30px;
  }
  
  .language-select {
    min-width: 140px;
  }
}

@media (min-width: 1920px) {
  .language-switcher {
    top: 40px;
    right: 40px;
  }
  
  .language-select {
    min-width: 150px;
  }
}
</style>
