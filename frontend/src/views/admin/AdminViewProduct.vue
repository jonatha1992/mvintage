<template>
  <div class="min-h-screen bg-gray-50">
    <div class="bg-white shadow">
      <div class="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div class="flex items-center justify-between py-4">
          <div>
            <h1 class="text-xl font-semibold text-gray-900">Gestión de Productos</h1>
            <p class="mt-1 text-sm text-gray-500">Administra el catálogo de productos, variantes y existencias</p>
          </div>
        </div>
      </div>
    </div>

    <div class="bg-white border-b border-gray-200">
      <div class="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <nav class="flex -mb-px space-x-8">
          <router-link
            to="/admin/products"
            class="px-1 py-4 text-sm font-medium border-b-2"
            active-class="text-gray-800 border-gray-500"
            inactive-class="text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300"
          >
            Productos
          </router-link>
          <router-link
            to="/admin/users"
            class="px-1 py-4 text-sm font-medium border-b-2"
            active-class="text-gray-800 border-gray-500"
            inactive-class="text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300"
          >
            Usuarios
          </router-link>
          <router-link
            to="/admin/orders"
            class="px-1 py-4 text-sm font-medium border-b-2"
            active-class="text-gray-800 border-gray-500"
            inactive-class="text-gray-500 border-transparent hover:text-gray-700 hover:border-gray-300"
          >
            Pedidos
          </router-link>
        </nav>
      </div>
    </div>

    <div class="px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-6 mb-6 lg:grid-cols-12">
        <div class="lg:col-span-8">
          <form ref="productFormRef" @submit.prevent="confirmSave" class="p-5 bg-white border border-gray-200 rounded-lg sm:p-6">
            <h2 class="mb-4 text-lg font-semibold text-gray-900">{{ editing ? 'Editar Producto' : 'Nuevo Producto' }}</h2>

            <div class="mb-4">
              <label class="flex items-center">
                <input
                  type="checkbox"
                  v-model="product.is_unique"
                  @change="onUniqueProductChange"
                  class="mr-2 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                >
                <span class="text-sm font-semibold text-gray-700">
                  Producto único (solo una combinación de atributos)
                </span>
              </label>
              <p class="mt-1 text-xs text-gray-500">
                Si está marcado, el producto tendrá solo una combinación de color/talla.
                Si no, podrás agregar múltiples variantes.
              </p>
            </div>

            <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label for="name" class="block mb-2 text-sm font-semibold text-gray-700">Nombre</label>
                <input
                  type="text"
                  v-model="product.name"
                  placeholder="Nombre del producto"
                  class="w-full px-3 py-2 mt-1 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  required
                >
              </div>
              <div>
                <label for="price" class="block mb-2 text-sm font-semibold text-gray-700">Precio</label>
                <div class="relative mt-1">
                  <div class="absolute inset-y-0 left-0 flex items-center pl-3">
                    <span class="text-sm text-gray-500">$</span>
                  </div>
                  <input
                    type="number"
                    step="0.01"
                    v-model.number="product.price"
                    placeholder="0.00"
                    class="w-full py-2 pl-8 pr-3 text-sm leading-5 text-gray-900 transition-all duration-200 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    required
                  >
                </div>
              </div>
              <div>
                <label for="max_installments" class="block mb-2 text-sm font-semibold text-gray-700">Cuotas máximas</label>
                <select
                  id="max_installments"
                  v-model.number="product.max_installments"
                  class="w-full py-2 pl-3 pr-3 mt-1 text-sm leading-5 text-gray-900 bg-white border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option v-for="n in [1, 3]" :key="n" :value="n">{{ n === 1 ? 'Sin cuotas' : '3 cuotas sin interés' }}</option>
                </select>
              </div>
            </div>

            <AdminProductDiscountSection
              :product="product"
              :discount-final-price-input="discountFinalPriceInput"
              v-model:discount-starts-at-local="discountStartsAtLocal"
              v-model:discount-ends-at-local="discountEndsAtLocal"
              :discount-preview-summary="discountPreviewSummary"
              @toggle-discount="onDiscountToggle"
              @percentage-input="onDiscountPercentageInput"
              @final-price-input="onDiscountFinalPriceInput"
            />

            <AdminProductAttributesSection
              :product="product"
              :available-categories="availableCategories"
            />

            <AdminProductImagesSection
              :existing-images="existingImages"
              :image-previews="imagePreviews"
              @file-select="handleFileSelect"
              @remove-existing="removeExistingImage"
              @remove-new="removeNewImage"
            />

            <AdminProductStockSection
              :product="product"
              :available-colors="availableColors"
              :available-sizes="availableSizes"
              @add-variant="addVariant"
              @remove-variant="removeVariant"
            />

            <div class="flex justify-end mt-6">
              <button
                type="button"
                @click="resetForm"
                class="px-4 py-2 mr-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                class="px-4 py-2 text-sm font-medium text-white bg-gray-900 border border-transparent rounded-md hover:bg-gray-800 disabled:opacity-50"
              >
                {{ editing ? 'Actualizar' : 'Guardar' }}
              </button>
            </div>
          </form>
        </div>

        <div class="lg:col-span-4">
          <div class="sticky top-4">
            <div class="p-5 bg-white border border-gray-200 rounded-lg">
              <h3 class="mb-3 text-base font-semibold text-gray-900">Vista previa del producto</h3>
              <div class="max-w-sm mx-auto">
                <ProductCard :product="previewProduct" preview />
              </div>
            </div>
          </div>
        </div>
      </div>

      <AdminProductTable
        :products="products"
        @edit="editProduct"
        @delete="confirmDelete"
      />

      <ConfirmationModal
        :show="showModal"
        :title="modalTitle"
        :message="modalMessage"
        @confirm="handleConfirm"
        @cancel="handleCancel"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, nextTick, watch } from 'vue';
import { useToast } from 'vue-toastification';
import ConfirmationModal from '../../components/ui/ConfirmationModal.vue';
import ProductCard from '../../components/products/ProductCard.vue';
import AdminProductDiscountSection from '../../components/admin/AdminProductDiscountSection.vue';
import AdminProductAttributesSection from '../../components/admin/AdminProductAttributesSection.vue';
import AdminProductImagesSection from '../../components/admin/AdminProductImagesSection.vue';
import AdminProductStockSection from '../../components/admin/AdminProductStockSection.vue';
import AdminProductTable from '../../components/admin/AdminProductTable.vue';
import { useAuthStore } from '../../store/auth';
import { useLoading } from '../../composables/useLoading';
import { useAdminProductImages } from '../../composables/useAdminProductImages';
import { useProducts } from '../../store/products';
import { masterDataApi, usersApi } from '../../config/index';
import {
  MAX_DISCOUNT_PERCENTAGE,
  MAX_PROMO_LABEL_LENGTH,
  MIN_DISCOUNT_PERCENTAGE,
  calculateDiscountedPrice,
  calculatePercentageFromFinalPrice,
} from '../../utils/price';
import type { Color, Category, Size, Product as GlobalProduct } from '../../types/products/product.types';
import type { AdminProduct, AdminProductCreate } from '../../types/products/admin.types';

const toast = useToast();
const authStore = useAuthStore();
const { showLoading, hideLoading } = useLoading();
const { products: storeProducts, fetchProducts: fetchProductsFromStore, addProduct, updateProduct, deleteProduct } = useProducts();
const {
  selectedFiles,
  imagePreviews,
  existingImages,
  handleFileSelect,
  removeExistingImage,
  removeNewImage,
  uploadImages,
  clearImages,
} = useAdminProductImages();

const createEmptyProduct = (): AdminProductCreate => ({
  name: '',
  description: null,
  price: 0,
  genero: 'unisex',
  estado: 'nuevo',
  categoria: null,
  is_unique: true,
  color: null,
  talle: null,
  stock: 1,
  images: [],
  variants: [],
  has_discount: false,
  discount_percentage: null,
  promo_label: null,
  discount_starts_at: null,
  discount_ends_at: null,
  max_installments: 3,
});

const products = ref<AdminProduct[]>([]);
const editing = ref(false);
const product = ref<AdminProductCreate>(createEmptyProduct());
const discountFinalPriceInput = ref<number | null>(null);
const discountStartsAtLocal = ref('');
const discountEndsAtLocal = ref('');

const showModal = ref(false);
const editingId = ref<number | null>(null);
const productFormRef = ref<HTMLFormElement | null>(null);
const modalTitle = ref('');
const modalMessage = ref('');
const confirmAction = ref<(() => void) | null>(null);

const availableColors = ref<Color[]>([]);
const availableCategories = ref<Category[]>([]);
const availableSizes = ref<Size[]>([]);

function toDatetimeLocalValue(iso?: string | null): string {
  if (!iso) return '';
  const normalized = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(iso) ? iso : `${iso}Z`;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function fromDatetimeLocalValue(localValue: string): string | null {
  if (!localValue.trim()) return null;
  const date = new Date(localValue);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function onDiscountToggle() {
  if (!product.value.has_discount) {
    product.value.discount_percentage = null;
    product.value.promo_label = null;
    product.value.discount_starts_at = null;
    product.value.discount_ends_at = null;
    discountFinalPriceInput.value = null;
    discountStartsAtLocal.value = '';
    discountEndsAtLocal.value = '';
  } else if (product.value.discount_percentage && product.value.price > 0) {
    discountFinalPriceInput.value = calculateDiscountedPrice(product.value.price, product.value.discount_percentage);
  }
}

function onDiscountPercentageInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value;
  if (!raw.trim()) {
    product.value.discount_percentage = null;
    discountFinalPriceInput.value = null;
    return;
  }
  const pct = Number(raw);
  product.value.discount_percentage = Number.isFinite(pct) ? pct : null;
  if (Number.isFinite(pct) && pct >= MIN_DISCOUNT_PERCENTAGE && pct <= MAX_DISCOUNT_PERCENTAGE && product.value.price > 0) {
    discountFinalPriceInput.value = calculateDiscountedPrice(product.value.price, pct);
  } else {
    discountFinalPriceInput.value = null;
  }
}

function onDiscountFinalPriceInput(event: Event) {
  const raw = (event.target as HTMLInputElement).value;
  if (!raw.trim()) {
    discountFinalPriceInput.value = null;
    product.value.discount_percentage = null;
    return;
  }
  const finalPrice = Math.round(Number(raw));
  discountFinalPriceInput.value = Number.isFinite(finalPrice) ? finalPrice : null;
  if (Number.isFinite(finalPrice) && product.value.price > 0) {
    product.value.discount_percentage = calculatePercentageFromFinalPrice(product.value.price, finalPrice);
  }
}

watch(() => product.value.price, (newPrice) => {
  const pct = Number(product.value.discount_percentage);
  if (product.value.has_discount && Number.isFinite(pct) && pct >= MIN_DISCOUNT_PERCENTAGE && pct <= MAX_DISCOUNT_PERCENTAGE && newPrice > 0) {
    discountFinalPriceInput.value = calculateDiscountedPrice(newPrice, pct);
  }
});

const discountPreviewSummary = computed(() => {
  const price = Number(product.value.price);
  const pct = Number(product.value.discount_percentage);
  if (!product.value.has_discount || !Number.isFinite(price) || price <= 0) return null;
  if (!Number.isFinite(pct) || pct < MIN_DISCOUNT_PERCENTAGE || pct > MAX_DISCOUNT_PERCENTAGE) return null;
  const finalPrice = calculateDiscountedPrice(price, pct);
  const label = product.value.promo_label?.trim();
  return { finalPrice, badge: label || `-${Math.round(pct)}%` };
});

const previewProduct = computed((): GlobalProduct => {
  const allImages: { id: number; image_url: string; is_primary: boolean }[] = [];
  if (existingImages.value.length > 0) {
    allImages.push(...existingImages.value.map((img, index) => ({
      id: index,
      image_url: img.image_url,
      is_primary: index === 0,
    })));
  }
  if (imagePreviews.value.length > 0) {
    allImages.push(...imagePreviews.value.map((url, index) => ({
      id: existingImages.value.length + index,
      image_url: url,
      is_primary: allImages.length === 0 && index === 0,
    })));
  }
  if (allImages.length === 0) {
    allImages.push({ id: 0, image_url: '/logo_redondo.jpg', is_primary: true });
  }

  const price = Number(product.value.price) || 0;
  const pct = Number(product.value.discount_percentage);
  const validDiscount =
    product.value.has_discount &&
    Number.isFinite(pct) &&
    pct >= MIN_DISCOUNT_PERCENTAGE &&
    pct <= MAX_DISCOUNT_PERCENTAGE &&
    price > 0;
  const previewDiscountedPrice = validDiscount ? calculateDiscountedPrice(price, pct) : undefined;

  const previewVariants = product.value.is_unique
    ? []
    : product.value.variants.map((v, index) => ({
        id: index,
        color_id: 0,
        size_id: 0,
        image_url: '',
        size: v.talle || '',
        stock: v.stock || 0,
        color: v.color || '',
      }));

  return {
    id: 1,
    name: product.value.name || 'Nombre del producto',
    description: product.value.description || 'Descripción del producto',
    price,
    genero: product.value.genero || 'unisex',
    estado: product.value.estado || 'nuevo',
    categoria: product.value.categoria || undefined,
    is_unique: product.value.is_unique || false,
    color: product.value.color || null,
    talle: product.value.talle || null,
    stock: product.value.stock || 0,
    has_discount: validDiscount,
    discount_percentage: validDiscount ? pct : null,
    promo_label: validDiscount ? (product.value.promo_label?.trim() || null) : null,
    discount_starts_at: validDiscount ? fromDatetimeLocalValue(discountStartsAtLocal.value) : null,
    discount_ends_at: validDiscount ? fromDatetimeLocalValue(discountEndsAtLocal.value) : null,
    discounted_price: previewDiscountedPrice,
    discount_amount: validDiscount && previewDiscountedPrice !== undefined ? Math.max(0, price - previewDiscountedPrice) : 0,
    max_installments: Number(product.value.max_installments ?? 3),
    images: allImages,
    variants: previewVariants,
    is_new: false,
    is_sale: false,
    original_price: price,
  };
});

async function loadMasterData() {
  try {
    const [colors, categories, sizes] = await Promise.all([
      masterDataApi.getColors(),
      masterDataApi.getCategories(),
      masterDataApi.getSizes(),
    ]);
    availableColors.value = colors;
    availableCategories.value = categories;
    availableSizes.value = sizes;
  } catch {
    toast.error('Error cargando datos de colores, categorías y talles');
  }
}

async function fetchProducts() {
  if (import.meta.env.VITEST || !authStore.token) return;
  try {
    const debugResponse = await usersApi.getUserDebugInfo();
    if (!debugResponse.has_admin_role && !debugResponse.has_manager_role) {
      toast.error('No tienes permisos para gestionar productos. Contacta al administrador.');
      return;
    }
  } catch {
    toast.warning('No se pudieron verificar los permisos del usuario');
  }
  try {
    const fetchedProducts = await fetchProductsFromStore();
    products.value = fetchedProducts as any[];
  } catch {
    toast.error('Error al cargar productos. Verifica que el backend esté funcionando.');
  }
}

function getProductSaveErrorMessage(error: unknown, isEditing: boolean): string {
  const action = isEditing ? 'actualizar' : 'crear';
  const err = error as { response?: { status?: number; data?: { detail?: unknown } } };
  const detail = err?.response?.data?.detail;
  if (typeof detail === 'string' && detail.trim()) {
    return `No se pudo ${action} el producto: ${detail}`;
  }
  if (Array.isArray(detail) && detail.length > 0) {
    const firstMsg = detail
      .map((item: { msg?: unknown }) => (typeof item?.msg === 'string' ? item.msg : ''))
      .filter(Boolean)
      .join('. ');
    if (firstMsg) return `No se pudo ${action} el producto: ${firstMsg}`;
  }
  if (err?.response?.status && err.response.status >= 500) {
    return `No se pudo ${action} el producto por un error del servidor. Intentá nuevamente.`;
  }
  if (!err?.response) {
    return `No se pudo ${action} el producto. Verificá tu conexión e intentá nuevamente.`;
  }
  return `No se pudo ${action} el producto. Revisá los datos e intentá nuevamente.`;
}

async function saveProduct() {
  showLoading(
    editing.value ? 'Actualizando producto...' : 'Agregando producto...',
    'Por favor espera mientras procesamos tu solicitud'
  );
  if (!authStore.token) {
    toast.error('No estás autenticado. Por favor inicia sesión.');
    hideLoading();
    return;
  }
  try {
    const debugResponse = await usersApi.getUserDebugInfo();
    if (!debugResponse.has_admin_role && !debugResponse.has_manager_role) {
      toast.error('No tienes permisos para gestionar productos. Tu cuenta necesita rol de Admin o Manager.');
      hideLoading();
      return;
    }
  } catch {
    toast.error('Error verificando permisos. Verifica tu autenticación.');
    hideLoading();
    return;
  }

  if (product.value.is_unique) {
    if (!product.value.color && !product.value.talle) {
      toast.error('Los productos únicos deben tener al menos color o talla especificado');
      hideLoading();
      return;
    }
    if (product.value.stock === null || product.value.stock === undefined || product.value.stock < 0) {
      toast.error('Los productos únicos deben tener stock especificado');
      hideLoading();
      return;
    }
  } else {
    if (product.value.variants.length === 0) {
      toast.error('Los productos con variantes deben tener al menos una variante');
      hideLoading();
      return;
    }
    for (const variant of product.value.variants) {
      if (variant.stock < 0) {
        toast.error('Todas las variantes deben tener stock válido');
        hideLoading();
        return;
      }
    }
  }

  if (product.value.has_discount) {
    const pct = Number(product.value.discount_percentage);
    if (!Number.isFinite(pct) || pct < MIN_DISCOUNT_PERCENTAGE || pct > MAX_DISCOUNT_PERCENTAGE) {
      toast.error('El porcentaje de descuento debe estar entre 1 y 90');
      hideLoading();
      return;
    }
    const cleanedLabel = product.value.promo_label?.trim() || null;
    if (cleanedLabel && cleanedLabel.length > MAX_PROMO_LABEL_LENGTH) {
      toast.error('La etiqueta de promoción no puede superar los 20 caracteres');
      hideLoading();
      return;
    }
    const startsAt = fromDatetimeLocalValue(discountStartsAtLocal.value);
    const endsAt = fromDatetimeLocalValue(discountEndsAtLocal.value);
    if (startsAt && endsAt && new Date(endsAt).getTime() < new Date(startsAt).getTime()) {
      toast.error('La fecha de fin del descuento debe ser posterior a la de inicio');
      hideLoading();
      return;
    }
    product.value.discount_percentage = pct;
    product.value.promo_label = cleanedLabel;
    product.value.discount_starts_at = startsAt;
    product.value.discount_ends_at = endsAt;
  } else {
    product.value.discount_percentage = null;
    product.value.promo_label = null;
    product.value.discount_starts_at = null;
    product.value.discount_ends_at = null;
  }

  try {
    const finalImageUrls: string[] = existingImages.value.map((img) => img.image_url);
    if (selectedFiles.value.length > 0) {
      const newImageUrls = await uploadImages();
      finalImageUrls.push(...newImageUrls);
    }
    product.value.images = finalImageUrls;

    const editingProduct = editing.value && editingId.value != null ? { id: editingId.value } : null;
    if (editing.value && editingProduct?.id) {
      await updateProduct(editingProduct.id, product.value as any);
    } else {
      await addProduct(product.value as any);
    }

    const wasEditing = editing.value;
    products.value = storeProducts.value as any[];
    resetForm();
    toast.success(`Producto ${wasEditing ? 'actualizado' : 'creado'} exitosamente.`);
  } catch (error) {
    toast.error(getProductSaveErrorMessage(error, editing.value));
  } finally {
    hideLoading();
  }
}

async function deleteProductById(id?: number) {
  if (!id) return;
  if (!authStore.token) {
    toast.error('No estás autenticado. Por favor inicia sesión.');
    return;
  }
  try {
    await deleteProduct(id);
    products.value = storeProducts.value as any[];
    toast.success('Producto eliminado exitosamente!');
  } catch (error: any) {
    const errorMessage = error.response?.data?.detail || 'Error al eliminar producto';
    toast.error(`${errorMessage}`);
  }
}

function editProduct(p: AdminProduct) {
  editing.value = true;
  editingId.value = p.id ?? null;
  product.value = {
    name: p.name,
    description: p.description,
    price: p.price,
    genero: p.genero,
    estado: p.estado,
    categoria: p.categoria || null,
    is_unique: p.is_unique,
    color: p.color || null,
    talle: p.talle || null,
    stock: p.stock || null,
    images: p.images.map((img) => img.image_url),
    variants: p.variants?.map((v: any) => ({ id: v.id, color: v.color || v.size, talle: v.talle || v.size, stock: v.stock })) || [],
    has_discount: p.has_discount || false,
    discount_percentage: p.discount_percentage ?? null,
    promo_label: p.promo_label ?? null,
    discount_starts_at: p.discount_starts_at ?? null,
    discount_ends_at: p.discount_ends_at ?? null,
    max_installments: p.max_installments ?? 3,
  };
  discountStartsAtLocal.value = toDatetimeLocalValue(p.discount_starts_at);
  discountEndsAtLocal.value = toDatetimeLocalValue(p.discount_ends_at);
  discountFinalPriceInput.value =
    p.has_discount && p.discount_percentage && p.price > 0
      ? calculateDiscountedPrice(Number(p.price), Number(p.discount_percentage))
      : null;
  existingImages.value = p.images.map((img) => ({ id: img.id, image_url: img.image_url }));
  imagePreviews.value = [];
  selectedFiles.value = [];
  nextTick(() => productFormRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}

function addVariant() {
  if (!product.value.is_unique) {
    product.value.variants.push({ color: '', talle: '', stock: 1 });
  }
}

function removeVariant(index: number) {
  if (!product.value.is_unique) {
    product.value.variants.splice(index, 1);
  }
}

function onUniqueProductChange() {
  if (product.value.is_unique) {
    if (product.value.variants.length > 0) {
      const firstVariant = product.value.variants[0];
      product.value.color = firstVariant.color;
      product.value.talle = firstVariant.talle;
      product.value.stock = firstVariant.stock;
    } else {
      product.value.stock = 1;
    }
    product.value.variants = [];
  } else {
    if (product.value.color || product.value.talle || product.value.stock) {
      product.value.variants = [{
        color: product.value.color || null,
        talle: product.value.talle || null,
        stock: product.value.stock || 1,
      }];
    } else {
      product.value.variants = [{ color: '', talle: '', stock: 1 }];
    }
    product.value.color = null;
    product.value.talle = null;
    product.value.stock = null;
  }
}

function resetForm() {
  editing.value = false;
  editingId.value = null;
  product.value = createEmptyProduct();
  discountFinalPriceInput.value = null;
  discountStartsAtLocal.value = '';
  discountEndsAtLocal.value = '';
  clearImages();
}

function confirmSave() {
  modalTitle.value = editing.value ? 'Confirmar Actualización' : 'Confirmar Creación';
  modalMessage.value = `¿Estás seguro de que deseas ${editing.value ? 'actualizar' : 'guardar'} este producto?`;
  confirmAction.value = saveProduct;
  showModal.value = true;
}

function confirmDelete(id: number) {
  modalTitle.value = 'Confirmar Eliminación';
  modalMessage.value = '¿Estás seguro de que deseas eliminar este producto?';
  confirmAction.value = () => deleteProductById(id);
  showModal.value = true;
}

function handleConfirm() {
  if (confirmAction.value) confirmAction.value();
  showModal.value = false;
}

function handleCancel() {
  showModal.value = false;
}

onMounted(async () => {
  await loadMasterData();
  await fetchProducts();
});
</script>
