import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import About from '../views/About.vue'
import Settings from '../views/Settings.vue'
import RFDetector from '../views/RFDetector.vue'
import AlarmManager from '../views/AlarmManager.vue'
import ScanPlot from '../views/ScanPlot.vue'
import ScanRuntime from '../views/ScanRuntime.vue'
import EditAlarm from '../views/EditAlarm.vue'
import License from '../views/License.vue'
import PanelMonitor from '../views/PanelMonitor.vue'

const routes = [
    {
        path: '/',
        name: 'Home',
        component: Home,
        meta: {
            title: 'home.title',
            description: 'home.description',
        },
    },
    {
        path: '/about',
        name: 'About',
        component: About,
        meta: {
            title: 'about.title',
            description: 'about.description',
        },
    },
    {
        path: '/settings',
        name: 'Settings',
        component: Settings,
        meta: {
            title: 'settings.title',
            description: 'settings.description',
        },
    },
    {
        path: '/rf',
        name: 'RFDetector',
        component: RFDetector,
        meta: {
            title: 'RF Detector Record',
            description: 'RF Detector main workspace',
        },
    },
    {
        path: '/alarms',
        name: 'AlarmManager',
        component: AlarmManager,
        meta: {
            title: 'alarm.title',
            description: 'alarm.description',
        },
    },
    {
        path: '/scan-plot',
        name: 'ScanPlot',
        component: ScanPlot,
        meta: {
            title: 'scanplot.title',
            description: 'scanplot.description',
        },
    },
    {
        path: '/scan-runtime',
        name: 'ScanRuntime',
        component: ScanRuntime,
        meta: {
            title: 'runtime.title',
            description: 'runtime.description',
        },
    },
    {
        path: '/alarm-edit',
        name: 'EditAlarm',
        component: EditAlarm,
        meta: {
            title: 'editAlarm.title',
            description: 'editAlarm.description',
        },
    },
    {
        path: '/license',
        name: 'License',
        component: License,
        meta: {
            title: 'license.title',
            description: 'license.description',
        },
    },
    {
        path: '/panel-monitor',
        name: 'PanelMonitor',
        component: PanelMonitor,
        meta: {
            title: 'panel.title',
            description: 'panel.description',
        },
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: () => import('../views/NotFound.vue'),
        meta: {
            title: 'notFound.title',
            description: 'notFound.description',
        },
    },
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition
        } else {
            return { top: 0 }
        }
    },
})

// 路由守卫
router.beforeEach((to, from, next) => {
    // 设置页面标题
    if (to.meta.title) {
        document.title = to.meta.title
    }
    next()
})

export default router
