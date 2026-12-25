<template>
  <div class="overflow-x-auto">
    <table class="min-w-full bg-white border">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Imagen</th>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Nombre</th>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Precio</th>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Pedido</th>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Tipo</th>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Stock</th>
          <th class="px-4 py-3 text-xs font-medium tracking-wider text-center text-gray-500 uppercase border-b">Acciones</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr v-for="p in products" :key="p.id" class="hover:bg-gray-50">
          <td class="px-4 py-3 text-center border-b">
            <div class="flex justify-center">
              <img
                :src="p.images && p.images[0] ? p.images[0].image_url : '/logo_redondo.jpg'"
                :alt="p.name"
                class="object-cover w-12 h-12 rounded-md shadow-sm"
              >
            </div>
          </td>
          <td class="px-4 py-3 text-center border-b">
            <div class="text-sm font-medium text-gray-900">{{ p.name }}</div>
          </td>
          <td class="px-4 py-3 text-center border-b">
            <div v-if="isProductDiscountActive(p)" class="space-y-0.5">
              <div class="text-sm font-semibold text-rose-700">{{ formatPrice(getEffectivePrice(p)) }}</div>
              <div class="text-xs text-gray-400 line-through">{{ formatPrice(p.price) }}</div>
              <span v-if="getPromoBadgeText(p)" class="inline-block px-1.5 py-0.5 text-[10px] font-semibold text-white uppercase rounded bg-rose-700">
                {{ getPromoBadgeText(p) }}
              </span>
            </div>
            <div v-else class="text-sm font-semibold text-gray-900">{{ formatPrice(p.price) }}</div>
          </td>
          <td class="px-4 py-3 text-center border-b">
            <div class="text-xs text-gray-400">-</div>
          </td>
          <td class="px-4 py-3 text-center border-b">
            <div class="flex justify-center">
              <span
                :class="p.is_unique ? 'bg-gray-100 text-gray-800' : 'bg-green-100 text-green-800'"
                class="inline-flex px-2 py-1 text-xs font-medium rounded-full"
              >
                {{ p.is_unique ? 'Unico' : 'Variantes' }}
              </span>
            </div>
          </td>
          <td class="px-4 py-3 text-center border-b">
            <div class="text-sm font-medium text-gray-900">{{ getProductStock(p) }}</div>
          </td>
          <td class="px-4 py-3 text-center border-b">
            <div class="flex justify-center space-x-2">
              <button
                @click="emit('edit', p)"
                class="p-2 text-indigo-600 transition-colors duration-200 rounded-md hover:text-indigo-900 hover:bg-indigo-50"
                title="Editar producto"
              >
                <PencilIcon class="w-4 h-4" />
              </button>
              <button
                @click="p.id && emit('delete', p.id)"
                class="p-2 text-red-600 transition-colors duration-200 rounded-md hover:text-red-900 hover:bg-red-50"
                title="Eliminar producto"
              >
                <TrashIcon class="w-4 h-4" />
              </button>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { PencilIcon, TrashIcon } from '@heroicons/vue/24/solid';
import {
  formatPrice,
  getEffectivePrice,
  getPromoBadgeText,
  isProductDiscountActive,
} from '../../utils/price';
import type { AdminProduct } from '../../types/products/admin.types';

defineProps<{
  products: AdminProduct[];
}>();

const emit = defineEmits<{
  edit: [product: AdminProduct];
  delete: [id: number];
}>();

function getProductStock(p: AdminProduct): number {
  if (p.is_unique) {
    return p.stock || 0;
  }
  return p.variants.reduce((total, variant) => total + variant.stock, 0);
}
</script>
