<template>
    <ion-page>
        <TitlePage title="Finanzas App" />

        <ion-content class="ion-padding space-y-6">
            <FinancialSummary :ingresos="ingresos" :gastos="gastos" :ahorros="ahorros" :totalIngresos="ingresos"
                :disponible="disponible" :currentMonthYear="currentMonthYear" @prev-month="prevMonth"
                @next-month="nextMonth" @add-ingreso="addIngreso" @view-ingreso="viewIngreso" @add-gasto="addGasto"
                @view-gasto="viewGasto" @add-ahorro="addAhorro" @view-ahorro="viewAhorro"
                @view-disponible="viewDisponible" />

            <MonthlyPlanningRange v-model="ahorroDeseado" :disponible="disponible" :step="10"
                @save="guardarPlanificacion" />

            <SpendingLimitsCard :disponible="disponible" :currentDate="currentDate" />

            <SpendingComparisonCard :disponible="disponible" :currentDate="currentDate" :gastoAcumulado="gastoAcumulado"
                :gastoHoy="gastoHoy" />

        </ion-content>
    </ion-page>
</template>

<script setup lang="ts">
import TitlePage from '@/components/TitlePage.vue'
import FinancialSummary from '@/components/FinancialSummary.vue'
import { IonPage, IonContent } from '@ionic/vue'
import { ref, computed } from 'vue'
import MonthlyPlanningRange from '@/components/MonthlyPlanningRange.vue'
import SpendingLimitsCard from '@/components/SpendingLimitsCard.vue'
import SpendingComparisonCard from '@/components/SpendingComparisonCard.vue'

const ingresos = ref(4000)
const gastos = ref(2000)
const ahorros = ref(500)

const disponible = computed(() => ingresos.value - gastos.value - ahorros.value)

const currentDate = ref(new Date())
const currentMonthYear = computed(() =>
    currentDate.value.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' }).toUpperCase()
)

const prevMonth = () => {
    currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() - 1, 1)
}
const nextMonth = () => {
    currentDate.value = new Date(currentDate.value.getFullYear(), currentDate.value.getMonth() + 1, 1)
}

const addIngreso = () => console.log('Agregar ingreso')
const viewIngreso = () => console.log('Ver ingresos')
const addGasto = () => console.log('Agregar gasto')
const viewGasto = () => console.log('Ver gastos')
const addAhorro = () => console.log('Agregar ahorro')
const viewAhorro = () => console.log('Ver ahorros')
const viewDisponible = () => console.log('Ver disponible')

const ahorroDeseado = ref(0)

const guardarPlanificacion = () => {
    console.log('Planificación guardada:', ahorroDeseado.value)
}

const gastoAcumulado = ref(1200) // gasto acumulado del mes actual
const gastoHoy = ref(80) // gasto del día actual


</script>
