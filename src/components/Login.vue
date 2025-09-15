<template>
  <div class="login-container">
    <div class="background-animation">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>
      <div class="floating-shape shape-4"></div>
    </div>
    
    <div class="login-card">
      <div class="card-header">
        <div class="icon-wrapper">
          <div class="lock-icon">🔐</div>
        </div>
        <h2 class="title">Welcome Back</h2>
        <p class="subtitle">Sign in to your account</p>
      </div>

      <form @submit.prevent="loginUser" class="login-form">
        <div class="input-group">
          <div class="input-wrapper">
            <span class="input-icon">📧</span>
            <input 
              v-model="form.email" 
              type="email" 
              placeholder="Email Address"
              class="form-input"
              :class="{ 'error': errors.email }"
            />
          </div>
          <p v-if="errors.email" class="error-message">{{ errors.email }}</p>
        </div>

        <div class="input-group">
          <div class="input-wrapper">
            <span class="input-icon">🔒</span>
            <input 
              v-model="form.password" 
              type="password" 
              placeholder="Password"
              class="form-input"
              :class="{ 'error': errors.password }"
            />
          </div>
          <p v-if="errors.password" class="error-message">{{ errors.password }}</p>
        </div>

        <button type="submit" class="submit-btn">
          <span class="btn-text">Sign In</span>
          <span class="btn-icon">🚀</span>
        </button>
      </form>

      <div class="card-footer">
        <p class="register-link">
          Don't have an account?
          <router-link to="/register" class="link">Create account</router-link>
        </p>
      </div>

      <div v-if="message" class="message-container">
        <p :class="['message', success ? 'success' : 'error']">
          {{ message }}
        </p>
      </div>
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

<style scoped>
* {
  box-sizing: border-box;
}

.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  position: relative;
  overflow: hidden;
  padding: 20px;
}

.background-animation {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
}

.floating-shape {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 80px;
  height: 80px;
  top: 15%;
  left: 15%;
  animation-delay: 0s;
}

.shape-2 {
  width: 120px;
  height: 120px;
  top: 25%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 60px;
  height: 60px;
  bottom: 25%;
  left: 25%;
  animation-delay: 4s;
}

.shape-4 {
  width: 100px;
  height: 100px;
  bottom: 15%;
  right: 25%;
  animation-delay: 1s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-20px) rotate(180deg);
    opacity: 1;
  }
}

.login-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 420px;
  position: relative;
  z-index: 1;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.card-header {
  text-align: center;
  margin-bottom: 32px;
}

.icon-wrapper {
  margin-bottom: 16px;
}

.lock-icon {
  font-size: 48px;
  background: linear-gradient(135deg, #764ba2, #667eea);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.1);
  }
}

.title {
  font-size: 32px;
  font-weight: 700;
  color: #2d3748;
  margin: 0 0 8px 0;
  background: linear-gradient(135deg, #764ba2, #667eea);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.subtitle {
  color: #718096;
  font-size: 16px;
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 16px;
  font-size: 18px;
  z-index: 2;
  color: #764ba2;
}

.form-input {
  width: 100%;
  padding: 18px 18px 18px 52px;
  border: 2px solid #e2e8f0;
  border-radius: 16px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.8);
  transition: all 0.3s ease;
  outline: none;
  color: #2d3748;
}

.form-input::placeholder {
  color: #a0aec0;
}

.form-input:focus {
  border-color: #764ba2;
  background: rgba(255, 255, 255, 1);
  box-shadow: 0 0 0 4px rgba(118, 75, 162, 0.1);
  transform: translateY(-2px);
}

.form-input.error {
  border-color: #e53e3e;
  background: rgba(254, 226, 226, 0.8);
}

.error-message {
  color: #e53e3e;
  font-size: 14px;
  margin: 0;
  padding-left: 8px;
  font-weight: 500;
}

.submit-btn {
  background: linear-gradient(135deg, #764ba2 0%, #667eea 100%);
  color: white;
  border: none;
  padding: 18px 24px;
  border-radius: 16px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
  position: relative;
  overflow: hidden;
}

.submit-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(118, 75, 162, 0.3);
}

.submit-btn:active {
  transform: translateY(-1px);
}

.btn-text {
  z-index: 2;
}

.btn-icon {
  z-index: 2;
  transition: transform 0.3s ease;
}

.submit-btn:hover .btn-icon {
  transform: translateX(4px);
}

.card-footer {
  margin-top: 32px;
  text-align: center;
}

.register-link {
  color: #718096;
  font-size: 15px;
  margin: 0;
}

.link {
  color: #764ba2;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.link:hover {
  color: #667eea;
  text-decoration: underline;
}

.message-container {
  margin-top: 24px;
  text-align: center;
}

.message {
  margin: 0;
  padding: 12px 20px;
  border-radius: 12px;
  font-weight: 500;
  font-size: 15px;
}

.message.success {
  background: rgba(72, 187, 120, 0.1);
  color: #38a169;
  border: 1px solid rgba(72, 187, 120, 0.2);
}

.message.error {
  background: rgba(229, 62, 62, 0.1);
  color: #e53e3e;
  border: 1px solid rgba(229, 62, 62, 0.2);
}

/* Mobile responsiveness */
@media (max-width: 640px) {
  .login-container {
    padding: 16px;
  }
  
  .login-card {
    padding: 32px 24px;
    border-radius: 20px;
  }
  
  .title {
    font-size: 28px;
  }
  
  .form-input {
    padding: 16px 16px 16px 48px;
    font-size: 16px;
  }
  
  .input-icon {
    left: 14px;
    font-size: 16px;
  }
  
  .submit-btn {
    padding: 16px 20px;
    font-size: 16px;
  }
}

/* Glassmorphism effect enhancement */
.login-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border-radius: 24px;
  z-index: -1;
}
</style>