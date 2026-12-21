<template>
  <div v-if="open && order" class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex items-end justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
      <div class="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" @click="emit('close')"></div>

      <div class="inline-block overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
        <div class="px-4 pt-5 pb-4 bg-white sm:p-6 sm:pb-4">
          <div class="sm:flex sm:items-start">
            <div class="flex items-center justify-center flex-shrink-0 w-12 h-12 mx-auto bg-orange-100 rounded-full sm:mx-0 sm:h-10 sm:w-10">
              <svg class="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div class="w-full mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
              <h3 class="text-lg font-medium leading-6 text-gray-900">
                Verificar Pago - Pedido #{{ order.order_id }}
              </h3>

              <div class="mt-4 space-y-4">
                <div class="p-3 rounded-md bg-gray-50">
                  <p class="text-sm font-medium text-gray-700">Método de Pago:</p>
                  <p class="text-sm text-gray-900">{{ getPaymentMethodText(order.payment_method) }}</p>
                </div>

                <div class="p-3 rounded-md bg-gray-50">
                  <p class="text-sm font-medium text-gray-700">Estado de Pago Actual:</p>
                  <span :class="getPaymentStatusClass(order.payment_status)"
                    class="inline-flex px-2 py-1 text-xs font-semibold rounded-full">
                    {{ getPaymentStatusText(order.payment_status) }}
                  </span>
                </div>

                <div class="p-3 rounded-md bg-gray-50">
                  <p class="text-sm font-medium text-gray-700">Total:</p>
                  <p class="text-lg font-bold text-gray-900">${{ order.total?.toLocaleString() }}</p>
                </div>

                <div>
                  <label class="block mb-1 text-sm font-medium text-gray-700">
                    Estado del Pago
                  </label>
                  <select
                    :value="selectedPaymentStatus"
                    @change="emit('update:selectedPaymentStatus', ($event.target as HTMLSelectElement).value)"
                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                  >
                    <option value="pending">Pendiente</option>
                    <option value="paid">Pagado</option>
                    <option value="cancelled">Cancelado</option>
                  </select>
                </div>

                <div>
                  <label class="block mb-1 text-sm font-medium text-gray-700">
                    Notas de Verificación
                  </label>
                  <textarea
                    :value="verificationNotes"
                    @input="emit('update:verificationNotes', ($event.target as HTMLTextAreaElement).value)"
                    rows="3"
                    class="w-full px-3 py-2 text-sm border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                    placeholder="Notas sobre la verificación del pago..."
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="px-4 py-3 bg-gray-50 sm:px-6 sm:flex sm:flex-row-reverse">
          <button
            @click="emit('save')"
            :disabled="loading"
            class="inline-flex justify-center w-full px-4 py-2 text-base font-medium text-white bg-blue-600 border border-transparent rounded-md shadow-sm hover:bg-blue-700 disabled:opacity-50 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Actualizar Estado
          </button>
          <button
            @click="emit('close')"
            class="inline-flex justify-center w-full px-4 py-2 mt-3 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Order } from '../../types/orders/order.types';
import { getPaymentStatusClass, getPaymentStatusText } from '../../utils/orderStatusUtils';

defineProps<{
  open: boolean;
  order: Order | null;
  selectedPaymentStatus: string;
  verificationNotes: string;
  loading: boolean;
}>();

const emit = defineEmits<{
  close: [];
  save: [];
  'update:selectedPaymentStatus': [value: string];
  'update:verificationNotes': [value: string];
}>();

const getPaymentMethodText = (method: string | undefined): string => {
  if (!method) return 'No especificado';
  const methodTexts: Record<string, string> = {
    bank_transfer: 'Transferencia bancaria',
    transfer: 'Transferencia bancaria',
    mercadopago: 'Mercado Pago',
    cash: 'Efectivo',
  };
  return methodTexts[method.toLowerCase()] || method;
};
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
