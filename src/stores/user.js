import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
    // 状态
    const user = ref(null)
    const isLoggedIn = ref(false)
    const preferences = ref({
        theme: 'auto', // auto, light, dark
        language: 'zh-CN',
        notifications: true,
    })

    // 计算属性
    const userName = computed(() => user.value?.name || 'Guest')
    const userAvatar = computed(() => user.value?.avatar || '/default-avatar.png')
    const isDarkMode = computed(() => {
        if (preferences.value.theme === 'auto') {
            return window.matchMedia('(prefers-color-scheme: dark)').matches
        }
        return preferences.value.theme === 'dark'
    })

    // 动作
    const login = (userData) => {
        user.value = userData
        isLoggedIn.value = true
        // 保存到localStorage
        localStorage.setItem('user', JSON.stringify(userData))
    }

    const logout = () => {
        user.value = null
        isLoggedIn.value = false
        localStorage.removeItem('user')
    }

    const updatePreferences = (newPreferences) => {
        preferences.value = { ...preferences.value, ...newPreferences }
        localStorage.setItem('preferences', JSON.stringify(preferences.value))
    }

    const loadUserData = () => {
        // 从localStorage加载用户数据
        const savedUser = localStorage.getItem('user')
        if (savedUser) {
            user.value = JSON.parse(savedUser)
            isLoggedIn.value = true
        }

        // 从localStorage加载偏好设置
        const savedPreferences = localStorage.getItem('preferences')
        if (savedPreferences) {
            preferences.value = { ...preferences.value, ...JSON.parse(savedPreferences) }
        }
    }

    return {
        // 状态
        user,
        isLoggedIn,
        preferences,
        // 计算属性
        userName,
        userAvatar,
        isDarkMode,
        // 动作
        login,
        logout,
        updatePreferences,
        loadUserData,
    }
})
