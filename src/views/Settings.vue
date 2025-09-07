<template>
  <div class="settings-page">
    <div class="settings-header">
      <h1>{{ $t('settings.title') }}</h1>
      <p class="settings-subtitle">{{ $t('settings.subtitle') }}</p>
    </div>

    <div class="settings-content">
      <el-row :gutter="24">
        <el-col :xs="24" :sm="24" :md="12" :lg="8">
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <el-icon><Setting /></el-icon>
                <span>{{ $t('settings.general.title') }}</span>
              </div>
            </template>
            
            <div class="setting-item">
              <label>{{ $t('settings.general.language') }}</label>
              <el-select 
                v-model="currentLanguage" 
                @change="changeLanguage"
                style="width: 100%"
              >
                <el-option
                  v-for="lang in languages"
                  :key="lang.value"
                  :label="lang.label"
                  :value="lang.value"
                />
              </el-select>
            </div>

            <div class="setting-item">
              <label>{{ $t('settings.general.theme') }}</label>
              <el-radio-group v-model="currentTheme" @change="changeTheme">
                <el-radio value="auto">{{ $t('settings.general.auto') }}</el-radio>
                <el-radio value="light">{{ $t('settings.general.light') }}</el-radio>
                <el-radio value="dark">{{ $t('settings.general.dark') }}</el-radio>
              </el-radio-group>
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12" :lg="8">
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <el-icon><Bell /></el-icon>
                <span>{{ $t('settings.notifications.title') }}</span>
              </div>
            </template>
            
            <div class="setting-item">
              <label>{{ $t('settings.notifications.enable') }}</label>
              <el-switch 
                v-model="notificationsEnabled"
                @change="toggleNotifications"
              />
            </div>

            <div class="setting-item">
              <label>{{ $t('settings.notifications.sound') }}</label>
              <el-switch 
                v-model="soundEnabled"
                :disabled="!notificationsEnabled"
                @change="toggleSound"
              />
            </div>

            <div class="setting-item">
              <label>{{ $t('settings.notifications.desktop') }}</label>
              <el-switch 
                v-model="desktopNotifications"
                :disabled="!notificationsEnabled"
                @change="toggleDesktopNotifications"
              />
            </div>
          </el-card>
        </el-col>

        <el-col :xs="24" :sm="24" :md="12" :lg="8">
          <el-card class="settings-card">
            <template #header>
              <div class="card-header">
                <el-icon><User /></el-icon>
                <span>{{ $t('settings.account.title') }}</span>
              </div>
            </template>
            
            <div class="setting-item">
              <label>{{ $t('settings.account.username') }}</label>
              <el-input 
                v-model="username"
                :placeholder="$t('settings.account.usernamePlaceholder')"
                @change="updateUsername"
              />
            </div>

            <div class="setting-item">
              <label>{{ $t('settings.account.email') }}</label>
              <el-input 
                v-model="email"
                :placeholder="$t('settings.account.emailPlaceholder')"
                @change="updateEmail"
              />
            </div>

            <div class="setting-item">
              <el-button type="primary" @click="saveSettings">
                {{ $t('settings.account.save') }}
              </el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <div class="settings-actions">
      <el-button @click="goBack">
        <el-icon><ArrowLeft /></el-icon>
        {{ $t('common.back') }}
      </el-button>
      <el-button type="primary" @click="resetSettings">
        <el-icon><Refresh /></el-icon>
        {{ $t('settings.reset') }}
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useUserStore } from '../stores/user'
import { useAppStore } from '../stores/app'
import { 
  Setting, 
  Bell, 
  User, 
  ArrowLeft, 
  Refresh 
} from '@element-plus/icons-vue'

const router = useRouter()
const { t, locale } = useI18n()
const userStore = useUserStore()
const appStore = useAppStore()

// 响应式数据
const currentLanguage = ref(locale.value)
const currentTheme = ref(userStore.preferences.theme)
const notificationsEnabled = ref(userStore.preferences.notifications)
const soundEnabled = ref(true)
const desktopNotifications = ref(false)
const username = ref('')
const email = ref('')

// 语言选项
const languages = computed(() => [
  { value: 'zh-CN', label: t('language.chinese') },
  { value: 'en-US', label: t('language.english') }
])

// 方法
const changeLanguage = (lang) => {
  locale.value = lang
  userStore.updatePreferences({ language: lang })
  appStore.addNotification({
    type: 'success',
    title: t('settings.notifications.languageChanged'),
    message: t('settings.notifications.languageChangedDesc')
  })
}

const changeTheme = (theme) => {
  userStore.updatePreferences({ theme })
  appStore.addNotification({
    type: 'info',
    title: t('settings.notifications.themeChanged'),
    message: t('settings.notifications.themeChangedDesc')
  })
}

const toggleNotifications = (enabled) => {
  userStore.updatePreferences({ notifications: enabled })
  if (!enabled) {
    soundEnabled.value = false
    desktopNotifications.value = false
  }
}

const toggleSound = (enabled) => {
  // 这里可以添加声音设置逻辑
  console.log('Sound notifications:', enabled)
}

const toggleDesktopNotifications = (enabled) => {
  // 这里可以添加桌面通知设置逻辑
  console.log('Desktop notifications:', enabled)
}

const updateUsername = (value) => {
  username.value = value
}

const updateEmail = (value) => {
  email.value = value
}

const saveSettings = () => {
  // 这里可以添加保存设置到后端的逻辑
  appStore.addNotification({
    type: 'success',
    title: t('settings.notifications.saved'),
    message: t('settings.notifications.savedDesc')
  })
}

const resetSettings = () => {
  // 重置所有设置
  currentLanguage.value = 'zh-CN'
  currentTheme.value = 'auto'
  notificationsEnabled.value = true
  soundEnabled.value = true
  desktopNotifications.value = false
  username.value = ''
  email.value = ''
  
  userStore.updatePreferences({
    language: 'zh-CN',
    theme: 'auto',
    notifications: true
  })
  
  appStore.addNotification({
    type: 'warning',
    title: t('settings.notifications.reset'),
    message: t('settings.notifications.resetDesc')
  })
}

const goBack = () => {
  router.go(-1)
}

onMounted(() => {
  // 加载用户数据
  userStore.loadUserData()
  username.value = userStore.userName
})
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;
@use '../styles/mixins' as *;

.settings-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.settings-header {
  text-align: center;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 3rem;
    margin-bottom: 1rem;
    color: $text-color;
  }
  
  .settings-subtitle {
    font-size: 1.2rem;
    color: rgba(255, 255, 255, 0.8);
    max-width: 600px;
    margin: 0 auto;
  }
}

.settings-content {
  margin-bottom: 3rem;
}

.settings-card {
  height: 100%;
  margin-bottom: 1.5rem;
  
  .card-header {
    @include center-flex;
    gap: 0.5rem;
    font-weight: 600;
    color: $text-color;
  }
}

.setting-item {
  margin-bottom: 1.5rem;
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: $text-color;
  }
  
  &:last-child {
    margin-bottom: 0;
  }
}

.settings-actions {
  @include center-flex;
  gap: 1rem;
  flex-wrap: wrap;
}

// 响应式设计
@include respond-below(mobile) {
  .settings-page {
    padding: 1rem;
  }
  
  .settings-header h1 {
    font-size: 2rem;
  }
  
  .settings-actions {
    flex-direction: column;
    align-items: stretch;
    
    .el-button {
      width: 100%;
    }
  }
}

@include respond-to(tablet) {
  .settings-header h1 {
    font-size: 2.5rem;
  }
}

@include respond-to(desktop) {
  .settings-header h1 {
    font-size: 3.5rem;
  }
}
</style>
