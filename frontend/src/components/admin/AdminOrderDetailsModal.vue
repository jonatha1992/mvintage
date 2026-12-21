<template>
  <div v-if="open && order" class="fixed inset-0 z-50 overflow-y-auto">
    <div class="flex items-end justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
      <div class="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" @click="emit('close')"></div>

      <div class="inline-block overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-xl sm:my-8 sm:align-middle sm:max-w-3xl sm:w-full">
        <div class="px-4 pt-5 pb-4 bg-white sm:p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-medium leading-6 text-gray-900">
              Detalles del Pedido #{{ order.order_id }}
            </h3>
            <button @click="emit('close')" class="text-gray-400 hover:text-gray-500">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div class="p-4 rounded-lg bg-gray-50">
              <h4 class="mb-3 text-sm font-semibold text-gray-900">Información del Cliente</h4>
              <div class="space-y-2">
                <div>
                  <span class="text-xs text-gray-500">Nombre:</span>
                  <p class="text-sm text-gray-900">{{ getCustomerName(order) }}</p>
                </div>
                <div>
                  <span class="text-xs text-gray-500">Email:</span>
                  <p class="text-sm text-gray-900">{{ getCustomerEmail(order) }}</p>
                </div>
                <div v-if="getCustomerPhone(order) !== 'N/A'">
                  <span class="text-xs text-gray-500">Teléfono:</span>
                  <p class="text-sm text-gray-900">{{ getCustomerPhone(order) }}</p>
                </div>
              </div>
            </div>

            <div class="p-4 rounded-lg bg-gray-50">
              <h4 class="mb-3 text-sm font-semibold text-gray-900">Información del Pago</h4>
              <div class="space-y-2">
                <div>
                  <span class="text-xs text-gray-500">Estado del Pago:</span>
                  <span :class="getPaymentStatusClass(order.payment_status)"
                    class="inline-flex px-2 py-1 ml-1 text-xs font-semibold rounded-full">
                    {{ getPaymentStatusText(order.payment_status) }}
                  </span>
                </div>
                <div>
                  <span class="text-xs text-gray-500">Total:</span>
                  <p class="text-sm font-semibold text-gray-900">${{ order.total?.toLocaleString() }}</p>
                </div>
                <div>
                  <span class="text-xs text-gray-500">Fecha:</span>
                  <p class="text-sm text-gray-900">{{ formatDate(order.created_at) }}</p>
                </div>
                <div>
                  <span class="text-xs text-gray-500">Método de Pago:</span>
                  <p class="text-sm text-gray-900">{{ getPaymentMethodText(order.payment_method) }}</p>
                </div>
              </div>
            </div>

            <div class="p-4 rounded-lg bg-gray-50 md:col-span-2">
              <h4 class="mb-3 text-sm font-semibold text-gray-900">Información de Retiro</h4>
              <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <span class="text-xs text-gray-500">Modalidad:</span>
                  <span :class="getDeliveryMethodClass(order.delivery_method)"
                    class="inline-flex px-2 py-1 ml-1 text-xs font-semibold rounded-full">
                    {{ getDeliveryMethodText(order.delivery_method) }}
                  </span>
                </div>
                <div>
                  <span class="text-xs text-gray-500">Estado del Retiro:</span>
                  <span :class="getOrderPickupStatusConfig(order).class"
                    class="inline-flex px-2 py-1 ml-1 text-xs font-semibold rounded-full">
                    {{ getOrderPickupStatusConfig(order).text }}
                  </span>
                </div>
              </div>
            </div>

            <div v-if="order.notes" class="p-4 rounded-lg bg-gray-50 md:col-span-2">
              <h4 class="mb-2 text-sm font-semibold text-gray-900">Notas</h4>
              <p class="text-sm text-gray-700">{{ order.notes }}</p>
            </div>
          </div>
        </div>

        <div class="px-4 py-3 bg-gray-50 sm:px-6 sm:flex sm:flex-row-reverse">
          <button @click="emit('close')"
            class="inline-flex justify-center w-full px-4 py-2 text-base font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 sm:mt-0 sm:w-auto sm:text-sm">
            Cerrar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Order } from '../../types/orders/order.types';
import { formatDate } from '../../utils/orderUtils';
import {
  getPaymentStatusClass,
  getPaymentStatusText,
  getOrderPickupStatusConfig,
  getDeliveryMethodClass,
  getDeliveryMethodText,
} from '../../utils/orderStatusUtils';

defineProps<{
  open: boolean;
  order: Order | null;
}>();

const emit = defineEmits<{
  close: [];
}>();

const getCustomerName = (order: Order | null): string =>
  order?.customer?.name || order?.customer_name || 'N/A';

const getCustomerEmail = (order: Order | null): string =>
  order?.customer?.email || order?.customer_email || 'N/A';

const getCustomerPhone = (order: Order | null): string =>
  order?.customer?.phone || order?.customer_phone || 'N/A';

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
button {
  min-block-size: 44px;
  min-inline-size: 44px;
  align-items: center;
  justify-content: center;
}
</style>
