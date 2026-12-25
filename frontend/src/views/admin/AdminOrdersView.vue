<template>
  <div class="min-h-screen bg-gray-50">
    <div class="px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 font-heading">Gestión de Retiros</h1>
        <p class="mt-2 text-gray-600 font-body">
          Administrá pedidos y controlá el estado de los retiros en el local
        </p>
      </div>

      <div class="mb-6 border-b border-gray-200">
        <nav class="flex space-x-8">
          <router-link
            to="/admin/products"
            class="px-1 py-4 text-sm font-medium text-gray-500 transition-colors border-b-2 border-transparent hover:text-gray-700 hover:border-gray-300 whitespace-nowrap"
          >
            <span class="font-body">Productos</span>
          </router-link>
          <router-link
            to="/admin/users"
            class="px-1 py-4 text-sm font-medium text-gray-500 transition-colors border-b-2 border-transparent hover:text-gray-700 hover:border-gray-300 whitespace-nowrap"
          >
            <span class="font-body">Usuarios</span>
          </router-link>
          <router-link
            to="/admin/orders"
            class="px-1 py-4 text-sm font-medium text-gray-900 border-b-2 border-black whitespace-nowrap"
          >
            <span class="font-body">Pedidos</span>
          </router-link>
        </nav>
      </div>

      <div v-if="statistics" class="grid grid-cols-1 gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        <div class="overflow-hidden bg-white rounded-lg shadow">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="w-6 h-6 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="flex-1 w-0 ml-5">
                <dl>
                  <dt class="text-sm font-medium text-gray-600 truncate font-body">Pendientes de Retiro</dt>
                  <dd class="text-lg font-medium text-gray-900 font-body">{{ statistics.pending_shipment }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div class="overflow-hidden bg-white rounded-lg shadow">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                </svg>
              </div>
              <div class="flex-1 w-0 ml-5">
                <dl>
                  <dt class="text-sm font-medium text-gray-600 truncate font-body">Listos para retirar</dt>
                  <dd class="text-lg font-medium text-gray-900 font-body">{{ statistics.shipped_orders }}</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div class="overflow-hidden bg-white rounded-lg shadow">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div class="flex-1 w-0 ml-5">
                <dl>
                  <dt class="text-sm font-medium text-gray-600 truncate font-body">Tasa de Retiro</dt>
                  <dd class="text-lg font-medium text-gray-900 font-body">{{ statistics.shipping_rate_percent }}%</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div class="overflow-hidden bg-white rounded-lg shadow">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0">
                <svg class="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div class="flex-1 w-0 ml-5">
                <dl>
                  <dt class="text-sm font-medium text-gray-600 truncate font-body">Tiempo Promedio</dt>
                  <dd class="text-lg font-medium text-gray-900 font-body">{{ statistics.avg_processing_hours }}h</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="flex items-center justify-between p-4 mb-6 bg-white rounded-lg shadow">
        <div class="flex items-center space-x-4">
          <div class="flex items-center space-x-2">
            <label for="statusFilter" class="text-sm font-medium text-gray-700">Filtrar por estado:</label>
            <select
              id="statusFilter"
              v-model="statusFilter"
              @change="loadOrders"
              class="w-full max-w-xs px-3 py-2 text-sm bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Todos</option>
              <option value="pending">Pendientes</option>
              <option value="prepared">Listos para retirar</option>
              <option value="delivered">Retirados</option>
            </select>
          </div>

          <button
            @click="loadOrders"
            :disabled="loading"
            class="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            title="Actualizar lista de pedidos"
          >
            <svg class="w-4 h-4" :class="{ 'animate-spin': loading }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        <div v-if="selectedOrders.length > 0" class="flex items-center space-x-2">
          <span class="text-sm text-gray-500">{{ selectedOrders.length }} seleccionados</span>

          <button
            @click="deleteSelectedOrders"
            :disabled="loading"
            class="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md shadow-sm hover:bg-red-700 disabled:opacity-50"
          >
            <svg class="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            Eliminar
          </button>
        </div>
      </div>

      <div v-if="loading && allOrders.length === 0" class="py-12 text-center">
        <div class="inline-block w-8 h-8 border-b-2 border-gray-900 rounded-full animate-spin"></div>
        <p class="mt-2 text-gray-600">Cargando pedidos...</p>
      </div>

      <AdminOrdersTable
        v-else
        :orders="filteredOrders"
        :selected-orders="selectedOrders"
        :select-all="selectAll"
        :loading="loading"
        @toggle-select-all="toggleSelectAll"
        @toggle-row="toggleRowSelection"
        @verify-payment="openPaymentVerificationModal"
        @manage-tracking="openTrackingModal"
        @delete-order="deleteIndividualOrder"
        @view-details="viewOrderDetails"
      />

      <OrderStatusModal
        v-if="selectedOrder && selectedOrder.order_id"
        :is-open="showStatusModal"
        :order="selectedOrder"
        @close="closeStatusModal"
        @update-status="updateOrderStatus"
      />

      <AdminOrderTrackingModal
        :open="showTrackingModal"
        :order="selectedOrder"
        v-model:new-shipping-status="newShippingStatus"
        v-model:shipping-notes="trackingForm.shippingNotes"
        :loading="trackingLoading"
        @close="closeTrackingModal"
        @save="saveTrackingInfo"
      />

      <ShippingModal
        v-if="selectedOrder && selectedOrder.order_id"
        :is-open="showShippingModal"
        :order="selectedOrder"
        @close="closeShippingModal"
        @update-shipping="updateOrderShipping"
      />

      <AdminOrderPaymentModal
        :open="showPaymentVerificationModal"
        :order="selectedOrder"
        v-model:selected-payment-status="selectedPaymentStatus"
        v-model:verification-notes="verificationNotes"
        :loading="loading"
        @close="closePaymentVerificationModal"
        @save="updatePaymentStatus"
      />

      <AdminOrderDetailsModal
        :open="showOrderDetailsModal"
        :order="selectedOrder"
        @close="closeOrderDetailsModal"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import { useToast } from 'vue-toastification';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../../store/auth';
import type { Order } from '../../types/orders/order.types';
import { toStringOrNull } from '../../utils/orderUtils';
import { getOrderPickupStatusConfig } from '../../utils/orderStatusUtils';
import { ordersApi } from '../../config/api';
import OrderStatusModal from '../../components/orders/OrderStatusModal.vue';
import ShippingModal from '../../components/checkout/ShippingModal.vue';
import AdminOrdersTable from '../../components/admin/AdminOrdersTable.vue';
import AdminOrderTrackingModal from '../../components/admin/AdminOrderTrackingModal.vue';
import AdminOrderPaymentModal from '../../components/admin/AdminOrderPaymentModal.vue';
import AdminOrderDetailsModal from '../../components/admin/AdminOrderDetailsModal.vue';

const authStore = useAuthStore();
const toast = useToast();
const router = useRouter();

const loading = ref(true);
const trackingLoading = ref(false);
const allOrders = ref<Order[]>([]);
const trackingForm = ref({ trackingNumber: '', shippingNotes: '' });

const showTrackingModal = ref(false);
const showOrderDetailsModal = ref(false);
const showShippingModal = ref(false);
const showStatusModal = ref(false);
const showPaymentVerificationModal = ref(false);

const selectedOrders = ref<number[]>([]);
const selectAll = ref(false);
const statistics = ref<any>(null);
const statusFilter = ref('');
const selectedOrder = ref<Order | null>(null);
const verificationNotes = ref('');
const selectedPaymentStatus = ref('pending');
const newShippingStatus = ref('');

const filteredOrders = computed(() => {
  if (!statusFilter.value) return allOrders.value;
  return allOrders.value.filter((order) => {
    switch (statusFilter.value) {
      case 'pending':
        return order.status === 'pending';
      case 'prepared':
        return getOrderPickupStatusConfig(order).text === 'Listo para retirar';
      case 'delivered':
        return getOrderPickupStatusConfig(order).text === 'Retirado';
      default:
        return true;
    }
  });
});

const updateSelectedOrder = () => {
  if (!selectedOrder.value) return;
  const updatedOrder = allOrders.value.find((order) => order.order_id === selectedOrder.value!.order_id);
  if (updatedOrder) {
    selectedOrder.value = { ...updatedOrder };
  }
};

const closeStatusModal = () => {
  showStatusModal.value = false;
  selectedOrder.value = null;
};

const openTrackingModal = (order: Order) => {
  if (!order) return;
  const orderWithDefaults: Order = {
    order_id: order.order_id,
    customer_name: order.customer_name,
    customer_email: order.customer_email,
    customer_phone: order.customer_phone || '',
    shipping_address: order.shipping_address,
    status: order.status,
    shipping_status: order.shipping_status,
    tracking_number: order.tracking_number || '',
    shipping_provider: order.shipping_provider || '',
    provider_name: order.provider_name || '',
    notes: order.notes || '',
    can_add_tracking: order.can_add_tracking || false,
    can_mark_shipped: order.can_mark_shipped || false,
    can_coordinate_pickup: order.can_coordinate_pickup || false,
    created_at: order.created_at || new Date().toISOString(),
    shipped_at: order.shipped_at,
    estimated_delivery: order.estimated_delivery || '',
    delivery_method: order.delivery_method || 'standard',
    total: order.total || 0,
    payment_method: order.payment_method || 'unknown',
    payment_status: (order as any).payment_status || (order as any).paymentStatus || 'pending',
  };
  trackingForm.value = {
    trackingNumber: order.tracking_number || '',
    shippingNotes: order.notes || '',
  };
  selectedOrder.value = orderWithDefaults;
  showTrackingModal.value = true;
};

const closeTrackingModal = () => {
  showTrackingModal.value = false;
  trackingForm.value = { trackingNumber: '', shippingNotes: '' };
  newShippingStatus.value = '';
  selectedOrder.value = null;
};

const closeShippingModal = () => {
  showShippingModal.value = false;
  selectedOrder.value = null;
};

const closeOrderDetailsModal = () => {
  showOrderDetailsModal.value = false;
  selectedOrder.value = null;
};

const openPaymentVerificationModal = (order: Order) => {
  selectedOrder.value = {
    ...order,
    payment_status: (order as any).payment_status || (order as any).paymentStatus || 'pending',
  };
  selectedPaymentStatus.value = order.payment_status || order.status || 'pending';
  showPaymentVerificationModal.value = true;
};

const closePaymentVerificationModal = () => {
  showPaymentVerificationModal.value = false;
  selectedOrder.value = null;
  verificationNotes.value = '';
  selectedPaymentStatus.value = 'pending';
};

const updatePaymentStatus = async () => {
  if (!selectedOrder.value) return;
  try {
    loading.value = true;
    await ordersApi.updateOrderPaymentStatus(selectedOrder.value.order_id, {
      status: selectedPaymentStatus.value,
      adminNotes: verificationNotes.value,
    });
    await loadOrders();
    updateSelectedOrder();
    const statusMessages: Record<string, string> = {
      pending: 'Estado cambiado a pendiente',
      paid: 'Pedido marcado como pagado',
      cancelled: 'Pedido cancelado',
    };
    toast.success(statusMessages[selectedPaymentStatus.value] || 'Estado actualizado');
    closePaymentVerificationModal();
  } catch {
    toast.error('Error al actualizar el estado del pago');
  } finally {
    loading.value = false;
  }
};

const viewOrderDetails = (order: Order) => {
  selectedOrder.value = { ...order };
  showOrderDetailsModal.value = true;
};

const saveTrackingInfo = async () => {
  if (!selectedOrder.value) return;
  try {
    trackingLoading.value = true;
    if (trackingForm.value.trackingNumber || trackingForm.value.shippingNotes) {
      await ordersApi.updateOrderShipping(selectedOrder.value.order_id, {
        trackingNumber: trackingForm.value.trackingNumber,
        shippingProvider: (selectedOrder.value as any)?.shipping_provider || (selectedOrder.value as any)?.provider_name || '',
        shippingNotes: trackingForm.value.shippingNotes,
      });
    }
    if (newShippingStatus.value) {
      await ordersApi.updateOrderShippingStatus(selectedOrder.value.order_id, newShippingStatus.value);
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
    await loadOrders();
    updateSelectedOrder();
    showTrackingModal.value = false;

    if (newShippingStatus.value && trackingForm.value.trackingNumber) {
      const statusMessages: Record<string, string> = {
        pending: 'Pendiente',
        prepared: 'Preparado',
        shipped: 'Listo para retirar',
      };
      toast.success(`Estado cambiado a ${statusMessages[newShippingStatus.value] || newShippingStatus.value}`);
    } else if (newShippingStatus.value) {
      const statusMessages: Record<string, string> = {
        pending: 'Estado cambiado a Pendiente de pago',
        prepared: 'Estado cambiado a Listo para retirar',
        shipped: 'Estado cambiado a Listo para retirar',
        delivered: 'Estado cambiado a Retirado',
      };
      toast.success(statusMessages[newShippingStatus.value] || `Estado cambiado a ${newShippingStatus.value}`);
    } else if (trackingForm.value.trackingNumber) {
      toast.success('Estado de retiro actualizado');
    } else {
      toast.success('Información de retiro actualizada');
    }

    trackingForm.value = { trackingNumber: '', shippingNotes: '' };
    newShippingStatus.value = '';
  } catch {
    toast.error('Error al guardar la información de retiro');
  } finally {
    trackingLoading.value = false;
  }
};

const updateOrderStatus = async (orderId: number, status: string, notes: string = '') => {
  try {
    loading.value = true;
    await ordersApi.updateOrderStatus(orderId, { status, adminNotes: notes });
    await loadOrders();
    toast.success('Estado del pedido actualizado');
  } catch {
    toast.error('Error al actualizar el estado del pedido');
  } finally {
    loading.value = false;
  }
};

const updateSelectAllState = () => {
  if (filteredOrders.value.length === 0) {
    selectAll.value = false;
    return;
  }
  selectAll.value = filteredOrders.value.every((order: Order) =>
    selectedOrders.value.includes(order.order_id)
  );
};

const toggleSelectAll = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.checked) {
    const newSelected = new Set(selectedOrders.value);
    filteredOrders.value.forEach((order: Order) => newSelected.add(order.order_id));
    selectedOrders.value = Array.from(newSelected);
  } else {
    const visibleOrderIds = new Set(filteredOrders.value.map((o: Order) => o.order_id));
    selectedOrders.value = selectedOrders.value.filter((id) => !visibleOrderIds.has(id));
  }
  updateSelectAllState();
};

const toggleRowSelection = (orderId: number, isChecked: boolean) => {
  if (isChecked) {
    if (!selectedOrders.value.includes(orderId)) {
      selectedOrders.value = [...selectedOrders.value, orderId];
    }
  } else {
    selectedOrders.value = selectedOrders.value.filter((id) => id !== orderId);
  }
  updateSelectAllState();
};

const loadOrders = async () => {
  try {
    loading.value = true;
    const response = await ordersApi.getOrdersWithCustomerInfo();
    allOrders.value = response.map((order: any): Order => {
      const origStatus = order.status || 'pending';
      const normShippingStatus = order.shipping_status || origStatus;
      return {
        order_id: Number(order.order_id || order.id) || 0,
        status: origStatus,
        payment_status: order.payment_status || 'pending',
        shipping_status: normShippingStatus,
        customer_name: order.customer?.name || order.customer_name || 'Cliente no encontrado',
        customer_email: order.customer?.email || order.customer_email || '',
        shipping_address: order.shipping_address || '',
        total: Number(order.total) || 0,
        payment_method: order.payment_method || 'credit_card',
        created_at: order.created_at || new Date().toISOString(),
        customer_phone: toStringOrNull(order.customer?.phone || order.customer_phone),
        tracking_number: toStringOrNull(order.tracking_number),
        shipping_provider: toStringOrNull(order.shipping_provider),
        provider_name: toStringOrNull(order.provider_name),
        notes: toStringOrNull(order.notes),
        shipped_at: order.shipped_at || undefined,
        estimated_delivery: order.estimated_delivery || undefined,
        delivery_method: order.delivery_method || undefined,
        can_add_tracking: Boolean(order.can_add_tracking) || (normShippingStatus === 'preparing' || normShippingStatus === 'ready_to_ship'),
        can_mark_shipped: Boolean(order.can_mark_shipped) || (normShippingStatus === 'ready_to_ship' || Boolean(order.tracking_number)),
        can_coordinate_pickup: Boolean(order.can_coordinate_pickup) || (order.delivery_method === 'local_pickup' && order.payment_status === 'approved'),
        customer: order.customer
          ? {
              ...order.customer,
              name: order.customer.name || order.customer_name,
              email: order.customer.email || order.customer_email,
              phone: order.customer.phone || order.customer_phone,
              address: order.customer.address || order.shipping_address,
            }
          : {
              name: order.customer_name || '',
              email: order.customer_email || '',
              phone: order.customer_phone || '',
              address: order.shipping_address || '',
            },
      };
    });
  } catch {
    toast.error('Error al cargar los pedidos');
    allOrders.value = [];
  } finally {
    loading.value = false;
  }
};

const updateOrderShipping = async (orderId: number, shippingData: any) => {
  try {
    await ordersApi.updateOrderShipping(orderId, shippingData);
    toast.success('Información de retiro actualizada exitosamente');
    closeShippingModal();
    await loadOrders();
  } catch {
    toast.error('Error al actualizar la información de retiro');
  }
};

const loadStatistics = async () => {
  statistics.value = {
    pending_shipment: 0,
    shipped: 0,
    delivered: 0,
    total: 0,
  };
};

const deleteSelectedOrders = async () => {
  if (selectedOrders.value.length === 0) {
    toast.warning('Por favor selecciona al menos un pedido para eliminar');
    return;
  }
  if (!confirm(`¿Estás seguro de que quieres eliminar ${selectedOrders.value.length} pedido(s)?`)) {
    return;
  }
  try {
    loading.value = true;
    await Promise.all(selectedOrders.value.map((id) => ordersApi.deleteOrder(id)));
    toast.success('Pedidos eliminados exitosamente');
    selectedOrders.value = [];
    selectAll.value = false;
    await loadOrders();
  } catch {
    toast.error('Error al eliminar pedidos');
  } finally {
    loading.value = false;
  }
};

const deleteIndividualOrder = async (orderId: number) => {
  if (!confirm('¿Estás seguro de que quieres eliminar este pedido?')) {
    return;
  }
  try {
    loading.value = true;
    await ordersApi.deleteOrder(orderId);
    toast.success('Pedido eliminado exitosamente');
    await loadOrders();
  } catch {
    toast.error('Error al eliminar pedido');
  } finally {
    loading.value = false;
  }
};

onMounted(async () => {
  if (!authStore.hasAdminAccess) {
    toast.error('No tienes permisos para acceder a esta página');
    router.push('/');
    return;
  }
  try {
    await Promise.all([loadOrders(), loadStatistics()]);
  } catch {
    toast.error('Error al inicializar la vista de pedidos');
  } finally {
    loading.value = false;
  }
});
</script>

<style scoped>
button, select, textarea, label:has(input[type="checkbox"]) {
  min-block-size: 44px;
}
button, label:has(input[type="checkbox"]) {
  min-inline-size: 44px;
  align-items: center;
  justify-content: center;
}
</style>
