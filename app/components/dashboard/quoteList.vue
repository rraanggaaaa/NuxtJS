<template>
    <div>
        <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Quotes Pending Approval</h2>
            <p class="text-gray-600">Review and approve pending ship quotations</p>
        </div>

        <div class="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div class="flex items-center space-x-4">
                <div class="relative">
                    <input type="text" placeholder="Search quotes..."
                        class="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-64">
                    <div class="absolute left-3 top-2.5">
                        <svg class="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <QuoteCard v-for="quote in quotes" :key="quote.id" :quote="quote" />
        </div>
    </div>
</template>

<script setup>
import QuoteCard from './quoteCard'

const quotes = [
    {
        id: 1,
        shipName: 'OCEAN STAR',
        client: 'Kempell',
        location: 'Singapore',
        reference: 'SEPT2020/DD1'
    },
    {
        id: 2,
        shipName: 'MY GLORY',
        client: 'Bombay Dockyard',
        location: 'Mumbai, India',
        reference: 'SEPT2020/DD1'
    },
    {
        id: 3,
        shipName: 'MY HAPPY',
        client: 'Hindustan Shipyard Limited',
        location: 'Visakhapatnam, India',
        reference: 'OCT2020DD2'
    },
]
</script>