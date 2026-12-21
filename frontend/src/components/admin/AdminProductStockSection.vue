<template>
  <div v-if="product.is_unique" class="mt-4">
    <h3 class="text-base font-semibold text-gray-900">Atributos del Producto Único</h3>
    <div class="grid items-start grid-cols-1 gap-4 p-4 border border-gray-200 rounded-lg bg-gray-50 md:grid-cols-3">
      <div>
        <label class="block mb-2 text-sm font-semibold text-gray-700">Color</label>
        <Combobox v-model="product.color">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(color: any) => color && color !== 'Seleccione el color' ? color : ''"
                @change="updateColorSearch($event.target.value)"
                @focus="clearColorSearch($event.target)"
                placeholder="Buscar color..."
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="color in filteredColors"
                as="template"
                :key="color.id"
                :value="color.name"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <div class="flex items-center">
                    <div
                      class="flex-shrink-0 w-4 h-4 mr-3 border border-gray-300 rounded-full"
                      :style="{ backgroundColor: color.hex_code }"
                    ></div>
                    <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">
                      {{ color.name }}
                    </span>
                  </div>
                  <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600">
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>
      <div>
        <label class="block mb-2 text-sm font-semibold text-gray-700">Talle</label>
        <Combobox v-model="product.talle">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(talle: any) => talle && talle !== 'Seleccione el talle' ? talle : ''"
                @change="updateSizeSearch($event.target.value)"
                @focus="clearSizeSearch($event.target)"
                placeholder="Buscar talle..."
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="size in filteredSizes"
                as="template"
                :key="size.id"
                :value="size.name"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">
                    {{ size.name }}
                    <span v-if="size.numeric_size" class="text-gray-500">({{ size.numeric_size }})</span>
                  </span>
                  <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600">
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>
      <div>
        <label class="block mb-2 text-sm font-semibold text-gray-700">Stock</label>
        <div class="relative mt-1">
          <input
            type="number"
            v-model.number="product.stock"
            min="0"
            step="1"
            placeholder="Cantidad en stock"
            class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            required
          >
          <div class="absolute inset-y-0 right-0 flex items-center pr-3">
            <span class="text-xs text-gray-400">unidades</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="mt-4">
    <h3 class="text-base font-semibold text-gray-900">Variantes</h3>
    <div
      v-for="(variant, index) in product.variants"
      :key="index"
      class="grid items-end grid-cols-1 gap-4 p-4 mt-4 border border-gray-200 rounded-lg bg-gray-50 md:grid-cols-7 "
    >
      <div class="md:col-span-2">
        <label class="block mb-2 text-sm font-semibold text-gray-700">Color</label>
        <Combobox v-model="variant.color">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(color: any) => color && color !== 'Seleccione el color' ? color : ''"
                @change="updateVariantColorSearch($event.target.value, index)"
                @focus="clearVariantColorSearch($event.target, index)"
                placeholder="Buscar color..."
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="color in filteredColors"
                as="template"
                :key="color.id"
                :value="color.name"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <div class="flex items-center">
                    <div
                      class="flex-shrink-0 w-4 h-4 mr-3 border border-gray-300 rounded-full"
                      :style="{ backgroundColor: color.hex_code }"
                    ></div>
                    <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">
                      {{ color.name }}
                    </span>
                  </div>
                  <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600">
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>

      <div class="md:col-span-2">
        <label class="block mb-2 text-sm font-semibold text-gray-700">Talle</label>
        <Combobox v-model="variant.talle">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(talle: any) => talle && talle !== 'Seleccione el talle' ? talle : ''"
                @change="updateVariantSizeSearch($event.target.value, index)"
                @focus="clearVariantSizeSearch($event.target, index)"
                placeholder="Buscar talle..."
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="size in filteredSizes"
                as="template"
                :key="size.id"
                :value="size.name"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <span :class="[selected ? 'font-medium' : 'font-normal', 'block truncate']">
                    {{ size.name }}
                    <span v-if="size.numeric_size" class="text-gray-500">({{ size.numeric_size }})</span>
                  </span>
                  <span v-if="selected" class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600">
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>

      <div class="md:col-span-2">
        <label class="block mb-2 text-sm font-semibold text-gray-700">Stock</label>
        <div class="relative mt-1">
          <input
            type="number"
            v-model.number="variant.stock"
            min="0"
            step="1"
            placeholder="Cantidad en stock"
            class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          >
          <div class="absolute inset-y-0 right-0 flex items-center pr-3">
            <span class="text-xs text-gray-400">unidades</span>
          </div>
        </div>
      </div>

      <div class="flex items-start justify-start md:col-span-1">
        <button
          type="button"
          @click="emit('remove-variant', index)"
          class="flex items-center px-3 py-2 text-sm font-semibold text-red-600 transition-all duration-200 border border-red-200 rounded-md bg-red-50 hover:text-red-700 hover:bg-red-100 hover:border-red-300"
          title="Eliminar variante"
        >
          <TrashIcon class="w-4 h-4 md:hidden" />
          <span class="items-center hidden md:flex">
            <TrashIcon class="w-4 h-4 mr-2" />
          </span>
        </button>
      </div>
    </div>
    <button
      type="button"
      @click="emit('add-variant')"
      class="px-4 py-2 mt-4 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
    >
      Añadir Variante
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Combobox, ComboboxInput, ComboboxButton, ComboboxOptions, ComboboxOption } from '@headlessui/vue';
import { ChevronUpDownIcon, CheckIcon, TrashIcon } from '@heroicons/vue/24/solid';
import type { Color, Size } from '../../types/products/product.types';
import type { AdminProductCreate } from '../../types/products/admin.types';

const props = defineProps<{
  product: AdminProductCreate;
  availableColors: Color[];
  availableSizes: Size[];
}>();

const emit = defineEmits<{
  'add-variant': [];
  'remove-variant': [index: number];
}>();

const colorSearchQuery = ref('');
const sizeSearchQuery = ref('');

const filteredColors = computed(() => {
  if (!colorSearchQuery.value) return props.availableColors;
  return props.availableColors.filter((color) =>
    color.name.toLowerCase().includes(colorSearchQuery.value.toLowerCase())
  );
});

const filteredSizes = computed(() => {
  if (!sizeSearchQuery.value) return props.availableSizes;
  return props.availableSizes.filter((size) =>
    size.name.toLowerCase().includes(sizeSearchQuery.value.toLowerCase())
  );
});

const updateColorSearch = (query: string) => {
  colorSearchQuery.value = query;
  const exactMatch = props.availableColors.find(
    (color) => color.name.toLowerCase() === query.toLowerCase()
  );
  if (exactMatch) props.product.color = exactMatch.name;
};

const updateSizeSearch = (query: string) => {
  sizeSearchQuery.value = query;
  const exactMatch = props.availableSizes.find(
    (size) => size.name.toLowerCase() === query.toLowerCase()
  );
  if (exactMatch) props.product.talle = exactMatch.name;
};

const updateVariantColorSearch = (query: string, variantIndex: number) => {
  const exactMatch = props.availableColors.find(
    (color) => color.name.toLowerCase() === query.toLowerCase()
  );
  if (exactMatch && props.product.variants[variantIndex]) {
    props.product.variants[variantIndex].color = exactMatch.name;
  }
};

const updateVariantSizeSearch = (query: string, variantIndex: number) => {
  const exactMatch = props.availableSizes.find(
    (size) => size.name.toLowerCase() === query.toLowerCase()
  );
  if (exactMatch && props.product.variants[variantIndex]) {
    props.product.variants[variantIndex].talle = exactMatch.name;
  }
};

const clearColorSearch = (inputElement?: HTMLInputElement) => {
  colorSearchQuery.value = '';
  if (inputElement) {
    inputElement.value = '';
    if (!props.product.color || props.product.color === 'Seleccione el color') {
      props.product.color = null;
    }
  }
};

const clearSizeSearch = (inputElement?: HTMLInputElement) => {
  sizeSearchQuery.value = '';
  if (inputElement) {
    inputElement.value = '';
    if (!props.product.talle || props.product.talle === 'Seleccione el talle') {
      props.product.talle = null;
    }
  }
};

const clearVariantColorSearch = (inputElement: HTMLInputElement, variantIndex: number) => {
  colorSearchQuery.value = '';
  if (inputElement) {
    inputElement.value = '';
    const variant = props.product.variants[variantIndex];
    if (variant && (!variant.color || variant.color === 'Seleccione el color')) {
      variant.color = '';
    }
  }
};

const clearVariantSizeSearch = (inputElement: HTMLInputElement, variantIndex: number) => {
  sizeSearchQuery.value = '';
  if (inputElement) {
    inputElement.value = '';
    const variant = props.product.variants[variantIndex];
    if (variant && (!variant.talle || variant.talle === 'Seleccione el talle')) {
      variant.talle = '';
    }
  }
};
</script>
