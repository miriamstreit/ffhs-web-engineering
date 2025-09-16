<template>
    <div>
        <div>
            <ConnectionState />
        </div>
        <v-tabs fixed-tabs v-model="selectedTab">
            <v-tab v-for="item in tabItems" :key="item.name">{{ item.name }}</v-tab>
        </v-tabs>
        <v-window v-model="selectedTab">
            <v-window-item v-for="item in tabItems" :key="item.name">
                <v-card flat class="chat-display">
                    <v-card-text>
                        <ChatMessage
                            v-for="msg in item.content"
                            :key="msg.timestamp"
                            :timestamp="msg.timestamp"
                            :message="msg.message"
                            :user="msg.user"
                        />
                    </v-card-text>
                    <div class="chat-input">
                        <v-text-field
                            :label="$t('chat.message')"
                            variant="solo"
                            v-model="messageText"
                            class="message-field"
                            hide-details="auto"
                            @keyup.enter="onSubmit"
                        ></v-text-field>
                        <v-btn @click="onSubmit" class="send-button">
                            <v-icon class="send-icon" icon="mdi-send"></v-icon>
                        </v-btn>
                    </div>
                </v-card>
            </v-window-item>
        </v-window>
    </div>
</template>

<style scoped>
.chat-input {
    display: flex;
    align-items: center; /* align items vertically */
    border-top: 1px solid #ccc;
    padding: 10px;
    background-color: #f8f8f8;
}

.message-field {
    flex-grow: 1;
    border: none;
    background-color: #fff;
}

.send-button {
    box-shadow: none; /* remove shadow */
}

.send-icon {
    color: #007BFF;
    font-size: 24px;
}
</style>

<script setup>
import { watch, reactive, ref } from 'vue'
import ChatMessage from '@/components/chat/ChatMessage.vue'
import ConnectionState from '@/components/chat/ConnectionState.vue'

import { useSocketStore } from '@/stores/socket'
import { socket } from '@/socket'

import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const socketStore = useSocketStore()
let messageText = ref('')
const allMessages = reactive([])

const tabItems = reactive([
    {
        name: t('chat.lobby'),
        broadcast: true,
        content: allMessages.filter((msg) => msg.broadcast)
    },
    {
        name: t('chat.opponent'),
        broadcast: false,
        content: allMessages.filter((msg) => !msg.broadcast)
    }
])
const selectedTab = ref(0)

watch(socketStore.chatEvents, () => {
    console.log('chat events changed');
    console.log(socketStore.chatEvents.at(-1)[0])
    allMessages.push(socketStore.chatEvents.at(-1)[0])
    tabItems[0].content = allMessages.filter((msg) => msg.broadcast)
    tabItems[1].content = allMessages.filter((msg) => !msg.broadcast)
})

const onSubmit = () => {
    const isBroadcast = tabItems[selectedTab.value].broadcast

    let user = JSON.parse(localStorage.getItem('user'))
    console.log(user)

    const msgObject = {
        message: messageText.value,
        user: user.name,
        timestamp: Date.now(),
        broadcast: isBroadcast
    }
    socket.emit('chat', msgObject)
    allMessages.push(msgObject)

    tabItems[0].content = allMessages.filter((msg) => msg.broadcast)
    tabItems[1].content = allMessages.filter((msg) => !msg.broadcast)
    messageText.value = ''
}
</script>

<style scoped>
.chat-messages {
    background-color: white;
    color: black;
}
.chat-toolbar {
    display: flex;
    align-content: flex-end;
}

.send-icon {
    cursor: pointer;
    color: black;
}

.chat-display {
    height: 80vh;
    display: flex;
    flex-direction: column;
    align-content: flex-end;
}
</style>
