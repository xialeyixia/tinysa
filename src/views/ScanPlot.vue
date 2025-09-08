<template>
    <div class="scanplot-page">
        <div class="toolbar">
            <el-button type="primary" @click="beginScan">{{ $t('scanplot.beginScan') }}</el-button>
            <el-button type="warning" @click="stopScan">{{ $t('scanplot.stopScan') }}</el-button>
            <el-button @click="goHome">{{ $t('scanplot.home') }}</el-button>
        </div>

        <div class="chart-area">
            <div class="chart-placeholder">
                {{ $t('scanplot.placeholder') }}
            </div>
        </div>

        <div class="legend">
            <el-tag>Trace A</el-tag>
            <el-tag type="success">Trace B</el-tag>
            <el-tag type="warning">Trace C</el-tag>
        </div>
    </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const beginScan = () => {}
const stopScan = () => {}
const goHome = () => router.push('/')
</script>

<style lang="scss" scoped>
.scanplot-page {
    padding: 1rem 1.5rem;
}
.toolbar {
    display: flex;
    gap: 12px;
    margin-bottom: 12px;
}
.chart-area {
    height: 420px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.chart-placeholder {
    opacity: 0.8;
}
.legend {
    margin-top: 12px;
    display: flex;
    gap: 8px;
}
</style>
