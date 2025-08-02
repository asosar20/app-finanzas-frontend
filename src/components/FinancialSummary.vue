<template>
    <ion-card class="rounded-2xl shadow-lg">
        <ion-card-header>
            <div class="flex justify-between items-center w-full ion-padding">
                <ion-card-title class="text-lg font-bold font-inter">
                    Resumen Financiero
                </ion-card-title>

                <div class="flex items-center space-x-1">
                    <ion-button fill="clear" size="small" @click="$emit('prev-month')" class="p-1 min-w-0"
                        aria-label="Mes anterior">
                        <ion-icon :icon="chevronBackOutline"></ion-icon>
                    </ion-button>

                    <ion-button fill="outline" size="small" class="font-inter">
                        {{ currentMonthYear }}
                    </ion-button>

                    <ion-button fill="clear" size="small" @click="$emit('next-month')" class="p-1 min-w-0"
                        aria-label="Mes siguiente">
                        <ion-icon :icon="chevronForwardOutline"></ion-icon>
                    </ion-button>
                </div>
            </div>
        </ion-card-header>

        <ion-card-content class="space-y-4">
            <ProgressBar label="Ingresos" :value="ingresos" :max="totalIngresos" color="--ion-color-verde"
                @add="$emit('add-ingreso')" @view="$emit('view-ingreso')" />

            <ProgressBar label="Gastos" :value="gastos" :max="totalIngresos" color="--ion-color-rojo"
                @add="$emit('add-gasto')" @view="$emit('view-gasto')" />

            <ProgressBar label="Ahorros" :value="ahorros" :max="totalIngresos" color="--ion-color-azul"
                @add="$emit('add-ahorro')" @view="$emit('view-ahorro')" />

            <ProgressBar label="Disponible" :value="disponible" :max="totalIngresos" color="--ion-color-amarillo"
                @view="$emit('view-disponible')" />

        </ion-card-content>
    </ion-card>
</template>

<script setup lang="ts">
import ProgressBar from '@/components/ProgressBar.vue'
import { IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonButton, IonIcon } from '@ionic/vue'
import { chevronBackOutline, chevronForwardOutline } from 'ionicons/icons'

defineProps<{
    ingresos: number
    gastos: number
    ahorros: number
    disponible: number
    currentMonthYear: string
    totalIngresos: number
}>()

defineEmits([
    'prev-month',
    'next-month',
    'add-ingreso',
    'view-ingreso',
    'add-gasto',
    'view-gasto',
    'add-ahorro',
    'view-ahorro',
    'view-disponible'
])
</script>
