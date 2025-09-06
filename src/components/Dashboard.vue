<template>
  <div class="min-h-screen bg-white">
     
    <div class="flex justify-between items-center p-4 shadow-md bg-gray-100">
      <h2 class="text-2xl font-bold text-gray-800">Dashboard</h2>

      <div class="flex gap-2">
        
        <router-link
          to="/profile"
          class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          View Profile
        </router-link>

        
        <button 
          @click="logout"
          class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>
    </div>

   
    <div class="p-6">
     
      <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        <div
          v-for="product in products"
          :key="product.id"
          class="bg-white border rounded-xl shadow-sm hover:shadow-lg transition p-3 flex flex-col items-center text-center cursor-pointer"
        >
          
          <img
            v-if="product.photo && product.photo.length"
            :src="product.photo[0].url"
            alt="product image"
            class="w-full h-40 object-contain mb-3"
          />
          <img
            v-else
            src="https://via.placeholder.com/200x200?text=No+Image"
            alt="no image"
            class="w-full h-40 object-contain mb-3"
          />

         
          <h3 class="text-sm font-semibold text-gray-800 truncate w-full">
            {{ product.name }}
          </h3>
          <p class="text-blue-600 font-bold mt-1">₹ {{ product.price }}</p>
          <button
            @click="viewDetails(product)"
            class="mt-3 w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition"
          >
            View Details
          </button>

        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Dashboard",
  data() {
    return {
      products: []
    };
  },
  methods: {
    logout() {
      localStorage.removeItem("token");
      this.$router.push({ name: "Login" });
    },
    async fetchProducts() {
      try {
        const res = await axios.get("api/user/byproducts/", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
          }
        });

        if (res.data && res.data.data) {
  this.products = res.data.data; 
}

      } catch (err) {
        console.error("Error fetching products:", err);
      }
    },
    
    
  },
  mounted() {
    this.fetchProducts();
  }
};
</script>



<style>
/* Ensure card text doesn't overflow */
.truncate {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
