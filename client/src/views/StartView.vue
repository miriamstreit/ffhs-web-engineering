<template>
    <div>
        <div class="page-header">
            <h1>{{ $t('rooms.allRooms') }}</h1>
            <v-btn @click="createRoom">{{ $t('rooms.create') }}</v-btn>
        </div>

        <LobbyList
            v-for="(users, room) in allRooms"
            :key="room"
            :room="room"
            :users="users"
            :currentUser="user"
            @join="joinRoom"
            @startGame="startGame"
        />

        <v-dialog v-model="dialog" max-width="290" persistent>
            <v-card>
                <v-card-title class="headline">{{ $t('rooms.username') }}</v-card-title>

                <v-card-text>
                    <p class="grey-lighten-1" v-if="user.id">
                        {{ $t('rooms.userId') }}: {{ user.id }}
                    </p>
                </v-card-text>

                <v-card-text>
                    <v-text-field
                        v-model="username"
                        :label="$t('rooms.username')"
                        required
                        variant="outlined"
                    ></v-text-field>
                </v-card-text>

                <v-card-actions>
                    <v-spacer></v-spacer>
                    <v-btn
                        style="background-color: var(--color-grey); color: white"
                        @click="saveUsername"
                        >{{ $t('rooms.save') }}</v-btn
                    >
                </v-card-actions>
            </v-card>
        </v-dialog>
    </div>
</template>

<style scoped>
.page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 22px;
}
</style>

<script setup>
import LobbyList from '@/components/lobby/LobbyList.vue'

import { ref } from 'vue'
import { useSocketStore } from '@/stores/socket'
import { socket } from '@/socket'
import { onMounted, computed } from 'vue'

const socketStore = useSocketStore()

let dialog = ref(false)
let username = ref('')
let user = ref({})

const joinRoom = (roomId) => {
    if (!isUserInRoom() && !isRoomFull(roomId)) {
        socket.emit('join_room', user.value, roomId)
    }
}

const createRoom = () => {
    if (!isUserInRoom()) {
        socket.emit('create_room', user.value)
    }
}

const generateUserId = () => {
    return Math.floor(Math.random() * 1000000)
}

const saveUsername = () => {
    // create id if not set already
    if (!user.value.id) user.value.id = generateUserId()

    user.value = {
        id: user.value.id,
        name: username.value
    }
    localStorage.setItem('user', JSON.stringify(user.value))
    dialog.value = false
}

const isUserInRoom = () => {
    return Object.keys(allRooms.value).some((key) => {
        return allRooms.value[key].some((u) => u.id === user.value.id)
    })
}

const isRoomFull = (roomId) => {
    return allRooms.value[roomId].length === 2
}

const startGame = () => {
    socket.emit('start_game', socketStore.getConnectedRoom)
}

// listen for new rooms
const allRooms = computed(() => socketStore.allRooms)

onMounted(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'))
    if (savedUser) {
        user.value = savedUser
        username.value = savedUser.name
        dialog.value = false
    } else {
        dialog.value = true
    }

    // get all rooms
    socket.emit('get_rooms')
})
</script>
