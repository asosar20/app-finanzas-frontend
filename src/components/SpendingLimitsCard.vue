<template>
    <ion-card class="rounded-2xl shadow-lg">
        <ion-card-header>
            <div class="flex justify-between items-center w-full ion-padding">
                <ion-card-title class="text-lg font-bold font-inter text-center">
                    Límites de Gasto
                </ion-card-title>
            </div>
        </ion-card-header>

        <ion-card-content>
            <div class="grid grid-cols-2 gap-4 items-center">
                <!-- Gasto Diario -->
                <div class="flex flex-col space-y-2 text-center">
                    <div :key="gastoDiario"
                        class="text-2xl font-bold font-inter transition-all duration-300 ease-out animate-bounce text-gray-800">
                        {{ formatCurrency(gastoDiario) }}
                    </div>
                    <label class="text-lg font-medium text-gray-700 font-caveat">
                        Gasto Diario
                    </label>
                </div>

                <!-- Gasto Semanal -->
                <div class="flex flex-col space-y-2 text-center">
                    <div :key="gastoSemanal"
                        class="text-2xl font-bold font-inter transition-all duration-300 ease-out animate-bounce text-gray-800">
                        {{ formatCurrency(gastoSemanal) }}
                    </div>
                    <label class="text-lg font-medium text-gray-700 font-caveat">
                        Gasto Semanal
                    </label>
                </div>
            </div>
        </ion-card-content>
    </ion-card>
</template>

<script setup lang="ts">
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent } from '@ionic/vue'
import { computed } from 'vue'

const props = defineProps<{
    disponible: number
    currentDate: Date
}>()

const diasEnMes = computed(() => {
    const year = props.currentDate.getFullYear()
    const month = props.currentDate.getMonth() + 1
    return new Date(year, month, 0).getDate()
})

const gastoDiario = computed(() =>
    props.disponible > 0 ? props.disponible / diasEnMes.value : 0
)

const gastoSemanal = computed(() =>
    props.disponible > 0 ? props.disponible / 4.3 : 0
)

const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
        minimumFractionDigits: 2
    }).format(value)
</script>
