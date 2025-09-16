<template>
    <div>
        <p>{{ $t('socketState.connected') }} {{ connected }}</p>
        <p v-if="roomId.value != null">{{ $t('rooms.inRoom') }} {{ roomId }}</p>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useSocketStore } from '@/stores/socket'
import { computed } from 'vue'

const { isConnected, getConnectedRoom } = storeToRefs(useSocketStore())

const connected = computed(() => {
    return isConnected
})

const roomId = computed(() => {
    return getConnectedRoom
})
</script>
