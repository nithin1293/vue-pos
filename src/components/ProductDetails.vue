<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Sticky Navbar -->
    <div class="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center">
        <button
          @click="$router.back()"
          class="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all"
        >
          ← Back
        </button>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Loading -->
      <div v-if="loading" class="flex justify-center py-20">
        <div class="text-center">
          <div class="animate-spin h-12 w-12 border-4 border-purple-600 border-t-transparent rounded-full mx-auto"></div>
          <p class="mt-4 text-lg text-gray-600">Loading product details...</p>
        </div>
      </div>

      <!-- Product Details -->
      <div v-else-if="product" class="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <!-- Left Column (Images) -->
        <div class="lg:col-span-5 space-y-4">
          <div
            v-if="product.photo && product.photo.length"
            class="aspect-square border rounded-lg overflow-hidden flex items-center justify-center bg-white"
          >
            <img
              :src="selectedImage || product.photo[0].url"
              :alt="product.name"
              class="max-h-full object-contain"
            />
          </div>

          <div
            v-if="product.photo.length > 1"
            class="grid grid-cols-4 gap-2"
          >
            <img
              v-for="(photo, index) in product.photo"
              :key="index"
              :src="photo.thumbnail || photo.url"
              :alt="`${product.name} - Thumbnail ${index+1}`"
              @click="selectedImage = photo.url"
              class="border rounded-md cursor-pointer hover:shadow-md transition"
              :class="selectedImage === photo.url ? 'ring-2 ring-purple-500' : ''"
            />
          </div>
        </div>

        <!-- Right Column (Details) -->
        <div class="lg:col-span-7 space-y-6">
          <!-- Title -->
          <h1 class="text-2xl lg:text-3xl font-bold text-gray-900">{{ product.name }}</h1>

          <!-- Price + Stock -->
          <div class="flex items-center gap-4">
            <span class="text-3xl font-bold text-purple-600">₹{{ product.price }}</span>
            <span
              :class="[
                'px-3 py-1 rounded-full text-sm font-medium',
                product.out_of_stock ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'
              ]"
            >
              {{ product.out_of_stock ? 'Out of Stock' : 'In Stock' }}
            </span>
          </div>

          <!-- SKU + Status -->
          <div class="grid grid-cols-2 gap-4">
            <div class="bg-gray-50 rounded-md p-3">
              <p class="text-sm text-gray-500">SKU</p>
              <p class="font-semibold">{{ product.sku }}</p>
            </div>
            <div class="bg-gray-50 rounded-md p-3">
              <p class="text-sm text-gray-500">Status</p>
              <p class="font-semibold">{{ product.out_of_stock ? 'Unavailable' : 'Available' }}</p>
            </div>
          </div>

          <!-- Description -->
          <div class="prose max-w-none">
            <div v-html="product.description"></div>
          </div>

          <!-- Attributes -->
          <div v-if="product.attributes && product.attributes.length" class="space-y-3">
            <h3 class="font-semibold text-lg">Specifications</h3>
            <dl class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div
                v-for="attr in product.attributes"
                :key="attr.id"
                class="bg-gray-50 rounded-md p-3 border"
              >
                <dt class="text-sm text-gray-500">{{ attr.label }}</dt>
                <dd class="text-gray-900 font-medium">{{ attr.content }}</dd>
              </div>
            </dl>
          </div>

          <!-- Actions -->
          <div class="flex gap-4">
            <button class="flex-1 py-3 rounded-lg bg-yellow-500 text-white font-semibold hover:bg-yellow-600 transition">
              🛒 Add to Cart
            </button>
            <button class="flex-1 py-3 rounded-lg bg-orange-600 text-white font-semibold hover:bg-orange-700 transition">
              ⚡ Buy Now
            </button>
          </div>
        </div>
      </div>

      <!-- Not Found -->
      <div v-else class="text-center py-20">
        <p class="text-2xl font-bold text-gray-900">❌ Product Not Found</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "ProductDetails",
  props: ["id"],
  data() {
    return {
      product: null,
      loading: true,
      selectedImage: null,
    };
  },
  async mounted() {
    await this.fetchProduct();
  },
  methods: {
    async fetchProduct() {
      try {
        const res = await axios.get(`/api/user/byproducts/${this.id}`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (res.data && res.data.data) {
          this.product = res.data.data;
        }
      } catch (err) {
        console.error("Error fetching product details:", err);
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
