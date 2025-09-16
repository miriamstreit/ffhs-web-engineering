<template>
    <v-dialog v-model="showGameOverDialog" max-width="500" persistent>
        <v-card>
            <v-card-title class="headline">{{ $t('game.gameOver') }}</v-card-title>

            <v-card-text>
                <p v-if="isWinner" class="grey-lighten-1">{{ $t('game.win') }}</p>
                <p v-else class="grey-lighten-1">{{ $t('game.lose') }}</p>
                <p v-if="opponentWantsRevenge" class="grey-lighten-1">{{ $t('game.revenge') }}</p>
            </v-card-text>

            <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                    style="background-color: var(--color-grey); color: white"
                    @click="emit('playAgain')"
                    >{{ $t('game.playAgain') }}</v-btn
                >
                <v-btn
                    style="background-color: var(--color-grey); color: white"
                    @click="emit('leaveGame')"
                    >{{ $t('game.leave') }}</v-btn
                >
            </v-card-actions>
        </v-card>
    </v-dialog>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps(['showDialog', 'isWinner', 'opponentWantsRevenge'])
const emit = defineEmits(['playAgain', 'leaveGame'])

let showGameOverDialog = ref(props.showDialog)

watch(
    () => props.showDialog,
    (value) => {
        showGameOverDialog.value = value
    }
)
</script>
