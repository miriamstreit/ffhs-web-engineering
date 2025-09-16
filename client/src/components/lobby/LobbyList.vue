<template>
    <div class="room" @click="$emit('join', room)">
        <div class="room-header">
            <h2 class="room-name">{{ $t('rooms.lobbyId') }}: {{ room }}</h2>
            <span class="room-users">{{ users.length }}{{ $t('rooms.totalUsers') }}</span>
        </div>
        <div class="room-users-list">
            <span v-for="(user, index) in users" :key="index" class="user-name">{{
                user.name
            }}</span>
        </div>
        <div>
            <v-btn
                v-if="users.length == 2 && currentUserIsInLobby"
                @click="$emit('startGame', room)"
                >{{ $t('titles.start') }}</v-btn
            >
        </div>
    </div>
</template>

<style scoped>
.room {
    border: 1px solid #ccc;
    margin-bottom: 10px;
    padding: 10px;
    background-color: #f8f8f8;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
}

.room:hover {
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    border: 2px solid #007bff;
}

.room-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
}

.room-name {
    font-size: 1.5em;
    color: #007bff;
}

.room-users {
    font-size: 0.9em;
    color: #888;
}

.room-users-list {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
}

.user-name {
    font-size: 1.2em;
    color: #333;
}
</style>

<script>
export default {
    props: ['room', 'users', 'currentUser'],
    emits: ['join', 'startGame'],
    computed: {
        currentUserIsInLobby() {
            return this.users.filter((user) => user.id === this.currentUser.id).length > 0
        }
    }
}
</script>
