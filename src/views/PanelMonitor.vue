<template>
    <div class="panel-page">
        <div class="panel1">
            <!-- 曲线显示占位 -->
        </div>

        <div class="bottom-bar">
            <el-button @click="toggleInfo">{{ infoVisible ? $t('panel.hideInfo') : $t('panel.showInfo') }}</el-button>
            <div class="spacer" />
            <div class="clock">00:00:00</div>
            <el-button @click="goHome">{{ $t('panel.home') }}</el-button>
        </div>

        <transition name="fade">
            <div v-if="infoVisible" class="info-panel">
                <el-row :gutter="16">
                    <el-col :span="12">
                        <div class="info-row">
                            <span>{{ $t('panel.realTimeEnergy') }}:</span>
                            <strong>0</strong>
                        </div>
                        <div class="info-row">
                            <span>{{ $t('panel.flowRate') }}:</span>
                            <strong>0</strong>
                        </div>
                        <div class="info-row">
                            <span>{{ $t('panel.flowVolume') }}:</span>
                            <strong>0</strong>
                        </div>
                    </el-col>
                    <el-col :span="12">
                        <div class="info-row">
                            <span>{{ $t('panel.temperature') }}:</span>
                            <strong>0</strong>
                        </div>
                        <div class="info-row">
                            <span>{{ $t('panel.pressure') }}:</span>
                            <strong>0</strong>
                        </div>
                    </el-col>
                </el-row>
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const infoVisible = ref(false)

const toggleInfo = () => (infoVisible.value = !infoVisible.value)
const goHome = () => router.push('/')
</script>

<style lang="scss" scoped>
.panel-page {
    padding: 8px 12px;
}
.panel1 {
    height: 360px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 6px;
}
.bottom-bar {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 12px;
}
.spacer {
    flex: 1;
}
.clock {
    opacity: 0.8;
    font-size: 12px;
}
.info-panel {
    margin-top: 12px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 6px;
    padding: 12px;
    background: rgba(255, 255, 255, 0.04);
}
.info-row {
    display: flex;
    gap: 8px;
    line-height: 1.8;
}
.fade-enter-active,
.fade-leave-active {
    transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
    opacity: 0;
}
</style>
