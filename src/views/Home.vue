<template>
  <div class="home-page">
    <div class="hero-section">
      <h1>{{ $t('home.title') }}</h1>
      <p class="hero-description">{{ $t('home.description') }}</p>
      
      <div class="action-buttons">
        <el-button type="primary" size="large" @click="goToAbout">
          {{ $t('home.learnMore') }}
        </el-button>
        <el-button size="large" @click="goToSettings">
          {{ $t('home.settings') }}
        </el-button>
      </div>
    </div>

    <div class="features-section">
      <h2>{{ $t('home.features.title') }}</h2>
      <div class="features-grid">
        <div class="feature-card" v-for="feature in features" :key="feature.id">
          <el-icon class="feature-icon">
            <component :is="feature.icon" />
          </el-icon>
          <h3>{{ feature.title }}</h3>
          <p>{{ feature.description }}</p>
        </div>
      </div>
    </div>

    <div class="stats-section">
      <h2>{{ $t('home.stats.title') }}</h2>
      <div class="stats-grid">
        <div class="stat-item" v-for="stat in stats" :key="stat.label">
          <div class="stat-value">{{ stat.value }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { 
  Star, 
  Setting, 
  Globe, 
  Clock, 
  Palette, 
  Shield 
} from '@element-plus/icons-vue'

const router = useRouter()
const { t } = useI18n()

// 功能特性
const features = computed(() => [
  {
    id: 1,
    icon: 'Globe',
    title: t('home.features.i18n.title'),
    description: t('home.features.i18n.description')
  },
  {
    id: 2,
    icon: 'Palette',
    title: t('home.features.responsive.title'),
    description: t('home.features.responsive.description')
  },
  {
    id: 3,
    icon: 'Clock',
    title: t('home.features.realtime.title'),
    description: t('home.features.realtime.description')
  },
  {
    id: 4,
    icon: 'Shield',
    title: t('home.features.modern.title'),
    description: t('home.features.modern.description')
  }
])

// 统计数据
const stats = computed(() => [
  {
    value: '100%',
    label: t('home.stats.uptime')
  },
  {
    value: '2+',
    label: t('home.stats.languages')
  },
  {
    value: '4+',
    label: t('home.stats.devices')
  },
  {
    value: '∞',
    label: t('home.stats.possibilities')
  }
])

const goToAbout = () => {
  router.push('/about')
}

const goToSettings = () => {
  router.push('/settings')
}
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;
@use '../styles/mixins' as *;

.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.hero-section {
  text-align: center;
  margin-bottom: 4rem;
  
  h1 {
    font-size: 3.5rem;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, $primary-color, $secondary-color);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .hero-description {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    margin-bottom: 2rem;
    max-width: 600px;
    margin-left: auto;
    margin-right: auto;
  }
  
  .action-buttons {
    @include center-flex;
    gap: 1rem;
    flex-wrap: wrap;
  }
}

.features-section {
  margin-bottom: 4rem;
  
  h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: 2.5rem;
  }
  
  .features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
  }
  
  .feature-card {
    @include card-style;
    padding: 2rem;
    text-align: center;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: translateY(-5px);
    }
    
    .feature-icon {
      font-size: 3rem;
      color: $primary-color;
      margin-bottom: 1rem;
    }
    
    h3 {
      margin-bottom: 1rem;
      color: $text-color;
    }
    
    p {
      color: rgba(255, 255, 255, 0.7);
      line-height: 1.6;
    }
  }
}

.stats-section {
  h2 {
    text-align: center;
    margin-bottom: 3rem;
    font-size: 2.5rem;
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 2rem;
  }
  
  .stat-item {
    @include card-style;
    padding: 2rem;
    text-align: center;
    
    .stat-value {
      font-size: 3rem;
      font-weight: 700;
      color: $primary-color;
      margin-bottom: 0.5rem;
    }
    
    .stat-label {
      color: rgba(255, 255, 255, 0.7);
      font-size: 1.1rem;
    }
  }
}

// 响应式设计
@include respond-below(mobile) {
  .home-page {
    padding: 1rem;
  }
  
  .hero-section h1 {
    font-size: 2.5rem;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@include respond-to(tablet) {
  .hero-section h1 {
    font-size: 3rem;
  }
}

@include respond-to(desktop) {
  .hero-section h1 {
    font-size: 4rem;
  }
}
</style>
