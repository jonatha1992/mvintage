<template>
  <div class="mt-4">
    <h3 class="mb-4 text-base font-semibold text-gray-900">Atributos del Producto</h3>
    <div class="grid items-start grid-cols-1 gap-4 p-4 border border-gray-200 rounded-lg bg-gray-50 md:grid-cols-3">
      <div>
        <label for="genero" class="block mb-2 text-sm font-semibold text-gray-700">Género</label>
        <Combobox v-model="product.genero">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(genero: any) => genero ? genero.charAt(0).toUpperCase() + genero.slice(1) : 'Seleccione el género'"
                @change="product.genero = $event.target.value"
                placeholder="Género del producto"
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="genero in ['unisex', 'masculino', 'femenino']"
                as="template"
                :key="genero"
                :value="genero"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <span class="block truncate">
                    {{ genero.charAt(0).toUpperCase() + genero.slice(1) }}
                  </span>
                  <span
                    v-if="selected"
                    :class="[
                      'absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600 ',
                    ]"
                  >
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>
      <div>
        <label for="estado" class="block mb-2 text-sm font-semibold text-gray-700">Estado</label>
        <Combobox v-model="product.estado">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(estado: any) => estado ? estado.charAt(0).toUpperCase() + estado.slice(1) : 'Seleccione el estado'"
                @change="product.estado = $event.target.value"
                placeholder="Estado del producto"
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="estado in ['nuevo', 'usado']"
                as="template"
                :key="estado"
                :value="estado"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <span
                    :class="[
                      selected ? 'font-medium' : 'font-normal',
                      'block truncate',
                    ]"
                  >
                    {{ estado.charAt(0).toUpperCase() + estado.slice(1) }}
                  </span>
                  <span
                    v-if="selected"
                    class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600"
                  >
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>
      <div>
        <label for="categoria" class="block mb-2 text-sm font-semibold text-gray-700">Categoría</label>
        <Combobox v-model="product.categoria">
          <div class="relative mt-1">
            <div class="relative w-full overflow-hidden text-left bg-white rounded-md cursor-default focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-300 sm:text-sm">
              <ComboboxInput
                class="w-full py-2 pl-3 pr-10 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                :displayValue="(categoria: any) => categoria && categoria !== 'Seleccione la categoría' ? categoria : ''"
                @change="updateCategorySearch($event.target.value)"
                @focus="clearCategorySearch($event.target)"
                placeholder="Buscar categoría..."
              />
              <ComboboxButton class="absolute inset-y-0 right-0 flex items-center pr-2">
                <ChevronUpDownIcon class="w-5 h-5 text-gray-400" aria-hidden="true" />
              </ComboboxButton>
            </div>
            <ComboboxOptions class="absolute z-10 w-full py-1 mt-1 overflow-auto text-base rounded-md shadow-lg bg-gray-50 max-h-60 ring-1 ring-gray-200 focus:outline-none sm:text-sm">
              <ComboboxOption
                v-for="category in filteredCategories"
                as="template"
                :key="category.id"
                :value="category.name"
                v-slot="{ selected, active }"
              >
                <li
                  :class="[
                    active ? 'bg-gray-300' : 'text-gray-900 hover:bg-gray-600 hover:text-white',
                    'relative cursor-default select-none py-2 pl-10 pr-4 transition-colors duration-150',
                  ]"
                >
                  <span
                    :class="[
                      selected ? 'font-medium' : 'font-normal',
                      'block truncate',
                    ]"
                  >
                    {{ category.name }}
                  </span>
                  <span
                    v-if="selected"
                    class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-600"
                  >
                    <CheckIcon class="w-5 h-5" aria-hidden="true" />
                  </span>
                </li>
              </ComboboxOption>
            </ComboboxOptions>
          </div>
        </Combobox>
      </div>
    </div>
    <div class="mt-4">
      <label for="description" class="block mb-2 text-sm font-semibold text-gray-700">Descripción</label>
      <textarea
        v-model="product.description"
        rows="4"
        placeholder="Describe las características del producto..."
        class="w-full px-3 py-2 mt-1 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
      ></textarea>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { Combobox, ComboboxInput, ComboboxButton, ComboboxOptions, ComboboxOption } from '@headlessui/vue';
import { ChevronUpDownIcon, CheckIcon } from '@heroicons/vue/24/solid';
import type { Category } from '../../types/products/product.types';
import type { AdminProductCreate } from '../../types/products/admin.types';

const props = defineProps<{
  product: AdminProductCreate;
  availableCategories: Category[];
}>();

const categorySearchQuery = ref('');

const filteredCategories = computed(() => {
  if (!categorySearchQuery.value) return props.availableCategories;
  return props.availableCategories.filter((category) =>
    category.name.toLowerCase().includes(categorySearchQuery.value.toLowerCase())
  );
});

const updateCategorySearch = (query: string) => {
  categorySearchQuery.value = query;
  const exactMatch = props.availableCategories.find(
    (category) => category.name.toLowerCase() === query.toLowerCase()
  );
  if (exactMatch) {
    props.product.categoria = exactMatch.name;
  }
};

const clearCategorySearch = (inputElement?: HTMLInputElement) => {
  categorySearchQuery.value = '';
  if (inputElement) {
    inputElement.value = '';
    if (!props.product.categoria || props.product.categoria === 'Seleccione la categoría') {
      props.product.categoria = null;
    }
  }
};
</script>
