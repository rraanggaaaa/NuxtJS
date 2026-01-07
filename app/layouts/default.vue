<template>
    <div class="min-h-screen bg-gray-50">
        <nav class="bg-white shadow-sm border-b border-gray-200 lg:hidden">
            <div class="px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between h-16">
                    <div class="flex items-center">
                        <button @click="openMobileSidebar" class="p-2 rounded-md text-gray-700">
                            <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>
                        <h1 class="ml-4 text-xl font-bold text-gray-800">Dashboard</h1>
                    </div>
                    <div class="flex items-center">
                    </div>
                </div>
            </div>
        </nav>

        <div class="flex">
            <Sidebar ref="sidebar" />

            <main class="flex-1 lg:ml-0 transition-all duration-300"
                :class="isSidebarCollapsed ? 'lg:ml-20' : 'lg:ml-4'">
                <div class="p-4 sm:p-6 lg:p-8">
                    <slot />
                </div>

                <div class="pb-16 lg:pb-0"></div>
            </main>
        </div>

        <MobileBottomNav @openSidebar="openMobileSidebar" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '~/components/sidebar/sidebar.vue'
import MobileBottomNav from '~/components/sidebar/mobileBottomNav.vue'

const sidebar = ref(null)
const isSidebarCollapsed = ref(false)

const openMobileSidebar = () => {
    if (sidebar.value) {
        sidebar.value.openMobileSidebar()
    }
}
</script>