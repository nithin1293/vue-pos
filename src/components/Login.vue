<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-blue-500"
    style="min-height:100vh; display:flex; align-items:center; justify-content:center; background:linear-gradient(to right,#9333ea,#3b82f6);"
  >
    <div
      class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
      style="background:#fff; box-shadow:0 4px 10px rgba(0,0,0,0.15); border-radius:16px; padding:32px; max-width:420px; width:100%;"
    >
      <h2
        class="text-3xl font-bold mb-6 text-center text-gray-800"
        style="font-size:28px; font-weight:700; margin-bottom:24px; text-align:center; color:#1f2937;"
      >
        Welcome Back
      </h2>

      <form @submit.prevent="loginUser" class="space-y-4">
        
        <input
          v-model="form.email"
          type="email"
          placeholder="Email Address"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;"
        />
        <p v-if="errors.email" style="color:red; font-size:13px;">{{ errors.email }}</p>

        
        <input
          v-model="form.password"
          type="password"
          placeholder="Password"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;"
        />
        <p v-if="errors.password" style="color:red; font-size:13px;">{{ errors.password }}</p>

        
        <button
          type="submit"
          class="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold p-3 rounded-lg transition"
          style="width:100%; background:#9333ea; color:white; font-weight:600; padding:12px; border-radius:8px; border:none; cursor:pointer;"
        >
          Login
        </button>
      </form>

      
      <p
        class="mt-4 text-center text-sm text-gray-600"
        style="margin-top:16px; text-align:center; font-size:14px; color:#6b7280;"
      >
        Don’t have an account?
        <router-link
          to="/register"
          class="text-purple-600 hover:underline"
          style="color:#9333ea; text-decoration:underline;"
        >
          Create account
        </router-link>
      </p>

      
      <p
        v-if="message"
        class="mt-4 text-center text-sm"
        :style="success ? 'color:green;' : 'color:red;'"
      >
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";


export default {
  name: "Login",
  data() {
    return {
      form: { email: "", password: "" },
      message: "",
      success: false,
      errors: {}, 
    };
  },
  methods: {
    validateForm() {
      this.errors = {};

      if (!this.form.email) this.errors.email = "Email is required.";
      else if (!/\S+@\S+\.\S+/.test(this.form.email))
        this.errors.email = "Enter a valid email.";

      if (!this.form.password) this.errors.password = "Password is required.";
      else if (this.form.password.length < 6)
        this.errors.password = "Password must be at least 6 characters.";

      return Object.keys(this.errors).length === 0;
    },

    async loginUser() {
      if (!this.validateForm()) return;

      try {
        const response = await axios.post("api/customer/login", this.form);

        
        localStorage.setItem("token", response.data.accessToken);

        
        this.success = true;
        this.message = "✅ Login successful! Redirecting...";

        setTimeout(() => {
          this.$router.push("/dashboard");
        }, 1000);
      } catch (error) {
        this.success = false;
        this.message = error.response?.data?.message || "Login failed!";
      }
    },
  },
};
</script>
