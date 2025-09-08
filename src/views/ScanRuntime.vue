<template>
    <div class="runtime-page">
        <div class="header">
            <span>{{ $t('runtime.currentAlarm') }}:</span>
            <strong>{{ currentAlarm || '-' }}</strong>
        </div>

        <div class="canvas"></div>

        <div class="stats">
            <div class="col">
                <div class="row">
                    <span>{{ $t('runtime.calibration') }}:</span>
                    <strong>{{ $t('runtime.running') }}</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.singleSweep') }}:</span>
                    <strong>RBW</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.totalLoop') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.totalTime') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.avgMagnitude') }}:</span>
                    <strong>—</strong>
                </div>
            </div>
            <div class="col">
                <div class="row">
                    <span>{{ $t('runtime.maxhold') }}:</span>
                    <strong>5 {{ $t('runtime.maxPoints') }}</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.harmonic') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.points') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.spurRemove') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="row">
                    <span>{{ $t('runtime.sdev') }}:</span>
                    <strong>—</strong>
                </div>
            </div>
            <div class="actions">
                <el-button @click="backToEdit">{{ $t('runtime.backToEdit') }}</el-button>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const currentAlarm = ref('')

const backToEdit = () => {
    router.push('/alarms')
}
</script>

<style lang="scss" scoped>
.runtime-page {
    padding: 8px 12px;
}
.header {
    margin-bottom: 8px;
}
.canvas {
    height: 300px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 4px;
}
.stats {
    display: grid;
    grid-template-columns: 1fr 1fr auto;
    gap: 12px;
    margin-top: 12px;
    align-items: start;
}
.row {
    display: flex;
    gap: 8px;
    line-height: 1.8;
}
.actions {
    display: flex;
    justify-content: flex-end;
}
</style>
