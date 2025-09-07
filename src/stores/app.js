import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
    // 状态
    const loading = ref(false)
    const sidebarCollapsed = ref(false)
    const currentPage = ref('Home')
    const notifications = ref([])

    // 计算属性
    const hasNotifications = computed(() => notifications.value.length > 0)
    const unreadCount = computed(() => notifications.value.filter((n) => !n.read).length)

    // 动作
    const setLoading = (isLoading) => {
        loading.value = isLoading
    }

    const toggleSidebar = () => {
        sidebarCollapsed.value = !sidebarCollapsed.value
    }

    const setCurrentPage = (pageName) => {
        currentPage.value = pageName
    }

    const addNotification = (notification) => {
        const newNotification = {
            id: Date.now(),
            type: 'info',
            title: '',
            message: '',
            read: false,
            timestamp: new Date(),
            ...notification,
        }
        notifications.value.unshift(newNotification)

        // 限制通知数量
        if (notifications.value.length > 10) {
            notifications.value = notifications.value.slice(0, 10)
        }
    }

    const markNotificationAsRead = (id) => {
        const notification = notifications.value.find((n) => n.id === id)
        if (notification) {
            notification.read = true
        }
    }

    const clearAllNotifications = () => {
        notifications.value = []
    }

    const removeNotification = (id) => {
        const index = notifications.value.findIndex((n) => n.id === id)
        if (index > -1) {
            notifications.value.splice(index, 1)
        }
    }

    return {
        // 状态
        loading,
        sidebarCollapsed,
        currentPage,
        notifications,
        // 计算属性
        hasNotifications,
        unreadCount,
        // 动作
        setLoading,
        toggleSidebar,
        setCurrentPage,
        addNotification,
        markNotificationAsRead,
        clearAllNotifications,
        removeNotification,
    }
})
