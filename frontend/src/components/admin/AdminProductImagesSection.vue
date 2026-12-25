<template>
  <div class="mt-4">
    <label class="block text-sm font-medium text-gray-700">Imágenes</label>
    <input
      type="file"
      @change="emit('file-select', $event)"
      multiple
      class="block w-full mt-1 text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
    />

    <div v-if="existingImages.length > 0" class="mt-4">
      <h4 class="mb-2 text-sm font-medium text-gray-600">Imágenes actuales</h4>
      <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div v-for="(image, index) in existingImages" :key="`existing-${index}`" class="relative">
          <img :src="image.image_url" class="object-cover w-full h-24 rounded-md" />
          <button
            type="button"
            @click="emit('remove-existing', index)"
            class="absolute flex items-center justify-center w-6 h-6 text-xs text-white transition-colors bg-red-500 rounded-full -top-2 -right-2 hover:bg-red-600"
            title="Eliminar imagen"
          >
            ×
          </button>
        </div>
      </div>
    </div>

    <div v-if="imagePreviews.length > 0" class="mt-4">
      <h4 class="mb-2 text-sm font-medium text-gray-600">Nuevas imágenes seleccionadas</h4>
      <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div v-for="(preview, index) in imagePreviews" :key="`new-${index}`" class="relative">
          <img :src="preview" class="object-cover w-full h-24 rounded-md" />
          <button
            type="button"
            @click="emit('remove-new', index)"
            class="absolute flex items-center justify-center w-6 h-6 text-xs text-white transition-colors bg-red-500 rounded-full -top-2 -right-2 hover:bg-red-600"
            title="Eliminar imagen"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  existingImages: { id?: number; image_url: string }[];
  imagePreviews: string[];
}>();

const emit = defineEmits<{
  'file-select': [event: Event];
  'remove-existing': [index: number];
  'remove-new': [index: number];
}>();
</script>
