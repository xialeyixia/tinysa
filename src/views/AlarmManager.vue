<template>
    <div class="alarm-page">
        <el-row :gutter="16">
            <el-col :span="20">
                <el-table :data="alarms" border height="360" highlight-current-row @current-change="onSelect">
                    <el-table-column type="index" width="60" />
                    <el-table-column prop="name" :label="$t('alarm.columns.name')" width="140" />
                    <el-table-column prop="deviceType" :label="$t('alarm.columns.deviceType')" width="160" />
                    <el-table-column prop="enable" :label="$t('alarm.columns.enable')" width="120">
                        <template #default="{ row }">
                            <el-tag :type="row.enable ? 'success' : 'info'">
                                {{ row.enable ? $t('alarm.enableYes') : $t('alarm.enableNo') }}
                            </el-tag>
                        </template>
                    </el-table-column>
                    <el-table-column prop="startMHz" :label="$t('alarm.columns.start')" width="140" />
                    <el-table-column prop="stopMHz" :label="$t('alarm.columns.stop')" width="140" />
                    <el-table-column prop="loops" :label="$t('alarm.columns.loops')" width="100" />
                </el-table>
            </el-col>

            <el-col :span="4">
                <div class="side-actions">
                    <el-button type="primary" class="w100" @click="editSelected">{{ $t('alarm.edit') }}</el-button>
                    <span></span>
                    <el-button type="danger" class="w100" @click="removeSelected">{{ $t('alarm.delete') }}</el-button>
                </div>
            </el-col>
        </el-row>

        <div class="row-actions">
            <el-button @click="addNew">{{ $t('alarm.addNew') }}</el-button>
            <el-button @click="moveUp">{{ $t('alarm.up') }}</el-button>
            <el-button @click="moveDown">{{ $t('alarm.down') }}</el-button>
        </div>

        <div class="bottom-actions">
            <el-button type="primary" @click="beginScan">{{ $t('alarm.beginScan') }}</el-button>
            <el-button type="warning" @click="stopScan">{{ $t('alarm.stopScan') }}</el-button>
            <el-button @click="scanPlot">{{ $t('alarm.scanPlot') }}</el-button>
            <el-button @click="goHome">{{ $t('alarm.home') }}</el-button>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const alarms = ref([
    { id: 1, name: 'xxx', deviceType: 'TinySA Ultra', enable: true, startMHz: 800, stopMHz: 900, loops: 3 },
])
const current = ref(null)

const onSelect = (row) => {
    current.value = row
}

const addNew = () => {
    const id = Date.now()
    alarms.value.push({
        id,
        name: 'new',
        deviceType: 'TinySA Ultra',
        enable: true,
        startMHz: 800,
        stopMHz: 900,
        loops: 1,
    })
}
const indexOfCurrent = () => alarms.value.findIndex((a) => a === current.value)
const moveUp = () => {
    const idx = indexOfCurrent()
    if (idx > 0) {
        const [item] = alarms.value.splice(idx, 1)
        alarms.value.splice(idx - 1, 0, item)
    }
}
const moveDown = () => {
    const idx = indexOfCurrent()
    if (idx > -1 && idx < alarms.value.length - 1) {
        const [item] = alarms.value.splice(idx, 1)
        alarms.value.splice(idx + 1, 0, item)
    }
}
const editSelected = () => {
    if (!current.value) return
    window.location.hash = '#/alarm-edit'
}
const removeSelected = () => {
    const idx = indexOfCurrent()
    if (idx > -1) alarms.value.splice(idx, 1)
}

const beginScan = () => {}
const stopScan = () => {}
const scanPlot = () => router.push('/rf')
const goHome = () => router.push('/')
</script>

<style lang="scss" scoped>
.alarm-page {
    padding: 1rem 1.5rem;
}
.side-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
}
.w100 {
    width: 100%;
}
.row-actions {
    margin: 12px 0 16px;
    display: flex;
    gap: 12px;
}
.bottom-actions {
    display: flex;
    justify-content: space-between;
    max-width: 100%;
    gap: 12px;
}
</style>
