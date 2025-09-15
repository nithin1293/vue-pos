<template>
  <div class="dashboard-container">
    <header class="dashboard-header">
      <div class="header-content">
        <div class="header-left">
          <h2 class="dashboard-title">Nova Gold</h2>
        </div>

        <!-- 🔹 Right section: Search + Profile + Logout -->
        <div class="header-actions">
          <!-- Search Input -->
          <input
            type="text"
            v-model="searchQuery"
            @input="filterProducts"
            placeholder="Search products..."
            class="search-input"
          />

          <!-- Profile Button -->
          <router-link to="/profile" class="action-btn profile-btn">
            <span class="btn-icon">👤</span>
            <span class="btn-text">Profile</span>
          </router-link>

          <!-- Logout Button -->
          <button @click="logout" class="action-btn logout-btn">
            <span class="btn-text">Logout</span>
          </button>
        </div>
      </div>
    </header>

    <div class="dashboard-body">
      <aside class="sidebar">
        <h3 class="sidebar-title">Categories</h3>
        <nav class="category-nav">
          <ul class="category-list">
            <li
              class="category-item"
              :class="{ active: selectedCategoryId === null }"
              @click="showAllProducts"
            >
              All Products
            </li>
            <li
              v-for="category in categories"
              :key="category.id"
              class="category-item"
              :class="{ active: category.id === selectedCategoryId }"
              @click="filterProductsByCategory(category)"
            >
              {{ category.name }}
            </li>
          </ul>
        </nav>
      </aside>

      <main class="main-content">
        <section class="data-section">
          <div class="section-header">
            <h3 class="section-title">Products</h3>
            <div class="section-count">{{ filteredProducts.length }} items</div>
          </div>

          <!-- Products -->
          <div v-if="filteredProducts.length > 0" class="data-grid">
            <div
              v-for="(product, index) in filteredProducts"
              :key="product.id"
              class="data-card"
              :style="{ animationDelay: `${index * 0.1}s` }"
            >
              <div class="card-image-wrapper">
                <img
                  v-if="product.photo && product.photo.length"
                  :src="product.photo[0].url"
                  :alt="product.name"
                  class="card-image"
                />
                <img
                  v-else
                  src="https://via.placeholder.com/200x200?text=No+Image"
                  alt="no image"
                  class="card-image placeholder"
                />
              </div>
              <div class="card-info">
                <h4 class="card-name">{{ product.name }}</h4>
                <p class="card-price">₹ {{ product.price }}</p>
                <button @click="viewDetails(product)" class="view-details-btn">
                  <span class="btn-text">View Details</span>
                  <span class="btn-arrow">→</span>
                </button>
              </div>
            </div>
          </div>

          <!-- Empty State -->
          <div v-if="filteredProducts.length === 0" class="empty-state">
            <h3 class="empty-title">No Products Found</h3>
            <p class="empty-message">No products match the selected filters.</p>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Dashboard",
  data() {
    return {
      products: [],
      categories: [],
      filteredProducts: [],
      selectedCategoryId: null,
      searchQuery: "", // 🔹 used for navbar search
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
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (res.data && res.data.data) {
          this.products = res.data.data;
          this.filteredProducts = res.data.data;
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    },
    async fetchCategories() {
      try {
        const res = await axios.get("/api/user/product-categories", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (res.data && res.data.data) {
          this.categories = res.data.data;
        }
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    },
    // 🔹 Filter by category + search
    filterProducts() {
      let result = this.products;

     
      if (this.selectedCategoryId) {
        result = result.filter((product) =>
          product.categories.some((cat) => cat.id === this.selectedCategoryId)
        );
      }

      // Search filter
      if (this.searchQuery.trim() !== "") {
        const query = this.searchQuery.toLowerCase();
        result = result.filter(
          (product) =>
            product.name.toLowerCase().includes(query)
        );

      }

      this.filteredProducts = result;
    },
    filterProductsByCategory(category) {
      this.selectedCategoryId = category.id;
      this.filterProducts();
    },
    showAllProducts() {
      this.selectedCategoryId = null;
      this.filterProducts();
    },
    viewDetails(product) {
      this.$router.push({ name: "ProductDetails", params: { id: product.id } });
    },
  },
  mounted() {
    this.fetchProducts();
    this.fetchCategories();
  },
};
</script>

<style scoped>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.dashboard-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

/* Header Styles */
.dashboard-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.dashboard-title {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-actions {
  display: flex;
  gap: 16px;
  align-items: center;
}

.search-input {
  padding: 10px 16px;
  border-radius: 12px;
  border: 1px solid #cbd5e0;
  font-size: 14px;
  outline: none;
  transition: all 0.3s ease;
}

.search-input:focus {
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.3);
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  border: none;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  color: white;
}

.profile-btn {
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.logout-btn {
  background: linear-gradient(135deg, #ff6b6b, #ee5a52);
}

/* Layout Styles */
.dashboard-body {
  display: flex;
  gap: 24px;
  max-width: 1400px;
  margin: 0 auto;
  padding: 24px 40px;
}

.sidebar {
  flex: 0 0 260px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 20px;
  align-self: flex-start;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.sidebar-title {
  font-size: 20px;
  font-weight: 700;
  color: #2d3748;
  padding-bottom: 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid #e2e8f0;
}

.category-list {
  list-style-type: none;
}

.category-item {
  padding: 12px 16px;
  font-size: 15px;
  font-weight: 500;
  color: #4a5568;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
}

.category-item:hover {
  background-color: rgba(102, 126, 234, 0.1);
  color: #667eea;
  transform: translateX(5px);
}

.category-item.active {
  background-color: #667eea;
  color: white;
  font-weight: 600;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
  transform: translateX(5px);
}

.main-content {
  flex: 1;
}

/* Products Section Styles */
.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
  color: #2d3748;
}

.section-count {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
}

.data-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 24px;
}

.data-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
}

.data-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.card-image-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 200px;
  width: 100%;
  overflow: hidden;
}

.card-image {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.data-card:hover .card-image {
  transform: scale(1.1);
}

.card-info {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
}

.card-name {
  font-size: 18px;
  font-weight: 600;
  color: #2d3748;
  margin-bottom: 8px;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.card-price {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 16px;
}

.view-details-btn {
  width: 100%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  border: none;
  padding: 12px 20px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: auto;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #718096;
}

.empty-title {
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 8px;
  color: #2d3748;
}

.empty-message {
  font-size: 16px;
  margin: 0;
}

/* Animations */
.data-card {
  animation: fadeInUp 0.5s ease-out both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media (max-width: 1024px) {
  .dashboard-body {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .header-content {
    padding: 16px 20px;
    flex-direction: column;
    gap: 16px;
  }
  .header-actions {
    width: 100%;
    justify-content: center;
  }
  .dashboard-body {
    padding: 20px;
  }
}
</style>
