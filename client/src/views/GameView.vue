<template>
    <div>
        <h1>{{ $t('game.currentLevel') }} {{ currentLevel }}</h1>
        <div id="player1Hearts" class="heartContainer"></div>
        <canvas
            ref="gameCanvas"
            @keydown="keyDownHandler"
            @keyup="keyUpHandler"
            tabindex="0"
        ></canvas>
        <div id="player2Hearts" class="heartContainer"></div>
        <GameOverDialog
            :showDialog="gameOverDialog"
            :isWinner="isWinner"
            :opponentWantsRevenge="opponentWantsRevenge"
            @playAgain="requestPlayAgain"
            @leaveGame="leaveGame"
        />
    </div>
</template>

<style scoped>
.heartContainer {
    height: 25px;
    background: url('../assets/heart.png') repeat-x;
    background-size: contain;
    margin: 10px 0;
}
</style>

<script setup>
import GameOverDialog from '@/components/game/GameOverDialog.vue'
import constants from '@/constants/constants'
import { ref, onMounted, onUnmounted } from 'vue'
import { useSocketStore } from '@/stores/socket'
import { socket } from '@/socket'
import router from '@/router'

import shipOneImageSource from '@/assets/ship1.png'
import shipTwoImageSource from '@/assets/ship2.png'

const socketStore = useSocketStore()

const canvasWidth = ref(constants.GAME_WIDTH)
const canvasHeight = ref(constants.GAME_HEIGHT)

const playersObject = socketStore.playersObject

let username = ref('')
let user = ref({})
let gameLoopId = ref(null)
let gameCanvas = ref(null)
let gameOverDialog = ref(false)
let isWinner = ref(false)
let player1 = ref({})
let player2 = ref({})
let frameCounter = ref(0)

let currentLevel = ref(1)

let opponentWantsRevenge = ref(false)
let isPlayer1 = ref(false)

const keyDownHandler = (event) => {
    if (isPlayer1.value) {
        if (event.key === 'a') player1.moving.left = true
        if (event.key === 'd') player1.moving.right = true
        if (event.key === 'w') player1.moving.up = true
        if (event.key === 's') player1.moving.down = true
        if (event.key === ' ') player1.shooting = true
    } else {
        if (event.key === 'a') player2.moving.left = true
        if (event.key === 'd') player2.moving.right = true
        if (event.key === 'w') player2.moving.up = true
        if (event.key === 's') player2.moving.down = true
        if (event.key === ' ') player2.shooting = true
    }
}

const keyUpHandler = (event) => {
    if (isPlayer1.value) {
        if (event.key === 'a') player1.moving.left = false
        if (event.key === 'd') player1.moving.right = false
        if (event.key === 'w') player1.moving.up = false
        if (event.key === 's') player1.moving.down = false
        if (event.key === ' ') player1.shooting = false
    } else {
        if (event.key === 'a') player2.moving.left = false
        if (event.key === 'd') player2.moving.right = false
        if (event.key === 'w') player2.moving.up = false
        if (event.key === 's') player2.moving.down = false
        if (event.key === ' ') player2.shooting = false
    }
}

const initPlayers = () => {
    // set player one in the middle of the top
    player1.x = canvasWidth.value / 2 - constants.PLAYER_SIZE / 2
    player1.y = 0
    player1.health = 5
    player1.bullets = []
    player1.shooting = false
    player1.moving = { left: false, right: false, up: false, down: false }
    player1.level = 1
    player1.speedMultiplier = constants.LEVEL_1_SPEED_MULTIPLIER

    // set player two in the middle of the bottom
    player2.x = canvasWidth.value / 2 - constants.PLAYER_SIZE / 2
    player2.y = canvasHeight.value - constants.PLAYER_SIZE
    player2.health = 5
    player2.bullets = []
    player2.shooting = false
    player2.moving = { left: false, right: false, up: false, down: false }
    player2.level = 1
    player2.speedMultiplier = constants.LEVEL_1_SPEED_MULTIPLIER
}

const isColliding = (player, bullet) => {
    const playerRight = player.x + constants.PLAYER_SIZE
    const playerBottom = player.y + constants.PLAYER_SIZE
    const bulletRight = bullet.x + constants.BULLET_SIZE
    const bulletBottom = bullet.y + constants.BULLET_SIZE

    return (
        bulletRight >= player.x &&
        bullet.x <= playerRight &&
        bulletBottom >= player.y &&
        bullet.y <= playerBottom
    )
}


// init images for spaceships
let player1Image = new Image();
let player2Image = new Image();

player1Image.src = shipOneImageSource;
player2Image.src = shipTwoImageSource;


const requestPlayAgain = () => {
    socket.emit('play_again', user.value, socketStore.getConnectedRoom)
}

const playAgain = () => {
    // reset game
    gameOverDialog.value = false
    isWinner.value = false
    opponentWantsRevenge.value = false

    initPlayers()
    gameCanvas.value.focus()

    gameLoopId.value = setInterval(gameLoop, 1000 / 60) // 60 FPS
}

const leaveGame = () => {
    socket.emit('leave_room', user.value, socketStore.getConnectedRoom)
    gameOverDialog.value = false
    router.push('/')
}

const gameLoop = () => {
    // check if canvas is mounted to prevent errors in console
    if (!gameCanvas.value) return
    const context = gameCanvas.value.getContext('2d')

    // Clear the canvas
    context.clearRect(0, 0, gameCanvas.value.width, gameCanvas.value.height)

    // set width and height of canvas
    gameCanvas.value.width = canvasWidth.value
    gameCanvas.value.height = canvasHeight.value

    // Draw starry background
    for (let i = 0; i < 100; i++) {
        // Draw 100 stars
        const x = Math.random() * gameCanvas.value.width
        const y = Math.random() * gameCanvas.value.height
        context.fillStyle = 'white'
        context.fillRect(x, y, 2, 2) // Small 2x2 squares as stars
    }

    // Move and draw player 1
    if (player1.moving.left) player1.x -= constants.GAME_SPEED * player1.speedMultiplier
    if (player1.moving.right) player1.x += constants.GAME_SPEED * player1.speedMultiplier
    if (player1.moving.up) player1.y -= constants.GAME_SPEED * player1.speedMultiplier
    if (player1.moving.down) player1.y += constants.GAME_SPEED * player1.speedMultiplier

    // Move and draw player 2
    if (player2.moving.left) player2.x -= constants.GAME_SPEED * player2.speedMultiplier
    if (player2.moving.right) player2.x += constants.GAME_SPEED * player2.speedMultiplier
    if (player2.moving.up) player2.y -= constants.GAME_SPEED * player2.speedMultiplier
    if (player2.moving.down) player2.y += constants.GAME_SPEED * player2.speedMultiplier

    // dont make players go off screen
    if (player1.x < 0) player1.x = 0
    if (player1.x > gameCanvas.value.width - constants.PLAYER_SIZE)
        player1.x = gameCanvas.value.width - constants.PLAYER_SIZE
    if (player1.y < 0) player1.y = 0
    if (player1.y > gameCanvas.value.height - constants.PLAYER_SIZE)
        player1.y = gameCanvas.value.height - constants.PLAYER_SIZE

    if (player2.x < 0) player2.x = 0
    if (player2.x > gameCanvas.value.width - constants.PLAYER_SIZE)
        player2.x = gameCanvas.value.width - constants.PLAYER_SIZE
    if (player2.y < 0) player2.y = 0
    if (player2.y > gameCanvas.value.height - constants.PLAYER_SIZE)
        player2.y = gameCanvas.value.height - constants.PLAYER_SIZE

    // Handle shooting
    if (player1.shooting) {
        player1.bullets.push({
            x: player1.x + (constants.PLAYER_SIZE / 2 - constants.BULLET_SIZE / 2),
            y: player1.y + constants.PLAYER_SIZE
        })
        player1.shooting = false
    }
    if (player2.shooting) {
        player2.bullets.push({
            x: player2.x + (constants.PLAYER_SIZE / 2 - constants.BULLET_SIZE / 2),
            y: player2.y
        })
        player2.shooting = false
    }

    // Update bullet positions
    player1.bullets.forEach((bullet) => {
        bullet.y += 5

        if (isColliding(player2, bullet)) {
            player1.bullets.splice(player1.bullets.indexOf(bullet), 1)
            player2.health -= 1
        }
    })
    player2.bullets.forEach((bullet) => {
        bullet.y -= 5

        if (isColliding(player1, bullet)) {
            player2.bullets.splice(player2.bullets.indexOf(bullet), 1)
            player1.health -= 1
        }
    })

    // Check for game over
    if (player1.health <= 0) {
        gameOverDialog.value = true
        isWinner.value = isPlayer1.value ? false : true
        clearInterval(gameLoopId.value)
    }
    if (player2.health <= 0) {
        gameOverDialog.value = true
        isWinner.value = isPlayer1.value ? true : false
        clearInterval(gameLoopId.value)
    }

    // Remove bullets that are off-screen
    player1.bullets = player1.bullets.filter(
        (bullet) => bullet.x >= 0 && bullet.x <= canvasWidth.value
    )
    player2.bullets = player2.bullets.filter(
        (bullet) => bullet.x >= 0 && bullet.x <= canvasWidth.value
    )

    // Draw players
    context.drawImage(player1Image, player1.x, player1.y, constants.PLAYER_SIZE, constants.PLAYER_SIZE);
    context.drawImage(player2Image, player2.x, player2.y, constants.PLAYER_SIZE, constants.PLAYER_SIZE);

    // Draw bullets
    context.beginPath()
    context.fillStyle = 'yellow'
    player1.bullets.forEach((bullet) => {
        context.fillRect(bullet.x, bullet.y, constants.BULLET_SIZE, constants.BULLET_SIZE)
    })
    player2.bullets.forEach((bullet) => {
        context.fillRect(bullet.x, bullet.y, constants.BULLET_SIZE, constants.BULLET_SIZE)
    })

    // dont make player 1 go below the top line
    if (
        player1.y + constants.PLAYER_SIZE >
        gameCanvas.value.height * constants.PLAYER_1_AREA_BORDER
    )
        player1.y = gameCanvas.value.height * constants.PLAYER_1_AREA_BORDER - constants.PLAYER_SIZE

    // dont make player 2 go above the bottom line
    if (player2.y < gameCanvas.value.height * constants.PLAYER_2_AREA_BORDER)
        player2.y = gameCanvas.value.height * constants.PLAYER_2_AREA_BORDER

    // display player health
    document.getElementById('player1Hearts').style.width = `${player1.health * 25}px`
    document.getElementById('player2Hearts').style.width = `${player2.health * 25}px`

    // emit player 1 and get player 2 from server
    if (isPlayer1.value) {
        socket.emit('game_player', user.value, socketStore.getConnectedRoom, player1)
    } else {
        socket.emit('game_player', user.value, socketStore.getConnectedRoom, player2)
    }
}

onMounted(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'))
    if (savedUser) {
        user.value = savedUser
        username.value = savedUser.name
    }

    let userObjects = playersObject

    isPlayer1.value = userObjects.player1.playerId === user.value.id

    console.log('userObjects', userObjects)
    console.log('user', user.value)

    player1 = userObjects.player1
    player2 = userObjects.player2

    gameCanvas.value.focus()

    // Game loop
    gameLoopId.value = setInterval(gameLoop, 1000 / 60) // 60 FPS

    // Clean up when component is unmounted
    onUnmounted(() => {
        clearInterval(gameLoopId)
    })

    // TODO move to socket file
    // listen for player 2 from server
    socket.on('game_opponent', (opponent) => {
        // console.log('player2', player)
        if (isPlayer1.value) {
            player2 = opponent
        } else {
            player1 = opponent
        }
    })

    socket.on('level_up', (currentPlayer) => {
        console.log('level_up', currentPlayer)
        currentLevel.value++;
        if (isPlayer1.value) {
            player1.level = currentPlayer.level
            player1.speedMultiplier = currentPlayer.speedMultiplier
        } else {
            player2.level = currentPlayer.level
            player2.speedMultiplier = currentPlayer.speedMultiplier
        }
    })

    socket.on('opponent_revenge', () => {
        opponentWantsRevenge.value = true
    })

    socket.on('play_again', () => {
        playAgain()
    })

    socket.on('game_ended', () => {
        router.push('/')
    })
})
</script>
