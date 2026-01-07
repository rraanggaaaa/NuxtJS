<template>
    <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 lg:hidden">
        <div class="flex items-center justify-around px-2 py-3">
            <button @click="$router.push('/')" class="flex flex-col items-center p-2"
                :class="route.path === '/' ? 'text-blue-600' : 'text-gray-600'">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                <span class="text-xs mt-1">Home</span>
            </button>

            <button @click="toggleQuotesMenu" class="flex flex-col items-center p-2"
                :class="showQuotesMenu ? 'text-blue-600' : 'text-gray-600'">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span class="text-xs mt-1">Quotes</span>
            </button>

            <button @click="openSearch" class="flex flex-col items-center p-2 text-gray-600">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <span class="text-xs mt-1">Search</span>
            </button>

            <button @click="toggleMobileMenu" class="flex flex-col items-center p-2"
                :class="isMenuOpen ? 'text-blue-600' : 'text-gray-600'">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <span class="text-xs mt-1">Menu</span>
            </button>
        </div>

        <div v-if="showQuotesMenu"
            class="absolute bottom-full left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div class="px-4 py-3">
                <h3 class="text-sm font-semibold text-gray-900 mb-2">Pending Approval</h3>
                <div class="space-y-2">
                    <button @click="selectQuote('OCEAN STAR')"
                        class="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                        <span class="text-sm text-gray-700">OCEAN STAR</span>
                        <span class="text-xs text-gray-500">SEPT2020/DD1</span>
                    </button>
                    <button @click="selectQuote('MY GLORY')"
                        class="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                        <span class="text-sm text-gray-700">MY GLORY</span>
                        <span class="text-xs text-gray-500">SEPT2020/DD1</span>
                    </button>
                    <button @click="selectQuote('MY HAPPY')"
                        class="flex items-center justify-between w-full p-2 hover:bg-gray-50 rounded">
                        <span class="text-sm text-gray-700">MY HAPPY</span>
                        <span class="text-xs text-gray-500">OCT2020DD2</span>
                    </button>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from '#app'

const route = useRoute()
const showQuotesMenu = ref(false)
const isMenuOpen = ref(false)

const toggleQuotesMenu = () => {
    showQuotesMenu.value = !showQuotesMenu.value
}

const toggleMobileMenu = () => {
    isMenuOpen.value = !isMenuOpen.value
    emit('openSidebar')
}

const openSearch = () => {
    console.log('Open search on mobile')
}

const selectQuote = (quoteName) => {
    console.log('Selected quote:', quoteName)
    showQuotesMenu.value = false
}

const handleClickOutside = (event) => {
    if (showQuotesMenu.value && !event.target.closest('.mobile-bottom-nav')) {
        showQuotesMenu.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
})

defineEmits(['openSidebar'])
</script>

<style scoped>
.mobile-bottom-nav {
    height: 64px;
    box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.1);
}
</style>