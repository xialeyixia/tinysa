<template>
    <div class="rf-page">
        <h1 class="title">{{ $t('rf.title') }}</h1>
        <div class="version">2.0</div>

        <div class="top-actions">
            <el-button type="primary">{{ $t('rf.editAlarm') }}</el-button>
            <el-button type="primary" @click="goScanPlot">{{ $t('rf.scanPlot') }}</el-button>
            <el-button type="primary">{{ $t('rf.about') }}</el-button>
        </div>

        <div class="status-row">
            <span>{{ $t('rf.serverStatus') }}:</span>
            <el-tag type="success">{{ $t('rf.ok') }}</el-tag>
        </div>
        <div class="row">
            <div class="left">
                <span class="label">{{ $t('rf.databasePath') }}:</span>
                <el-input v-model="dbPath" :placeholder="$t('rf.databasePlaceholder')" style="width: 20rem" />
                <el-tag :type="dbOk ? 'success' : 'danger'" class="inline-tag">
                    {{ $t('rf.databaseStatus') }}: {{ dbOk ? $t('rf.ok') : $t('rf.error') }}
                </el-tag>
            </div>
        </div>

        <div class="row">
            <div class="left">
                <span class="label">{{ $t('rf.deviceList') }}:</span>
                <el-select v-model="device" placeholder="COM1" class="inline-input">
                    <el-option v-for="p in ports" :key="p" :value="p" :label="p" />
                </el-select>
                <el-button size="small" @click="connectDevice" style="margin-left: 8px">
                    {{ $t('rf.connect') }}
                </el-button>
                <el-tag :type="deviceOk ? 'success' : 'info'" class="inline-tag">
                    {{ $t('rf.deviceStatus') }}: {{ deviceOk ? $t('rf.ok') : '—' }}
                </el-tag>
            </div>
        </div>

        <div class="row">
            <div class="left">
                <span class="label" style="width: 180px">{{ $t('rf.networkDbIp') }}:</span>
                <el-input v-model="serverIp" class="inline-input" placeholder="127.0.0.1" />
                <span style="width: 40px; margin-left: 8px">{{ $t('rf.port') }}:</span>
                <el-input v-model="serverPort" class="inline-input short" placeholder="3306" />
                <el-button size="small" @click="connectServer" style="margin-left: 8px">
                    {{ $t('rf.connect') }}
                </el-button>
                <el-tag :type="serverOk ? 'success' : 'danger'" class="inline-tag">
                    {{ $t('rf.serverStatus') }}: {{ serverOk ? $t('rf.ok') : $t('rf.error') }}
                </el-tag>
            </div>
        </div>

        <div class="footer-time">
            <div class="left">
                <span>00:00:00</span>
            </div>
            <div class="right">
                <div>
                    <span class="label">{{ $t('rf.networkStatus') }}:</span>
                    <el-tag type="success">{{ $t('rf.ok') }}</el-tag>
                    <span class="label">{{ $t('rf.license') }}:</span>
                    <el-tag type="success">{{ $t('rf.ok') }}</el-tag>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const dbPath = ref('')
const dbOk = ref(false)

const device = ref('COM1')
const ports = ['COM1', 'COM2', 'COM3']
const deviceOk = ref(false)

const serverIp = ref('127.0.0.1')
const serverPort = ref('3306')
const serverOk = ref(false)

const connectDevice = () => {
    deviceOk.value = true
}
const connectServer = () => {
    serverOk.value = true
}
const goScanPlot = () => {
    window.location.hash = '#/scan-plot'
}
</script>

<style lang="scss" scoped>
@use '../styles/variables' as *;
@use '../styles/mixins' as *;

.rf-page {
    max-width: 1200px;
    margin: 0 auto;
}
.title {
    text-align: center;
    font-size: 3rem;
    margin: 0 0 0.5rem;
}
.version {
    text-align: center;
    margin-bottom: 1.5rem;
}

.top-actions {
    display: flex;
    justify-content: space-around;
    margin-bottom: 1rem;
}
.status-row {
    text-align: right;
    margin-bottom: 1rem;
}

.form {
    background: rgba(255, 255, 255, 0.05);
    padding: 1rem;
    border-radius: 8px;
}
.row {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 10px 0;
    .left {
        display: flex;
        align-items: center;
    }
}
.label {
    opacity: 0.9;
    width: 180px;
    display: inline-block;
    text-align: right;
    padding-right: 10px;
}
.inline-input {
    width: 220px;
}
.inline-input.short {
    width: 120px;
}
.inline-tag {
    margin-left: 8px;
}

.footer-time {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 1rem;
}
</style>
