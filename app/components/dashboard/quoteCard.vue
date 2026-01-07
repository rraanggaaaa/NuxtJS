<template>
    <div class="bg-white rounded-lg shadow border border-gray-200 hover:shadow-md transition-shadow duration-200">
        <div class="p-5">
            <!-- Ship Name -->
            <div class="mb-4">
                <h3 class="text-lg font-bold text-gray-900 mb-1">{{ quote.shipName }}</h3>
                <div class="flex items-center text-sm text-gray-600">
                    <svg class="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Ship Quote
                </div>
            </div>

            <!-- Client Details -->
            <div class="space-y-3">
                <div class="flex items-start">
                    <div class="flex-shrink-0 w-8">
                        <div class="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center">
                            <svg class="h-3 w-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                                    clip-rule="evenodd" />
                            </svg>
                        </div>
                    </div>
                    <div class="ml-3">
                        <p class="text-sm font-medium text-gray-900">{{ quote.client }}</p>
                        <p class="text-xs text-gray-600">{{ quote.location }}</p>
                    </div>
                </div>

                <!-- Quote Reference -->
                <div class="flex items-start">
                    <div class="flex-shrink-0 w-8">
                        <div class="h-6 w-6 rounded-full bg-green-100 flex items-center justify-center">
                            <svg class="h-3 w-3 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                        </div>
                    </div>
                    <div class="ml-3">
                        <p class="text-sm font-medium text-gray-900">Reference</p>
                        <p class="text-xs font-mono text-gray-700">{{ quote.reference }}</p>
                    </div>
                </div>
            </div>

            <!-- Status -->
            <div class="mt-6 pt-4 border-t border-gray-100">
                <div class="flex items-center">
                    <span
                        class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <span class="w-2 h-2 mr-1 bg-yellow-400 rounded-full"></span>
                        Pending Approval
                    </span>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
defineProps({
    quote: {
        type: Object,
        required: true,
        default: () => ({
            shipName: '',
            client: '',
            location: '',
            reference: ''
        })
    }
})
</script>