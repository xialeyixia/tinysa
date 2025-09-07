import { createI18n } from 'vue-i18n'
import zhCN from '../locales/zh-CN.js'
import enUS from '../locales/en-US.js'

const messages = {
    'zh-CN': zhCN,
    'en-US': enUS,
}

// 从localStorage获取保存的语言设置，默认为中文
const savedLocale = localStorage.getItem('locale') || 'zh-CN'

const i18n = createI18n({
    legacy: false, // 使用 Composition API 模式
    locale: savedLocale,
    fallbackLocale: 'zh-CN',
    messages,
})

export default i18n
