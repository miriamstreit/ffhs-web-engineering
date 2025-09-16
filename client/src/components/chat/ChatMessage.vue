<template>
    <li class="chat-message">
        <span class="username"><b>{{ user }}:</b></span>
        <span class="message">{{ message }}</span>

        <span class="timestamp">{{ new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}</span>        
    </li>
</template>

<script>
export default {
    name: 'ChatMessage',
    props: {
        timestamp: Number,
        message: String,
        user: String
    }
}
</script>

<style scoped>
.chat-message {
    background-color: #f0f0f0;
    padding: 10px;
    border-radius: 5px;
    margin-bottom: 10px;
    list-style-type: none;
}

.username {
    color: var(--color-green-3);
    font-weight: bold;
}

.message {
    margin-left: 10px;
}

.timestamp {
    float: right;
    color: var(--color-grey);
    font-size: 10px;
}
</style>