<script setup>
import { ref } from 'vue'
import { Plus } from '@element-plus/icons-vue'

defineProps({
  msg: String,
})

const count = ref(0)
</script>

<template>
  <div class="hello-world">
    <h1>{{ msg }}</h1>

    <div class="card">
      <el-button 
        type="primary" 
        @click="count++"
        :icon="Plus"
        size="large"
      >
        {{ $t('common.count') }} is {{ count }}
      </el-button>
      <p>
        {{ $t('common.edit') }}
        <code>components/HelloWorld.vue</code> to test HMR
      </p>
    </div>

    <div class="links-section">
      <p>
        {{ $t('common.checkOut') }}
        <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
          >{{ $t('common.createVue') }}</a
        >, {{ $t('common.createVueDesc') }}
      </p>
      <p>
        {{ $t('common.ideSupportDesc') }}
        <a
          href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
          target="_blank"
          >{{ $t('common.ideSupport') }}</a
        >.
      </p>
      <p class="read-the-docs">{{ $t('common.clickLogos') }}</p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '../styles/variables' as *;

.hello-world {
  width: 100%;
  max-width: 100%;
}

.links-section {
  margin-top: 2em;
  text-align: center;
  
  p {
    margin: 1em 0;
    line-height: 1.6;
  }
}

.read-the-docs {
  color: $text-muted;
  font-style: italic;
  margin-top: 2em;
}

code {
  background: rgba(255, 255, 255, 0.1);
  padding: 0.2em 0.4em;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
}

a {
  color: $primary-color;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
  
  &:hover {
    color: $primary-hover;
    text-decoration: underline;
  }
}

// 响应式链接区域
@media (max-width: 768px) {
  .links-section {
    margin-top: 1.5em;
    
    p {
      margin: 0.8em 0;
      font-size: 0.9em;
    }
  }
  
  .read-the-docs {
    margin-top: 1.5em;
    font-size: 0.9em;
  }
}

@media (min-width: 1024px) {
  .links-section {
    margin-top: 2.5em;
    
    p {
      margin: 1.2em 0;
      font-size: 1.1em;
    }
  }
  
  .read-the-docs {
    margin-top: 2.5em;
    font-size: 1.1em;
  }
}

@media (min-width: 1440px) {
  .links-section {
    margin-top: 3em;
    
    p {
      margin: 1.5em 0;
      font-size: 1.2em;
    }
  }
  
  .read-the-docs {
    margin-top: 3em;
    font-size: 1.2em;
  }
}

@media (min-width: 1920px) {
  .links-section {
    margin-top: 4em;
    
    p {
      margin: 2em 0;
      font-size: 1.3em;
    }
  }
  
  .read-the-docs {
    margin-top: 4em;
    font-size: 1.3em;
  }
}

// 浅色主题下的代码样式
@media (prefers-color-scheme: light) {
  code {
    background: rgba(0, 0, 0, 0.1);
  }
}
</style>
