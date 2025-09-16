<script setup />

<template>
    <div class="language-switch-container">
        <v-btn small outlined @click="$i18n.locale = 'de'">DE</v-btn>
        <v-btn small outlined @click="$i18n.locale = 'en'">EN</v-btn>
    </div>
</template>

<script>
export default {
    name: 'LanguageSwitch',
    data() {
        return {
            langs: [
                { code: 'en', text: 'English' },
                { code: 'de', text: 'Deutsch' }
            ]
        }
    }
}
</script>

<style scoped lang="scss">
.language-switch-container {
    display: flex;
    flex-direction: row-reverse;
    gap: 10px;

    button {
        font-size: 12px;
        background-color: var(--color-grey);
        color: white;
    }
}
</style>
