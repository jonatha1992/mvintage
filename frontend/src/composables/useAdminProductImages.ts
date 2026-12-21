import { ref } from 'vue';
import imageCompression from 'browser-image-compression';
import { useToast } from 'vue-toastification';
import { apiClient } from '../config/index';

export function useAdminProductImages() {
  const toast = useToast();
  const selectedFiles = ref<File[]>([]);
  const imagePreviews = ref<string[]>([]);
  const existingImages = ref<{ id?: number; image_url: string }[]>([]);

  function handleFileSelect(event: Event) {
    const target = event.target as HTMLInputElement;
    if (!target.files) return;

    const supportedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    const validFiles = Array.from(target.files).filter((file) =>
      supportedTypes.includes(file.type)
    );

    if (validFiles.length !== target.files.length) {
      toast.warning(`Se ignoraron ${target.files.length - validFiles.length} archivos no soportados`);
    }

    selectedFiles.value = validFiles;
    imagePreviews.value = validFiles.map((file) => URL.createObjectURL(file));
  }

  function removeExistingImage(index: number) {
    existingImages.value.splice(index, 1);
    toast.info('Imagen existente marcada para eliminación');
  }

  function removeNewImage(index: number) {
    URL.revokeObjectURL(imagePreviews.value[index]);
    imagePreviews.value.splice(index, 1);
    selectedFiles.value.splice(index, 1);
    toast.info('Nueva imagen eliminada del preview');
  }

  async function compressToWebP(file: File, maxWidthOrHeight = 800): Promise<File> {
    return imageCompression(file, {
      maxSizeMB: maxWidthOrHeight <= 400 ? 0.1 : 0.25,
      useWebWorker: true,
      fileType: 'image/webp',
      initialQuality: 0.8,
      maxWidthOrHeight,
    });
  }

  async function uploadFileToImgServer(
    file: File,
    folder: 'productos' | 'productos/originals',
    filename: string
  ): Promise<string> {
    const formData = new FormData();
    formData.append('folder', folder);
    formData.append('file', file, filename);

    const { data } = await apiClient.post<{ secure_url: string }>('/admin/images/upload', formData, {
      headers: { 'Content-Type': undefined },
      timeout: 60000,
    });
    return data.secure_url;
  }

  async function uploadImages(): Promise<string[]> {
    try {
      const uploadPromises = selectedFiles.value.map(async (file) => {
        const ts = Date.now();
        const originalName = file.name.replace(/\.[^/.]+$/, '');
        const compressed800 = await compressToWebP(file, 800);

        const [, webpUrl] = await Promise.all([
          uploadFileToImgServer(file, 'productos/originals', `${ts}_${file.name}`),
          uploadFileToImgServer(compressed800, 'productos', `${ts}_${originalName}.webp`),
        ]);

        return webpUrl;
      });

      return await Promise.all(uploadPromises);
    } catch (error) {
      throw new Error(
        `Error al subir imágenes: ${error instanceof Error ? error.message : 'Error desconocido'}`
      );
    }
  }

  function clearImages() {
    imagePreviews.value.forEach((url) => {
      URL.revokeObjectURL(url);
    });
    selectedFiles.value = [];
    imagePreviews.value = [];
    existingImages.value = [];
  }

  return {
    selectedFiles,
    imagePreviews,
    existingImages,
    handleFileSelect,
    removeExistingImage,
    removeNewImage,
    uploadImages,
    clearImages,
  };
}
