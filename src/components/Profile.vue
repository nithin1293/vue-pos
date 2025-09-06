<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    <div class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
      <h2 class="text-2xl font-bold mb-6 text-center text-gray-800">
        👤 Profile Details
      </h2>

      
      <div v-if="!isEditing" class="space-y-4 text-left">
        <p><span class="font-semibold">Name:</span> {{ profile.name }}</p>
        
        <p><span class="font-semibold">Email:</span> {{ profile.email }}</p>
        <p><span class="font-semibold">Phone:</span> {{ profile.mobile }}</p>

        
        <button
          @click="isEditing = true"
          class="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition"
        >
          ✏️ Edit Profile
        </button>
      </div>

      
      <div v-else class="space-y-4 text-left">
        <label class="block">
          <span class="font-semibold">Name:</span>
          <input
            v-model="editForm.name"
            type="text"
            class="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <label class="block">
          <span class="font-semibold">Email:</span>
          <input
            v-model="editForm.email"
            type="email"
            class="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        <label class="block">
          <span class="font-semibold">Phone:</span>
          <input
            v-model="editForm.mobile"
            type="text"
            class="w-full border rounded-lg p-2 mt-1"
          />
        </label>

        
        <div class="flex gap-2">
          <button
            @click="updateProfile"
            class="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold p-3 rounded-lg transition"
          >
            ✅ Save
          </button>
          <button
            @click="cancelEdit"
            class="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-semibold p-3 rounded-lg transition"
          >
            ❌ Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Profile",
  data() {
    return {
      profile: {},
      isEditing: false,
      editForm: {
        name: "",
        email: "",
        mobile: "",
      },
    };
  },
  async created() {
    await this.fetchProfile();
  },
  methods: {
    async fetchProfile() {
      try {
        const token = localStorage.getItem("token");
        const response = await axios.get("/api/customer/getDetail", {
          headers: { Authorization: `Bearer ${token}` },
        });

        this.profile = response.data.data;
        
        this.editForm = {
          name: this.profile.name,
          email: this.profile.email,
          mobile: this.profile.mobile,
        };
      } catch (err) {
        console.error("Failed to load profile:", err);
      }
    },
    async updateProfile() {
      try {
    const token = localStorage.getItem("token");
    const response = await axios.put(
      "/api/customer/updateProfile",
      this.editForm,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    if (response.data.status === "Success") {
      
      this.profile = response.data.data; 
      this.isEditing = false;
      alert("Profile updated successfully ✅");
    } else {
      
      alert(response.data.message || "Failed to update profile ❌");
    }
  } catch (err) {
    console.error("Profile update failed:", err);
    alert("Something went wrong while updating ❌");
  }
    },
    cancelEdit() {
      this.isEditing = false;
     
      this.editForm = {
        name: this.profile.name,
        email: this.profile.email,
        mobile: this.profile.mobile,
      };
    },
  },
};
</script>
