<template>
    <div>
        <NuxtLink v-if="to" :to="to"
            class="flex items-center px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors duration-200" :class="[
                active ? 'bg-blue-50 text-blue-700 border-r-4 border-blue-600' : '',
                collapsed ? 'justify-center' : ''
            ]" @click="$emit('click')">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
            </svg>

            <span v-if="!collapsed" class="ml-3 text-sm font-medium">
                {{ label }}
            </span>

            <svg v-if="showIndicator && !collapsed" class="w-4 h-4 ml-auto transform transition-transform duration-200"
                :class="isExpanded ? 'rotate-90' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
        </NuxtLink>

        <button v-else
            class="flex items-center w-full px-4 py-3 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
            :class="collapsed ? 'justify-center' : ''" @click="$emit('click')">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="icon" />
            </svg>

            <span v-if="!collapsed" class="ml-3 text-sm font-medium">
                {{ label }}
            </span>

            <svg v-if="showIndicator && !collapsed" class="w-4 h-4 ml-auto transform transition-transform duration-200"
                :class="isExpanded ? 'rotate-90' : ''" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
            </svg>
        </button>

        <div v-if="$slots.default">
            <slot />
        </div>
    </div>
</template>

<script setup>
defineProps({
    icon: {
        type: String,
        default: 'M13 10V3L4 14h7v7l9-11h-7z'
    },
    label: {
        type: String,
        required: true
    },
    to: {
        type: String,
        default: null
    },
    active: {
        type: Boolean,
        default: false
    },
    collapsed: {
        type: Boolean,
        default: false
    },
    showIndicator: {
        type: Boolean,
        default: false
    },
    isExpanded: {
        type: Boolean,
        default: false
    }
})

defineEmits(['click'])
</script>