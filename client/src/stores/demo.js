import { defineStore } from 'pinia'
import httpClient from '@/api/ApiClient'

export const useDemoStore = defineStore('useDemoStore', {
    state: () => ({
        data: null,
        roleList: null
    }),
    getters: {
        getData: (state) => state.data,
        getRoles: (state) => state.roleList
    },
    actions: {
        async fetchData() {
            try {
                const response = await httpClient.get('/')
                this.data = response.data.message
            } catch (error) {
                console.error('Error fetching data:', error)
                throw error
            }
        },
        async fetchRoles() {
            try {
                const response = await httpClient.get('/roles')
                this.roleList = response.data.roleList
            } catch (error) {
                console.error('Error fetching data:', error)
                throw error
            }
        }
    }
})
