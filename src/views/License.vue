<template>
    <div class="license-page">
        <div class="versions">
            <div class="row">
                <span>{{ $t('license.software') }}:</span>
                <strong>0</strong>
            </div>
            <div class="row">
                <span>{{ $t('license.hardware') }}:</span>
                <strong>0</strong>
            </div>
            <div class="row">
                <span>{{ $t('license.serial') }}:</span>
                <strong>0</strong>
            </div>
            <div class="row">
                <span>{{ $t('license.sdk') }}:</span>
                <strong>0</strong>
            </div>
            <div class="row">
                <span>{{ $t('license.saFirmware') }}:</span>
                <strong>0</strong>
            </div>
            <div class="row">
                <span>{{ $t('license.saHardware') }}:</span>
                <strong>0</strong>
            </div>
        </div>

        <div class="mid">
            MID:
            <strong>0</strong>
        </div>

        <div class="license-input">
            <div class="label">{{ $t('license.license') }}:</div>
            <el-input v-model="text" type="textarea" :rows="6" />
        </div>

        <div class="buttons">
            <el-button type="primary" @click="setLicense">{{ $t('license.set') }}</el-button>
            <el-button @click="goHome">{{ $t('license.home') }}</el-button>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const text = ref('')

const setLicense = () => {}
const goHome = () => router.push('/')
</script>

<style lang="scss" scoped>
.license-page {
    padding: 12px 16px;
}
.versions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    max-width: 520px;
    gap: 6px 24px;
}
.row {
    display: flex;
    gap: 8px;
}
.mid {
    margin: 12px 0;
    text-align: left;
}
.license-input {
    max-width: 620px;
}
.label {
    margin-bottom: 6px;
    text-align: left;
}
.buttons {
    margin-top: 12px;
    display: flex;
    gap: 12px;
}
</style>
