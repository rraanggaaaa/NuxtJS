<template>
    <div>
        <aside class="hidden lg:flex flex-col bg-white border-r border-gray-200 transition-all duration-300 ease-in-out"
            :class="isCollapsed ? 'w-20' : 'w-64'">
            <div class="p-4 border-b border-gray-200">
                <div class="flex items-center justify-between">
                    <h1 v-if="!isCollapsed" class="text-xl font-bold text-gray-800">Dashboard</h1>
                    <button @click="toggleSidebar" class="p-2 rounded-lg hover:bg-gray-100 transition-colors">
                        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path v-if="!isCollapsed" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

            <div class="flex-1 overflow-y-auto py-4">
                <div class="mb-6">
                    <h3 v-if="!isCollapsed" class="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Main
                    </h3>
                    <SidebarItem
                        icon="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                        label="Dashboard" to="/" :active="route.path === '/'" :collapsed="isCollapsed" />
                </div>

                <div class="mb-6">
                    <h3 v-if="!isCollapsed" class="px-4 mb-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                        Navigation
                    </h3>
                    <SidebarItem
                        icon="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                        label="Quotes" to="/quotes" :active="route.path === '/quotes'" :collapsed="isCollapsed" />
                    <SidebarItem
                        icon="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        label="Reports" to="/reports" :active="route.path === '/reports'" :collapsed="isCollapsed" />
                    <SidebarItem
                        icon="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                        label="Settings" to="/settings" :active="route.path === '/settings'" :collapsed="isCollapsed" />
                </div>
            </div>

            <div class="p-4 border-t border-gray-200">
                <div class="flex items-center">
                    <div class="flex-shrink-0">
                        <div
                            class="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                            DROZ
                        </div>
                    </div>
                    <div v-if="!isCollapsed" class="ml-3 flex-1">
                        <p class="text-sm font-medium text-gray-900">Dwi Rangga Okta Z</p>
                        <p class="text-xs text-gray-500">Karyawan</p>
                    </div>
                    <button v-if="!isCollapsed" class="ml-2 text-gray-500 hover:text-gray-700">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                        </svg>
                    </button>
                </div>
            </div>
        </aside>

        <div v-if="isMobileSidebarOpen" class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
            @click="closeMobileSidebar"></div>

        <aside v-if="isMobileSidebarOpen"
            class="fixed inset-y-0 left-0 w-64 bg-white z-50 lg:hidden transform transition-transform duration-300 ease-in-out"
            :class="isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'">
            <div class="h-full flex flex-col">
                <div class="p-4 border-b border-gray-200">
                    <div class="flex items-center justify-between">
                        <h1 class="text-xl font-bold text-gray-800">Dashboard</h1>
                        <button @click="closeMobileSidebar" class="p-2 rounded-lg hover:bg-gray-100">
                            <svg class="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div class="flex-1 overflow-y-auto py-4">
                </div>
            </div>
        </aside>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from '#app'

const route = useRoute()
const isCollapsed = ref(false)
const isMobileSidebarOpen = ref(false)
const expandedQuotes = ref([])

const toggleSidebar = () => {
    isCollapsed.value = !isCollapsed.value
}

const openMobileSidebar = () => {
    isMobileSidebarOpen.value = true
}

const closeMobileSidebar = () => {
    isMobileSidebarOpen.value = false
}

const toggleQuoteDetails = (id) => {
    const index = expandedQuotes.value.indexOf(id)
    if (index > -1) {
        expandedQuotes.value.splice(index, 1)
    } else {
        expandedQuotes.value.push(id)
    }
}

const openSearch = () => {
    console.log('Open search')
}

const handleEscape = (e) => {
    if (e.key === 'Escape' && isMobileSidebarOpen.value) {
        closeMobileSidebar()
    }
}

const checkScreenSize = () => {
    if (window.innerWidth >= 1024) {
        isMobileSidebarOpen.value = false
    }
}

onMounted(() => {
    window.addEventListener('keydown', handleEscape)
    window.addEventListener('resize', checkScreenSize)
    checkScreenSize()
})

onUnmounted(() => {
    window.removeEventListener('keydown', handleEscape)
    window.removeEventListener('resize', checkScreenSize)
})
</script>