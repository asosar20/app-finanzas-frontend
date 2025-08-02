<template>
    <div>
        <div class="flex justify-between mb-1 opacity-0 transition-opacity duration-700 ease-out"
            :class="{ 'opacity-100': isVisible }">
            <div class="flex items-center space-x-1">
                <ion-button fill="clear" size="small" class="p-0 min-w-0" @click="$emit('add')"
                    aria-label="Agregar registro">
                    <ion-icon :icon="addOutline" class="w-4 h-4"></ion-icon>
                </ion-button>
                <span class="text-sm font-medium text-gray-700 font-inter">
                    {{ label }}
                </span>
            </div>

            <div class="flex items-center space-x-1">
                <span class="text-sm text-gray-500 font-inter">
                    {{ Intl.NumberFormat().format(value) }} / {{ Intl.NumberFormat().format(max) }} ({{
                    percentage.toFixed(0) }}%)
                </span>
                <ion-button fill="clear" size="small" class="p-0 min-w-0" @click="$emit('view')">
                    <ion-icon :icon="listOutline" class="w-4 h-4"></ion-icon>
                </ion-button>
            </div>
        </div>

        <div class="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div class="h-4 rounded-full transition-all duration-700 ease-out" :style="{
                width: animatedWidth + '%',
                backgroundColor: `var(${color})`,
                transitionProperty: 'width, background-color'
            }"></div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'
import { IonButton, IonIcon } from '@ionic/vue'
import { addOutline, listOutline } from 'ionicons/icons'

const props = defineProps<{
    label: string
    value: number
    max: number
    color: string
}>()

defineEmits(['add', 'view'])

const percentage = computed(() =>
    props.max > 0 ? Math.min((props.value / props.max) * 100, 100) : 0
)

const animatedWidth = ref(0)
const isVisible = ref(false)

onMounted(() => {
    requestAnimationFrame(() => {
        isVisible.value = true
        animatedWidth.value = percentage.value
    })
})

watch(percentage, (newVal) => {
    animatedWidth.value = newVal
})
</script>
