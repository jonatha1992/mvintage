<template>
  <div v-if="open" class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex items-end justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
      <div class="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" @click="emit('close')"></div>

      <div class="inline-block overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <form @submit.prevent="emit('save')">
          <div class="px-4 pt-5 pb-4 bg-white sm:p-6 sm:pb-4">
            <div class="sm:flex sm:items-start">
              <div class="flex items-center justify-center flex-shrink-0 w-12 h-12 mx-auto bg-blue-100 rounded-full sm:mx-0 sm:h-10 sm:w-10">
                <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div class="w-full mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                <h3 class="text-lg font-medium leading-6 text-gray-900">
                  Gestionar retiro - Pedido #{{ order?.order_id }}
                </h3>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-3 rounded-md bg-gray-50">
                    <label class="block text-sm font-medium text-gray-700">Estado Actual:</label>
                    <span :class="getOrderPickupStatusConfig(order).class" class="inline-flex px-2 py-1 text-xs font-medium rounded">
                      {{ getOrderPickupStatusConfig(order).text }}
                    </span>
                  </div>

                  <div>
                    <label for="shippingStatusSelect" class="block mb-1 text-sm font-medium text-gray-700">
                      Cambiar estado del pedido
                    </label>
                    <select
                      id="shippingStatusSelect"
                      :value="newShippingStatus"
                      @change="emit('update:newShippingStatus', ($event.target as HTMLSelectElement).value)"
                      class="w-full px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Mantener estado actual</option>
                      <option value="pending">Pendiente de pago</option>
                      <option value="prepared">Listo para retirar</option>
                      <option value="delivered">Retirado</option>
                    </select>
                  </div>

                  <div>
                    <label for="pickup-notes" class="block mb-1 text-sm font-medium text-gray-700">
                      Notas del pedido
                    </label>
                    <textarea
                      id="pickup-notes"
                      :value="shippingNotes"
                      @input="emit('update:shippingNotes', ($event.target as HTMLTextAreaElement).value)"
                      rows="3"
                      class="w-full px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Notas sobre el pedido..."
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="px-4 py-3 bg-gray-50 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="submit"
              :disabled="loading"
              class="inline-flex justify-center w-full px-4 py-2 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 disabled:opacity-50 sm:ml-3 sm:w-auto sm:text-sm"
            >
              <span class="text-white" v-if="loading">Guardando...</span>
              <span class="text-white" v-else>Guardar</span>
            </button>
            <button
              type="button"
              @click="emit('close')"
              class="inline-flex justify-center w-full px-4 py-2 mt-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Order } from '../../types/orders/order.types';
import { getOrderPickupStatusConfig } from '../../utils/orderStatusUtils';

defineProps<{
  open: boolean;
  order: Order | null;
  newShippingStatus: string;
  shippingNotes: string;
  loading: boolean;
}>();

const emit = defineEmits<{
  close: [];
  save: [];
  'update:newShippingStatus': [value: string];
  'update:shippingNotes': [value: string];
}>();
</script>

<style scoped>
button, select, textarea {
  min-block-size: 44px;
}
button {
  min-inline-size: 44px;
  align-items: center;
  justify-content: center;
}
</style>
