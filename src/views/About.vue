<template>
  <div class="about-page">
    <div class="about-header">
      <h1>{{ $t('about.title') }}</h1>
      <p class="about-subtitle">{{ $t('about.subtitle') }}</p>
    </div>

    <div class="about-content">
      <div class="content-section">
        <h2>{{ $t('about.technology.title') }}</h2>
        <div class="tech-stack">
          <div class="tech-item" v-for="tech in techStack" :key="tech.name">
            <el-icon class="tech-icon">
              <component :is="tech.icon" />
            </el-icon>
            <div class="tech-info">
              <h3>{{ tech.name }}</h3>
              <p>{{ tech.description }}</p>
              <el-tag :type="tech.type">{{ tech.version }}</el-tag>
            </div>
          </div>
        </div>
      </div>

      <div class="content-section">
        <h2>{{ $t('about.features.title') }}</h2>
        <div class="features-list">
          <div class="feature-item" v-for="feature in features" :key="feature.id">
            <el-icon class="feature-icon">
              <Check />
            </el-icon>
            <span>{{ feature }}</span>
          </div>
        </div>
      </div>

      <div class="content-section">
        <h2>{{ $t('about.team.title') }}</h2>
        <p>{{ $t('about.team.description') }}</p>
        
        <div class="team-stats">
          <div class="stat-card" v-for="stat in teamStats" :key="stat.label">
            <div class="stat-number">{{ stat.value }}</div>
            <div class="stat-text">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="back-button">
      <el-button type="primary" @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        {{ $t('common.back') }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { 
  Check, 
  ArrowLeft,
  Vue,
  Vite,
  ElementPlus,
  Language,
  Monitor
} from '@element-plus/icons-vue'

const router = useRouter()
const { t } = useI18n()

// 技术栈
const techStack = computed(() => [
  {
    name: 'Vue 3',
    description: t('about.technology.vue.description'),
    version: '3.5.18',
    icon: 'Vue',
    type: 'success'
  },
  {
    name: 'Vite',
    description: t('about.technology.vite.description'),
    version: '7.1.2',
    icon: 'Vite',
    type: 'warning'
  },
  {
    name: 'Element Plus',
    description: t('about.technology.element.description'),
    version: '2.4.4',
    icon: 'ElementPlus',
    type: 'primary'
  },
  {
    name: 'Vue Router',
    description: t('about.technology.router.description'),
    version: '4.2.5',
    icon: 'Language',
    type: 'info'
  },
  {
    name: 'Pinia',
    description: t('about.technology.pinia.description'),
    version: '2.1.7',
    icon: 'Monitor',
    type: 'danger'
  }
])

// 功能特性
const features = computed(() => [
  t('about.features.i18n'),
  t('about.features.responsive'),
  t('about.features.realtime'),
  t('about.features.modern'),
  t('about.features.typescript'),
  t('about.features.pwa')
])

// 团队统计
const teamStats = computed(() => [
  {
    value: '1',
    label: t('about.team.developers')
  },
  {
    value: '5+',
    label: t('about.team.components')
  },
  {
    value: '100%',
    label: t('about.team.opensource')
  }
])

const goBack = () => {
  router.go(-1)
}
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;
@use '../styles/mixins' as *;

.about-page {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem;
}

.about-header {
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: $text-color;
  }
  
  .about-subtitle {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    max-width: 600px;
    margin: 0 auto;
  }
}

.about-content {
  .content-section {
    margin-bottom: 3rem;
    
    h2 {
      font-size: 2rem;
      margin-bottom: 1.5rem;
      color: $text-color;
      border-bottom: 2px solid $primary-color;
      padding-bottom: 0.5rem;
    }
  }
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  
  .tech-item {
    @include card-style;
    padding: 1.5rem;
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    transition: transform 0.3s ease;
    
    &:hover {
      transform: translateY(-3px);
    }
    
    .tech-icon {
      font-size: 2.5rem;
      color: $primary-color;
      margin-top: 0.5rem;
    }
    
    .tech-info {
      flex: 1;
      
      h3 {
        margin-bottom: 0.5rem;
        color: $text-color;
      }
      
      p {
        color: rgba(255, 255, 255, 0.7);
        margin-bottom: 1rem;
        line-height: 1.5;
      }
    }
  }
}

.features-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
  
  .feature-item {
    @include center-flex;
    gap: 0.5rem;
    padding: 1rem;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 8px;
    border-left: 4px solid $primary-color;
    
    .feature-icon {
      color: $primary-color;
      font-size: 1.2rem;
    }
    
    span {
      color: $text-color;
      font-weight: 500;
    }
  }
}

.team-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
  
  .stat-card {
    @include card-style;
    padding: 2rem;
    text-align: center;
    
    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: $primary-color;
      margin-bottom: 0.5rem;
    }
    
    .stat-text {
      color: rgba(255, 255, 255, 0.7);
      font-size: 1.1rem;
    }
  }
}

.back-button {
  text-align: center;
  margin-top: 3rem;
}

// 响应式设计
@include respond-below(mobile) {
  .about-page {
    padding: 1rem;
  }
  
  .about-header h1 {
    font-size: 2rem;
  }
  
  .tech-stack {
    grid-template-columns: 1fr;
  }
  
  .features-list {
    grid-template-columns: 1fr;
  }
  
  .team-stats {
    grid-template-columns: repeat(2, 1fr);
  }
}

@include respond-to(tablet) {
  .about-header h1 {
    font-size: 2.5rem;
  }
}

@include respond-to(desktop) {
  .about-header h1 {
    font-size: 3.5rem;
  }
}
</style>
