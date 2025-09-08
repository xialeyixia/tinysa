<template>
    <div class="edit-alarm-page">
        <div class="title">{{ $t('editAlarm.title') }}</div>

        <el-form :model="form" label-width="140px" class="form" label-position="left">
            <div class="row top-row">
                <el-checkbox size="small" v-model="form.enabled">{{ $t('editAlarm.enableThis') }}</el-checkbox>
                <div class="device-group">
                    <span class="device-label">{{ $t('editAlarm.device') }}</span>
                    <el-select size="small" v-model="form.device" style="width: 180px">
                        <el-option v-for="d in devices" :key="d" :label="d" :value="d" />
                    </el-select>
                </div>
            </div>

            <el-row :gutter="16" class="grid">
                <el-col :xs="24" :sm="12" :lg="8">
                    <el-form-item :label="$t('editAlarm.alarmName')">
                        <el-input v-model="form.name" size="small" style="width: 180px" />
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.startFreq')">
                        <el-input-number size="small" v-model="form.startMHz" :step="0.1" :min="0" :precision="2" />
                        <span class="unit">MHz</span>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.endFreq')">
                        <el-input-number size="small" v-model="form.endMHz" :step="0.1" :min="0" :precision="2" />
                        <span class="unit">MHz</span>
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.loop')">
                        <el-input-number v-model="form.loop" :min="1" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.alarmVoiceTime')">
                        <el-input-number size="small" v-model="form.alarmVoiceTime" :min="0" />
                        <span class="unit">s</span>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.points')">
                        <el-input-number size="small" v-model="form.points" :min="1" />
                    </el-form-item>
                </el-col>

                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.rbw')">
                        <el-select v-model="form.rbw" size="small" style="width: 100px">
                            <el-option v-for="v in rbwOptions" :key="v" :label="v" :value="v" />
                        </el-select>
                        <span class="unit">kHz</span>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.harmonic')">
                        <el-select v-model="form.harmonic" size="small" style="width: 100px">
                            <el-option v-for="v in harmonicOptions" :key="v" :label="String(v)" :value="v" />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.spurRemove')">
                        <el-select v-model="form.spurRemove" size="small" style="width: 100px">
                            <el-option label="ON" value="ON" />
                            <el-option label="OFF" value="OFF" />
                        </el-select>
                    </el-form-item>
                </el-col>
            </el-row>

            <el-row :gutter="16" class="checkbox-row">
                <el-col :xs="24" :sm="12" :lg="8">
                    <el-checkbox size="small" v-model="form.spurAlarm">{{ $t('editAlarm.spurAlarm') }}</el-checkbox>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8">
                    <el-checkbox size="small" v-model="form.channelPowerAlarm">
                        {{ $t('editAlarm.channelPowerAlarm') }}
                    </el-checkbox>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8">
                    <el-checkbox size="small" v-model="form.stdevAlarm">{{ $t('editAlarm.stdevAlarm') }}</el-checkbox>
                </el-col>
            </el-row>

            <el-row :gutter="16" class="grid">
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.spurAlarmSpec')">
                        <el-input-number size="small" v-model="form.spurAlarmSpec" :min="-200" :max="200" />
                        <span class="unit">dBm</span>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.channelPowerSpec')">
                        <el-input-number size="small" v-model="form.channelPowerSpec" :min="-200" :max="200" />
                        <span class="unit">dBm</span>
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.stdevSpec')">
                        <el-input-number size="small" v-model="form.stdevSpec" :min="0" :max="100" />
                    </el-form-item>
                </el-col>
                <el-col :xs="24" :sm="12" :lg="8" class="inline">
                    <el-form-item :label="$t('editAlarm.spurAlarmNumber')">
                        <el-input-number size="small" v-model="form.spurAlarmNumber" :min="0" :max="999" />
                    </el-form-item>
                </el-col>
            </el-row>

            <div class="stats-section">
                <div class="stat-row">
                    <span>{{ $t('editAlarm.calibrationStatus') }}:</span>
                    <strong>{{ $t('editAlarm.notDone') }}</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.singleSweepTime') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.totalLoop') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.totalTime') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.averageMagnitude') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.maxholdTrace') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.maxhold5MaxPoints') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.channelPower') }}:</span>
                    <strong>—</strong>
                </div>
                <div class="stat-row">
                    <span>{{ $t('editAlarm.stdev') }}:</span>
                    <strong>—</strong>
                </div>
            </div>

            <div class="buttons">
                <el-button @click="calibrate">{{ $t('editAlarm.calibration') }}</el-button>
                <el-button type="primary" @click="saveAndApply">{{ $t('editAlarm.saveAndApply') }}</el-button>
                <el-button @click="goBack">{{ $t('editAlarm.back') }}</el-button>
            </div>
        </el-form>
    </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const devices = ['TinySA Ultra', 'TinySA']
const rbwOptions = ['0.2', '1', '3', '10']
const harmonicOptions = [1, 2, 3, 4, 5]

const form = reactive({
    enabled: false,
    device: 'TinySA Ultra',
    name: '',
    startMHz: 100.0,
    endMHz: 900.0,
    loop: 60,
    alarmVoiceTime: 60,
    points: 1000,
    rbw: '3',
    harmonic: 3,
    spurRemove: 'ON',
    spurAlarm: false,
    channelPowerAlarm: false,
    stdevAlarm: false,
    spurAlarmSpec: -50,
    channelPowerSpec: -50,
    stdevSpec: 5,
    spurAlarmNumber: 5,
})

const calibrate = () => {}
const saveAndApply = () => {}
const goBack = () => router.push('/alarms')
</script>

<style lang="scss" scoped>
.edit-alarm-page {
    padding: 10px 16px;
}
.title {
    font-weight: 600;
    margin-bottom: 8px;
}
.form {
    background: transparent;
}
.row.top-row {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 10px;
}
.device-group {
    display: flex;
    align-items: center;
    gap: 8px;
}
.device-label {
    font-weight: 600;
}
.grid .inline .unit {
    margin-left: 6px;
    opacity: 0.8;
}
.checkbox-row {
    margin-top: 6px;
}
.stats-section {
    display: grid;
    grid-template-columns: repeat(2, minmax(260px, 1fr));
    gap: 8px 24px;
    margin-top: 16px;
}
.stat-row {
    display: flex;
    gap: 6px;
}
.buttons {
    display: flex;
    gap: 12px;
    justify-content: flex-end;
    margin-top: 16px;
}
</style>
