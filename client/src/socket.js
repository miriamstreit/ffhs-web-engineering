import { io } from 'socket.io-client'
import { useSocketStore } from './stores/socket'
import router from '@/router'

// "undefined" means the URL will be computed from the `window.location` object
const URL = process.env.NODE_ENV === 'production' ? undefined : import.meta.env.VITE_SERVER_URL

export const socket = io(URL, {
    path: '/server/'
})

socket.on('connect', () => {
    const socketStore = useSocketStore()
    socketStore.toggleConnect()
})

socket.on('disconnect', () => {
    const socketStore = useSocketStore()
    socketStore.toggleConnect()
})

socket.on('chat', (...args) => {
    const socketStore = useSocketStore()
    socketStore.addChatEvent(args)
})

socket.on('rooms', (rooms) => {
    const socketStore = useSocketStore()
    socketStore.setRooms(rooms)

    console.log('rooms', rooms)
})

socket.on('room_joined', (roomId) => {
    const socketStore = useSocketStore()
    socketStore.setConnectedRoom(roomId)
})

socket.on('room_created', (roomId) => {
    const socketStore = useSocketStore()
    socketStore.setConnectedRoom(roomId)
})

socket.on('game_started', (playersObject) => {
    const socketStore = useSocketStore()
    socketStore.setPlayersObject(playersObject)
    router.push('/game')
})

socket.on('game_crashed', _ => {
    const socketStore = useSocketStore()
    socketStore.setPlayersObject({})
})

socket.on('game_started_at_state', players_state => {
    const socketStore = useSocketStore()
    socketStore.setPlayersObject({
        player1: players_state.player1_state,
        player2: players_state.player2_state
    })

    router.push('/game')
})