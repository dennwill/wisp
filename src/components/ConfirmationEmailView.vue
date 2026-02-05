<script setup>
import { useRouter, useRoute } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()
const route = useRoute()

const confirmationEmail = ref(route?.query?.email || sessionStorage.getItem('confirmationEmail') || '')

const goToLogin = () => {
  router.push('/login')
}
</script>

<template>
  <div class="confirmation-container">
    <div class="confirmation-card">
      <div class="confirmation-icon">
        <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="success-icon">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>

      <div class="confirmation-header">
        <h1>Check Your Email</h1>
        <p>We've sent a confirmation link to verify your email address</p>
      </div>

      <div class="confirmation-content">
        <div class="email-display" v-if="confirmationEmail">
          <p>Confirmation email sent to:</p>
          <p class="email-address">{{ confirmationEmail }}</p>
        </div>

        <div class="steps">
          <p class="steps-title">Here's what to do next:</p>
          <ol>
            <li>Check your email inbox (and spam folder)</li>
            <li>Click the confirmation link in the email</li>
            <li>You'll be ready to use Wisp!</li>
          </ol>
        </div>

        <p class="info-text">
          The confirmation link will expire in 24 hours. If you don't receive an email, 
          try checking your spam folder or registering again.
        </p>
      </div>

      <button @click="goToLogin" class="login-button">
        Go to Login
      </button>

      <div class="confirmation-footer">
        <p>Already confirmed? <RouterLink to="/login">Sign in</RouterLink></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.confirmation-container {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.confirmation-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 500px;
  padding: 40px;
  text-align: center;
}

.confirmation-icon {
  margin-bottom: 30px;
}

.success-icon {
  color: #28a745;
  animation: checkmark 0.6s ease-out;
}

@keyframes checkmark {
  0% {
    opacity: 0;
    transform: scale(0.5);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.confirmation-header {
  margin-bottom: 30px;
}

.confirmation-header h1 {
  margin: 0 0 10px 0;
  font-size: 28px;
  color: #333;
  font-weight: 700;
}

.confirmation-header p {
  margin: 0;
  color: #666;
  font-size: 16px;
}

.confirmation-content {
  text-align: left;
  margin-bottom: 30px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
}

.email-display {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.email-display p {
  margin: 0 0 8px 0;
  color: #666;
  font-size: 14px;
}

.email-address {
  font-weight: 600;
  color: #333;
  font-size: 16px;
}

.steps {
  margin-bottom: 20px;
}

.steps-title {
  margin: 0 0 12px 0;
  font-weight: 600;
  color: #333;
}

.steps ol {
  margin: 0;
  padding-left: 20px;
}

.steps li {
  margin-bottom: 8px;
  color: #555;
  line-height: 1.5;
}

.info-text {
  margin: 0;
  font-size: 13px;
  color: #888;
  line-height: 1.5;
  padding-top: 15px;
  border-top: 1px solid #e0e0e0;
}

.login-button {
  width: 100%;
  padding: 12px;
  margin-bottom: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.login-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

.login-button:active {
  transform: translateY(0);
}

.confirmation-footer {
  text-align: center;
}

.confirmation-footer p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.confirmation-footer a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.3s ease;
}

.confirmation-footer a:hover {
  color: #764ba2;
  text-decoration: underline;
}

@media (max-width: 480px) {
  .confirmation-card {
    padding: 30px;
  }

  .confirmation-header h1 {
    font-size: 24px;
  }

  .confirmation-header p {
    font-size: 14px;
  }
}
</style>
