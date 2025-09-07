<template>
  <div class="current-time">
    <el-card class="time-card" shadow="hover">
      <div class="time-content">
        <!-- <div class="time-header">
          <el-icon class="time-icon">
            <Clock />
          </el-icon>
          <span class="time-label">{{ $t('time.currentTime') }}</span>
        </div> -->
        <div class="time-display">
          <span class="time-text">{{ formattedTime }}</span>
        </div>
        <div class="date-display">
          {{ formattedDate }}
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { Clock } from '@element-plus/icons-vue'
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()
const currentTime = ref(new Date())
let timer = null

// 格式化时间
const formattedTime = computed(() => {
  return currentTime.value.toLocaleTimeString(locale.value, {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })
})

// 格式化日期
const formattedDate = computed(() => {
  const date = currentTime.value
  const isChinese = locale.value === 'zh-CN'
  
  if (isChinese) {
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  } else {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  }
})

// 更新时间
const updateTime = () => {
  currentTime.value = new Date()
}

onMounted(() => {
  // 立即更新一次时间
  updateTime()
  
  // 每秒更新时间
  timer = setInterval(updateTime, 1000)
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;
@use '../styles/mixins' as *;

.current-time {
  position: fixed;
  bottom: 10px;
  left: 16px;
  z-index: 1000;
}

.time-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  min-width: 200px;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  }
}

.time-content {
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.time-header {
  @include center-flex;
  gap: 6px;
  margin-bottom: 8px;
}

.time-icon {
  font-size: 14px;
  color: $primary-color;
}

.time-label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

// .time-display {
//   margin-bottom: 6px;
// }

.time-text {
  font-family: 'Courier New', monospace;
  font-size: 20px;
  font-weight: 700;
  color: $text-color;
  letter-spacing: 1px;
  text-shadow: 0 0 10px rgba(100, 108, 255, 0.3);
}

.date-display {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 400;
  margin-left: 8px;
}

// 响应式设计
@media (max-width: 768px) {
  .current-time {
    bottom: 15px;
    left: 15px;
  }
  
  .time-card {
    min-width: 180px;
  }
  
  .time-text {
    font-size: 18px;
  }
  
  .time-label {
    font-size: 11px;
  }
  
  .date-display {
    font-size: 11px;
  }
}

@media (min-width: 1024px) {
  .current-time {
    bottom: 25px;
    left: 25px;
  }
  
  .time-card {
    min-width: 220px;
  }
  
  .time-text {
    font-size: 22px;
  }
  
  .time-label {
    font-size: 13px;
  }
  
  .date-display {
    font-size: 13px;
  }
}

@media (min-width: 1440px) {
  .current-time {
    bottom: 30px;
    left: 30px;
  }
  
  .time-card {
    min-width: 240px;
  }
  
  .time-text {
    font-size: 24px;
  }
  
  .time-label {
    font-size: 14px;
  }
  
  .date-display {
    font-size: 14px;
  }
}

@media (min-width: 1920px) {
  .current-time {
    bottom: 40px;
    left: 40px;
  }
  
  .time-card {
    min-width: 260px;
  }
  
  .time-text {
    font-size: 26px;
  }
  
  .time-label {
    font-size: 15px;
  }
  
  .date-display {
    font-size: 15px;
  }
}

// 浅色主题
@media (prefers-color-scheme: light) {
  .time-card {
    background: rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(0, 0, 0, 0.1);
  }
  
  .time-text {
    color: $text-color-light;
    text-shadow: 0 0 10px rgba(100, 108, 255, 0.2);
  }
  
  .time-label {
    color: rgba(0, 0, 0, 0.6);
  }
  
  .date-display {
    color: rgba(0, 0, 0, 0.6);
  }
}
</style>
