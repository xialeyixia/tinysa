import { createApp } from 'vue'
import './style.scss'
import App from './App.vue'
import i18n from './i18n/index.js'
import router from './router/index.js'
import pinia from './stores/index.js'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

// 注册Element Plus
app.use(ElementPlus)

// 注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

// 注册i18n
app.use(i18n)
// 注册路由与状态管理
app.use(router)
app.use(pinia)

app.mount('#app')
