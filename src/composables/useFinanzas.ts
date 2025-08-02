import { ref, computed } from 'vue'
//import { obtenerIngresos, obtenerGastos, obtenerAhorros } from '@/utils/storage' // o LocalForage

export function useFinanzas() {
  const ingresos = ref(0)
  const gastos = ref(0)
  const ahorros = ref(0)

  const metaIngresos = ref(5000)
  const metaGastos = ref(3000)
  const metaAhorros = ref(1000)

  const disponible = computed(() => ingresos.value - gastos.value - ahorros.value)

  // Cargar datos iniciales
  const cargarDatos = async () => {
    //ingresos.value = await obtenerIngresos()
    //gastos.value = await obtenerGastos()
    //ahorros.value = await obtenerAhorros()
  }

  return { ingresos, gastos, ahorros, metaIngresos, metaGastos, metaAhorros, disponible, cargarDatos }
}
