<script setup>
import { RouterView } from 'vue-router'
import LanguageSwitch from '@/components/common/LanguageSwitch.vue'
import ChatView from '@/views/ChatView.vue'
</script>

<template>
    <v-container class="main-container">
        <v-row>
            <v-col cols="12">
                <LanguageSwitch />
            </v-col>
        </v-row>
        <v-row>
            <v-col cols="9">
                <RouterView />
            </v-col>
            <v-col cols="3">
                <ChatView />
            </v-col>
        </v-row>
    </v-container>
</template>

<style>
body {
    /* background-image: url('./assets/background.gif'); */
    background-color: var(--color-black);
    background-repeat: no-repeat;
    background-attachment: fixed;
    background-size: cover;
}

.main-container {
    margin: 0px !important;
    padding: 0px !important;
    max-width: 100% !important;
}
</style>
