<template>
    <ion-card class="rounded-2xl shadow-lg">
        <ion-card-header>
            <div class="flex justify-between items-center w-full ion-padding">
                <ion-card-title class="text-lg font-bold font-inter text-center">
                    Planificación Mensual
                </ion-card-title>

                <ion-button fill="clear" size="small" class="p-0 min-w-0" @click="$emit('save')">
                    <ion-icon :icon="saveOutline" class="w-4 h-4"></ion-icon>
                </ion-button>
            </div>
        </ion-card-header>

        <ion-card-content>
            <div class="flex flex-col space-y-4">
                <!-- Slider -->
                <input type="range" min="0" :max="disponible" :step="step" v-model.number="ahorroDeseado"
                    @touchstart="desactivarMenuSwipe" @touchend="activarMenuSwipe" class="w-full accent-green-600" />

                <!-- Valores -->
                <div class="flex justify-between text-center">
                    <div class="flex flex-col w-1/2">
                        <span class="text-2xl font-bold font-inter text-gray-800 transition-transform duration-200"
                            :class="{ 'scale-110': animar }">
                            {{ formatCurrency(ahorroDeseado) }}
                        </span>
                        <span class="text-lg font-medium text-gray-700 font-caveat">Ahorro Deseado</span>
                    </div>

                    <div class="flex flex-col w-1/2">
                        <span class="text-2xl font-bold font-inter transition-transform duration-200" :class="[
                            gastoPosible < 0 ? 'text-red-500' : 'text-green-600',
                            animar ? 'scale-110' : ''
                        ]">
                            {{ formatCurrency(gastoPosible) }}
                        </span>
                        <span class="text-lg font-medium text-gray-700 font-caveat">Disponible para Gastar</span>
                    </div>
                </div>

                <!-- Porcentaje -->
                <div class="text-lg text-gray-500 text-center font-inter transition-transform duration-200"
                    :class="{ 'scale-105': animar }">
                    Ahorro equivale a {{ porcentajeAhorro }}% del disponible
                </div>
            </div>
        </ion-card-content>
    </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon } from '@ionic/vue'
import { computed, ref, watch } from 'vue'
import { saveOutline } from 'ionicons/icons'
import { menuController } from '@ionic/vue'

const props = defineProps<{
    disponible: number
    modelValue: number
    step?: number
}>()

const emit = defineEmits<{
    (e: 'update:modelValue', value: number): void
    (e: 'save'): void
}>()

const step = computed(() => props.step ?? 10)

const ahorroDeseado = ref(props.modelValue)
const animar = ref(false)

watch(
    () => props.modelValue,
    (val) => {
        ahorroDeseado.value = val
    }
)

watch(ahorroDeseado, (val) => {
    if (val > props.disponible) ahorroDeseado.value = props.disponible
    if (val < 0) ahorroDeseado.value = 0
    emit('update:modelValue', ahorroDeseado.value)

    animar.value = true
    setTimeout(() => (animar.value = false), 200)
})

const gastoPosible = computed(() => props.disponible - ahorroDeseado.value)

const porcentajeAhorro = computed(() =>
    props.disponible > 0 ? ((ahorroDeseado.value / props.disponible) * 100).toFixed(2) : '0'
)

const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN', minimumFractionDigits: 2 }).format(value)

const desactivarMenuSwipe = () => {
    menuController.swipeGesture(false)
}

const activarMenuSwipe = () => {
    menuController.swipeGesture(true)
}
</script>
