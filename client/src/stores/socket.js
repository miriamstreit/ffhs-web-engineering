import { defineStore } from 'pinia'

export const useSocketStore = defineStore('useSocketStore', {
    state: () => ({
        connected: false,
        chatEvents: [],
        connectedRoom: null,
        allRooms: [],
        playersObject: {},
    }),
    getters: {
        isConnected: (state) => state.connected,
        getChatEvents: (state) => state.chatEvents,
        getConnectedRoom: (state) => parseInt(state.connectedRoom),
        getAllRooms: (state) => state.allRooms,
        getPlayersObject: (state) => state.playersObject,
    },
    actions: {
        async toggleConnect() {
            this.connected = !this.connected
        },
        async addChatEvent(chatEvent) {
            this.chatEvents.push(chatEvent)
        },
        setConnectedRoom(room) {
            this.connectedRoom = room
        },
        async setRooms(rooms) {
            this.allRooms = rooms
        },
        async setPlayersObject(playersObject) {
            this.playersObject = playersObject
        },
    }
})
