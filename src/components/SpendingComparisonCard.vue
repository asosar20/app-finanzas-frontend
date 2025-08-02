<template>
    <ion-card class="rounded-2xl shadow-lg">
        <ion-card-header>
            <div class="flex justify-between items-center w-full ion-padding">
                <ion-card-title class="text-lg font-bold font-inter text-center">
                    Comparación de Gasto
                </ion-card-title>
            </div>
        </ion-card-header>

        <ion-card-content>
            <div class="space-y-4">
                <!-- Comparación Diario -->
                <div class="flex justify-between items-center">
                    <span class="text-lg font-caveat text-gray-700">Diario</span>
                    <span :class="{
                        'text-green-600': gastoDiarioReal <= gastoDiarioPlan,
                        'text-red-500': gastoDiarioReal > gastoDiarioPlan
                    }" class="text-xl font-bold font-inter transition-all duration-300 ease-in-out">
                        {{ formatCurrency(gastoDiarioReal) }} <p class="text-sm inline">de</p> {{
                            formatCurrency(gastoDiarioPlan) }}
                    </span>
                </div>
                <div class="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div class="h-full transition-all duration-500"
                        :class="gastoDiarioReal <= gastoDiarioPlan ? 'bg-green-500' : 'bg-red-500'"
                        :style="{ width: dailyProgress + '%' }"></div>
                </div>
                <p class="text-xs text-center font-inter">
                    {{ mensajeDiario }}
                </p>

                <!-- Comparación Mensual -->
                <div class="flex justify-between items-center mt-4">
                    <span class="text-lg font-caveat text-gray-700">Mensual</span>
                    <span :class="{
                        'text-green-600': gastoMensualReal <= disponible,
                        'text-red-500': gastoMensualReal > disponible
                    }" class="text-xl font-bold font-inter transition-all duration-300 ease-in-out">
                        {{ formatCurrency(gastoMensualReal) }} <p class="text-sm inline">de</p> {{
                        formatCurrency(disponible) }}
                    </span>
                </div>
                <div class="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                    <div class="h-full transition-all duration-500"
                        :class="gastoMensualReal <= disponible ? 'bg-green-500' : 'bg-red-500'"
                        :style="{ width: monthlyProgress + '%' }"></div>
                </div>
                <p class="text-xs text-center font-inter">
                    {{ mensajeMensual }}
                </p>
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
    gastoAcumulado: number // gasto mensual acumulado
    gastoHoy: number // gasto del día actual
}>()

// Días en el mes actual
const diasEnMes = computed(() => {
    const year = props.currentDate.getFullYear()
    const month = props.currentDate.getMonth() + 1
    return new Date(year, month, 0).getDate()
})

// Límite diario planificado
const gastoDiarioPlan = computed(() =>
    props.disponible > 0 ? props.disponible / diasEnMes.value : 0
)

// Gasto mensual real y diario real
const gastoMensualReal = computed(() => props.gastoAcumulado)
const gastoDiarioReal = computed(() => props.gastoHoy)

// Progresos en %
const dailyProgress = computed(() =>
    Math.min((gastoDiarioReal.value / gastoDiarioPlan.value) * 100, 100)
)
const monthlyProgress = computed(() =>
    Math.min((gastoMensualReal.value / props.disponible) * 100, 100)
)

// Mensajes
const mensajeDiario = computed(() =>
    gastoDiarioReal.value <= gastoDiarioPlan.value
        ? 'Vas ahorrando hoy'
        : 'Has gastado más de lo planificado hoy'
)

const mensajeMensual = computed(() =>
    gastoMensualReal.value <= props.disponible
        ? 'Buen control mensual'
        : 'Has superado el gasto mensual'
)

// Formato moneda
const formatCurrency = (value: number) =>
    new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: 'PEN',
        minimumFractionDigits: 2
    }).format(value)
</script>
