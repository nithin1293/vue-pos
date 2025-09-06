<template>
  <div
    class="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600"
    style="min-height:100vh; display:flex; align-items:center; justify-content:center; background:linear-gradient(to right,#3b82f6,#9333ea);"
  >
    <div
      class="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md"
      style="background:#fff; box-shadow:0 4px 10px rgba(0,0,0,0.15); border-radius:16px; padding:32px; max-width:420px; width:100%;"
    >
      <h2
        class="text-3xl font-bold mb-6 text-center text-gray-800"
        style="font-size:28px; font-weight:700; margin-bottom:24px; text-align:center; color:#1f2937;"
      >
        Create Account
      </h2>

      <form @submit.prevent="registerUser" class="space-y-4">
        
        <input v-model="form.name" type="text" placeholder="Full Name"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;" />
        <p v-if="errors.name" style="color:red; font-size:13px;">{{ errors.name }}</p>

        
        <input v-model="form.email" type="email" placeholder="Email Address"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;" />
        <p v-if="errors.email" style="color:red; font-size:13px;">{{ errors.email }}</p>

        
        <input v-model="form.mobile" type="text" placeholder="Mobile Number"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;" />
        <p v-if="errors.mobile" style="color:red; font-size:13px;">{{ errors.mobile }}</p>

        
        <input v-model="form.password" type="password" placeholder="Password"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;" />
        <p v-if="errors.password" style="color:red; font-size:13px;">{{ errors.password }}</p>

        
        <input v-model="form.cpassword" type="password" placeholder="Confirm Password"
          class="w-full p-3 border rounded-lg outline-none"
          style="width:100%; padding:12px; border:1px solid #ccc; border-radius:8px;" />
        <p v-if="errors.cpassword" style="color:red; font-size:13px;">{{ errors.cpassword }}</p>

        
        <button type="submit"
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold p-3 rounded-lg transition"
          style="width:100%; background:#2563eb; color:white; font-weight:600; padding:12px; border-radius:8px; border:none; cursor:pointer;">
          Register
        </button>
        <p
        class="mt-4 text-center text-sm text-gray-600"
        style="margin-top:16px; text-align:center; font-size:14px; color:#6b7280;"
      >
        Don’t have an account?
        <router-link
          to="/login"
          class="text-purple-600 hover:underline"
          style="color:#9333ea; text-decoration:underline;"
        >
          Login
        </router-link>
      </p>

      </form>

      
      <p v-if="message" class="mt-4 text-center text-sm"
         :style="success ? 'color:green;' : 'color:red;'">
        {{ message }}
      </p>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "Register",
  data() {
    return {
      form: { name: "", email: "", mobile: "", password: "", cpassword: "" },
      message: "",
      success: false,
      errors: {}, 
    };
  },
  methods: {
    validateForm() {
      this.errors = {};

      if (!this.form.name) this.errors.name = "Full Name is required.";
      if (!this.form.email) this.errors.email = "Email is required.";
      else if (!/\S+@\S+\.\S+/.test(this.form.email))
        this.errors.email = "Enter a valid email.";
      
      if (!this.form.mobile) this.errors.mobile = "Mobile number is required.";
      else if (!/^\d{10}$/.test(this.form.mobile))
        this.errors.mobile = "Enter a valid 10-digit number.";

      if (!this.form.password) this.errors.password = "Password is required.";
      else if (this.form.password.length < 6)
        this.errors.password = "Password must be at least 6 characters.";

      if (this.form.cpassword !== this.form.password)
        this.errors.cpassword = "Passwords do not match.";

      return Object.keys(this.errors).length === 0;
    },

    async registerUser() {
      if (!this.validateForm()) return;

      try {
        const response = await axios.post("/api/customer/register", this.form);
        this.success = true;
        this.message = "🎉 Registration successful!";
        this.$router.push("/login");
      } catch (error) {
        this.success = false;
        this.message = error.response?.data?.message || "Registration failed!";
      }
    }
  }
};
</script>
