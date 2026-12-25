<template>
  <div class="overflow-hidden bg-white rounded-lg shadow">
    <div class="overflow-x-auto">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th scope="col" class="relative w-10 px-2 sm:px-3">
              <div class="flex items-center justify-center">
                <label class="inline-flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    :checked="selectAll"
                    :indeterminate="selectedOrders.length > 0 && !selectAll"
                    @change="emit('toggle-select-all', $event)"
                    :disabled="orders.length === 0"
                    class="sr-only peer"
                  >
                  <div class="relative w-5 h-5 transition-colors duration-200 bg-white border-2 border-blue-500 rounded-md peer-checked:bg-blue-500 peer-checked:border-blue-500 peer-hover:bg-blue-50">
                    <svg class="absolute inset-0 w-4 h-4 m-auto text-white transition-opacity duration-200 opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="sr-only">Seleccionar pedidos</span>
                </label>
              </div>
            </th>
            <th scope="col" class="px-3 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Pedido
            </th>
            <th scope="col" class="px-3 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Cliente
            </th>
            <th scope="col" class="px-2 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Total
            </th>
            <th scope="col" class="px-2 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Dirección
            </th>
            <th scope="col" class="px-2 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Entrega
            </th>
            <th scope="col" class="px-2 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Estado
            </th>
            <th scope="col" class="px-2 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
              Notas de retiro
            </th>
            <th scope="col" class="px-3 py-3 text-xs font-medium tracking-wider text-right text-gray-500 uppercase">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="order in orders" :key="order.order_id" class="hover:bg-gray-50">
            <td class="relative w-10 px-2 sm:px-3">
              <div class="flex items-center justify-center">
                <label class="inline-flex items-center cursor-pointer group">
                  <input
                    type="checkbox"
                    :value="order.order_id"
                    :checked="selectedOrders.includes(order.order_id)"
                    @change="(e) => emit('toggle-row', order.order_id, (e.target as HTMLInputElement).checked)"
                    class="sr-only peer"
                    title="Seleccionar pedido"
                  >
                  <div class="relative w-5 h-5 transition-colors duration-200 bg-white border-2 border-blue-500 rounded-md peer-checked:bg-blue-500 peer-checked:border-blue-500 peer-hover:bg-blue-50">
                    <svg class="absolute inset-0 w-4 h-4 m-auto text-white transition-opacity duration-200 opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span class="sr-only">Seleccionar pedido #{{ order.order_id }}</span>
                </label>
              </div>
            </td>
            <td class="px-3 py-3 whitespace-nowrap">
              <div class="flex items-center">
                <div>
                  <div class="text-sm font-medium text-gray-900">#{{ order.order_id }}</div>
                  <div class="text-xs text-gray-500">{{ formatDate(order.created_at) }}</div>
                </div>
              </div>
            </td>
            <td class="px-3 py-3">
              <div class="text-sm text-gray-900 truncate max-w-32">{{ order.customer_name }}</div>
              <div class="text-xs text-gray-500 truncate max-w-32">{{ order.customer_email }}</div>
              <div v-if="order.customer_phone" class="text-xs text-gray-500 truncate">{{ order.customer_phone }}</div>
            </td>
            <td class="px-2 py-3 whitespace-nowrap">
              <div class="text-sm font-medium text-gray-900">${{ order.total.toLocaleString() }}</div>
              <div class="text-xs">
                <span :class="getPaymentStatusClass(order.payment_status)" class="inline-flex px-1 py-0.5 text-xs font-medium rounded">
                  {{ getPaymentStatusText(order.payment_status) }}
                </span>
              </div>
            </td>
            <td class="px-2 py-3 max-w-32">
              <div class="text-xs text-gray-900 truncate">
                {{ getFormattedAddress(order) || 'Sin dirección' }}
              </div>
            </td>
            <td class="px-2 py-3 whitespace-nowrap">
              <span :class="getDeliveryMethodClass(order.delivery_method)"
                class="inline-flex px-1 py-0.5 text-xs font-medium rounded">
                {{ getDeliveryMethodText(order.delivery_method) }}
              </span>
            </td>
            <td class="px-2 py-3 whitespace-nowrap">
              <span :class="getOrderPickupStatusConfig(order).class"
                class="inline-flex px-1 py-0.5 text-xs font-medium rounded">
                {{ getOrderPickupStatusConfig(order).text }}
              </span>
            </td>
            <td class="px-2 py-3 whitespace-nowrap">
              <div class="text-xs text-gray-700 max-w-32">{{ order.notes || 'Sin notas' }}</div>
            </td>
            <td class="px-3 py-3 text-sm font-medium text-right whitespace-nowrap">
              <div class="flex items-center justify-end space-x-2">
                <button @click="emit('verify-payment', order)" class="p-1 text-orange-600 hover:text-orange-800" title="Verificar pago" aria-label="Verificar pago">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </button>

                <button @click="emit('manage-tracking', order)" class="p-1 text-green-600 hover:text-green-800" title="Gestionar retiro" aria-label="Gestionar retiro">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                </button>

                <button @click="emit('delete-order', order.order_id)" class="p-1 text-red-600 hover:text-red-800" title="Eliminar pedido" aria-label="Eliminar pedido">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>

                <button @click="emit('view-details', order)" class="p-1 text-gray-600 hover:text-gray-800" title="Ver detalles" aria-label="Ver detalles">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="!loading && orders.length === 0" class="py-12 text-center">
      <svg class="w-12 h-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
      <h3 class="mt-2 text-sm font-medium text-gray-900">No hay pedidos</h3>
      <p class="mt-1 text-sm text-gray-500">No se encontraron pedidos con los filtros seleccionados.</p>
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
  orders: Order[];
  selectedOrders: number[];
  selectAll: boolean;
  loading: boolean;
}>();

const emit = defineEmits<{
  'toggle-select-all': [event: Event];
  'toggle-row': [orderId: number, checked: boolean];
  'verify-payment': [order: Order];
  'manage-tracking': [order: Order];
  'delete-order': [orderId: number];
  'view-details': [order: Order];
}>();

const getFormattedAddress = (order: Order | null): string => {
  if (!order) return '';
  const customer = order.customer || {
    address: order.shipping_address,
    city: undefined,
    postal_code: undefined,
    province: undefined,
  };
  const addressParts: string[] = [];
  if (customer.address) addressParts.push(customer.address);
  if (customer.city) addressParts.push(customer.city);
  if (customer.postal_code) addressParts.push(`CP ${customer.postal_code}`);
  if (customer.province) addressParts.push(customer.province);
  return addressParts.join(', ');
};
</script>

<style scoped>
button, label:has(input[type="checkbox"]) {
  min-block-size: 44px;
  min-inline-size: 44px;
  align-items: center;
  justify-content: center;
}
</style>
