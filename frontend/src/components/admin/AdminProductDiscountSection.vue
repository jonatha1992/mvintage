<template>
  <div class="p-4 mt-4 border border-gray-200 rounded-lg bg-gray-50">
    <div class="flex items-center justify-between gap-4">
      <div>
        <h3 class="text-base font-semibold text-gray-900">Descuento / Promoción</h3>
        <p class="text-xs text-gray-500">Activá una promo por porcentaje o precio final (redondeado a pesos enteros).</p>
      </div>
      <label class="relative inline-flex items-center cursor-pointer">
        <input
          id="has_discount"
          type="checkbox"
          v-model="product.has_discount"
          @change="emit('toggle-discount')"
          class="sr-only peer"
        >
        <div class="w-11 h-6 bg-gray-300 rounded-full peer peer-focus:ring-2 peer-focus:ring-teal-500 peer-checked:bg-gray-900 after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
        <span class="ml-2 text-sm font-medium text-gray-700">{{ product.has_discount ? 'Activo' : 'Inactivo' }}</span>
      </label>
    </div>

    <div v-if="product.has_discount" class="mt-4 space-y-4">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label for="discount_percentage" class="block mb-1 text-sm font-semibold text-gray-700">Porcentaje de descuento (1-90%)</label>
          <div class="relative">
            <input
              id="discount_percentage"
              type="number"
              min="1"
              max="90"
              step="0.01"
              :value="product.discount_percentage ?? ''"
              @input="emit('percentage-input', $event)"
              placeholder="Ej: 20"
              class="w-full py-2 pl-3 pr-8 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            >
            <span class="absolute inset-y-0 right-0 flex items-center pr-3 text-sm text-gray-500">%</span>
          </div>
        </div>

        <div>
          <label for="discount_final_price" class="block mb-1 text-sm font-semibold text-gray-700">O precio final con descuento</label>
          <div class="relative">
            <span class="absolute inset-y-0 left-0 flex items-center pl-3 text-sm text-gray-500">$</span>
            <input
              id="discount_final_price"
              type="number"
              min="1"
              step="1"
              :value="discountFinalPriceInput ?? ''"
              @input="emit('final-price-input', $event)"
              placeholder="Ej: 36000"
              class="w-full py-2 pl-8 pr-3 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            >
          </div>
        </div>
      </div>

      <div
        v-if="discountPreviewSummary"
        data-testid="admin-discount-preview"
        class="flex flex-wrap items-center gap-2 px-3 py-2 text-sm border rounded-md bg-rose-50 border-rose-200 text-rose-900"
      >
        <span class="font-medium">Vista previa:</span>
        <span class="text-gray-500 line-through">{{ formatPrice(product.price) }}</span>
        <span aria-hidden="true">→</span>
        <span class="font-bold text-rose-700">{{ formatPrice(discountPreviewSummary.finalPrice) }}</span>
        <span class="px-2 py-0.5 text-xs font-semibold text-white uppercase rounded bg-rose-700">
          {{ discountPreviewSummary.badge }}
        </span>
      </div>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <label for="promo_label" class="block mb-1 text-sm font-semibold text-gray-700">
            Etiqueta opcional
            <span class="font-normal text-gray-400">({{ (product.promo_label || '').length }}/20)</span>
          </label>
          <input
            id="promo_label"
            type="text"
            maxlength="20"
            v-model="product.promo_label"
            placeholder="Promo, Liquidación, Black Friday"
            class="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
        </div>

        <div>
          <label for="discount_starts_at" class="block mb-1 text-sm font-semibold text-gray-700">Desde (opcional)</label>
          <input
            id="discount_starts_at"
            type="datetime-local"
            :value="discountStartsAtLocal"
            @input="emit('update:discountStartsAtLocal', ($event.target as HTMLInputElement).value)"
            class="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
        </div>

        <div>
          <label for="discount_ends_at" class="block mb-1 text-sm font-semibold text-gray-700">Hasta (opcional)</label>
          <input
            id="discount_ends_at"
            type="datetime-local"
            :value="discountEndsAtLocal"
            @input="emit('update:discountEndsAtLocal', ($event.target as HTMLInputElement).value)"
            class="w-full px-3 py-2 text-sm text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatPrice } from '../../utils/price';
import type { AdminProductCreate } from '../../types/products/admin.types';

defineProps<{
  product: AdminProductCreate;
  discountFinalPriceInput: number | null;
  discountStartsAtLocal: string;
  discountEndsAtLocal: string;
  discountPreviewSummary: { finalPrice: number; badge: string } | null;
}>();

const emit = defineEmits<{
  'toggle-discount': [];
  'percentage-input': [event: Event];
  'final-price-input': [event: Event];
  'update:discountStartsAtLocal': [value: string];
  'update:discountEndsAtLocal': [value: string];
}>();
</script>
