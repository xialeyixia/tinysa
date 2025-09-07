<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <div class="error-code">404</div>
      <h1>{{ $t('notFound.title') }}</h1>
      <p class="error-message">{{ $t('notFound.message') }}</p>
      
      <div class="action-buttons">
        <el-button type="primary" size="large" @click="goHome">
          <el-icon><HomeFilled /></el-icon>
          {{ $t('notFound.goHome') }}
        </el-button>
        <el-button size="large" @click="goBack">
          <el-icon><ArrowLeft /></el-icon>
          {{ $t('notFound.goBack') }}
        </el-button>
      </div>
    </div>
    
    <div class="floating-elements">
      <div class="floating-element" v-for="i in 6" :key="i" :style="{ animationDelay: `${i * 0.5}s` }">
        <el-icon><Star /></el-icon>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { HomeFilled, ArrowLeft, Star } from '@element-plus/icons-vue'

const router = useRouter()
const { t } = useI18n()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;
@use '../styles/mixins' as *;

.not-found-page {
  min-height: 100vh;
  @include center-flex;
  position: relative;
  overflow: hidden;
}

.not-found-content {
  text-align: center;
  z-index: 2;
  position: relative;
  
  .error-code {
    font-size: 8rem;
    font-weight: 900;
    background: linear-gradient(135deg, $primary-color, $secondary-color);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 1rem;
    text-shadow: 0 0 30px rgba(100, 108, 255, 0.3);
  }
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    color: $text-color;
  }
  
  .error-message {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 2rem;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
  }
  
  .action-buttons {
    @include center-flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
}

.floating-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
  
  .floating-element {
    position: absolute;
    color: rgba(100, 108, 255, 0.3);
    font-size: 2rem;
    animation: float 6s ease-in-out infinite;
    
    &:nth-child(1) { top: 20%; left: 10%; }
    &:nth-child(2) { top: 30%; right: 15%; }
    &:nth-child(3) { top: 60%; left: 20%; }
    &:nth-child(4) { top: 70%; right: 25%; }
    &:nth-child(5) { top: 40%; left: 5%; }
    &:nth-child(6) { top: 80%; right: 10%; }
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 0.8;
  }
}

// 响应式设计
@include respond-below(mobile) {
  .not-found-content {
    .error-code {
      font-size: 6rem;
    }
    
    h1 {
      font-size: 2rem;
    }
    
    .error-message {
      font-size: 1rem;
    }
  }
  
  .floating-elements .floating-element {
    font-size: 1.5rem;
  }
}

@include respond-to(tablet) {
  .not-found-content {
    .error-code {
      font-size: 7rem;
    }
    
    h1 {
      font-size: 2.2rem;
    }
  }
}

@include respond-to(desktop) {
  .not-found-content {
    .error-code {
      font-size: 9rem;
    }
    
    h1 {
      font-size: 3rem;
    }
  }
}
</style>
