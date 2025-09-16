<template>
    <div>
        <h1>{{ $t('titles.demo') }}</h1>
        <p v-if="getData">{{ getData }}</p>
        <p v-else>{{ $t('messages.loading') }}</p>

        <h2 style="margin-top: 50px">{{ $t('group.roles') }}</h2>
        <ul>
            <li v-for="role in getRoles" :key="role.id">
                {{ role.name }}
            </li>
        </ul>

        <button @click="socket.emit('join', { name: 'test', room: 'room1' })">
            {{ $t('group.joinGroup', { groupname: 'room1' }) }}
        </button>
    </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import { useDemoStore } from '../stores/demo'
import { onMounted } from 'vue'
import io from 'socket.io-client'

const { getData, getRoles } = storeToRefs(useDemoStore())
const { fetchData, fetchRoles } = useDemoStore()

let socket = io(import.meta.env.VITE_SERVER_URL)

onMounted(() => {
    fetchData()
    fetchRoles()
})
</script>
