<template>
  <div class="app-shell period">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Everyday Bloom</h2>
      <p class="subtitle">Period Care Box</p>

      <div class="hero-card">
        <div>
          <span class="label">Monthly Plan</span>
          <h3>RM29</h3>
          <p>Save RM36 from market price</p>
        </div>
        <div class="badge">Best Starter</div>
      </div>

      <h3 class="section-title">Customize Your Box</h3>

      <div class="product-grid">
        <div
          v-for="item in items"
          :key="item.id"
          class="product-card"
        >
          <div>
            <h4>{{ item.name }}</h4>
            <p>RM{{ item.price.toFixed(2) }}</p>
          </div>

          <div class="qty">
            <button @click="decrease(item)">−</button>
            <span>{{ item.qty }}</span>
            <button @click="increase(item)">+</button>
          </div>
        </div>
      </div>

      <div class="summary">
        <div>
          <span>Market Total</span>
          <strong>RM{{ marketTotal.toFixed(2) }}</strong>
        </div>
        <div>
          <span>Medieco Total</span>
          <strong>RM{{ mediecoTotal.toFixed(2) }}</strong>
        </div>
        <div class="save">
          <span>You Save</span>
          <strong>RM{{ savings.toFixed(2) }}</strong>
        </div>
      </div>

      <button class="main-btn" @click="router.push('/confirm')">
        Subscribe & Continue
      </button>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const items = reactive([
  { id: 1, name: 'Blood Day Pads', price: 12.5, qty: 1 },
  { id: 2, name: 'MenstruHeat Patch', price: 8.5, qty: 1 },
  { id: 3, name: 'Daily Protection Wipes', price: 5.5, qty: 1 },
  { id: 4, name: 'Breakfast Bar', price: 4.5, qty: 1 },
  { id: 5, name: 'Self-Care Mask', price: 6.5, qty: 0 },
])

const marketTotal = computed(() =>
  items.reduce((sum, item) => sum + item.price * item.qty, 0)
)

const mediecoTotal = computed(() => marketTotal.value * 0.78)

const savings = computed(() => marketTotal.value - mediecoTotal.value)

function increase(item) {
  item.qty++
}

function decrease(item) {
  if (item.qty > 0) item.qty--
}
</script>

<style scoped>
.content {
  padding: 20px;
  padding-bottom: 30px;
}

.back {
  border: none;
  background: transparent;
  font-size: 15px;
  margin-bottom: 10px;
}

h2 {
  margin: 5px 0 0;
  font-size: 30px;
  color: #7a2433;
}

.subtitle {
  margin-top: 4px;
  color: #7b5a61;
}

.hero-card {
  background: linear-gradient(135deg, #ffe8ee, #fff8f1);
  padding: 18px;
  border-radius: 22px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 8px 22px rgba(122, 36, 51, 0.12);
}

.label {
  font-size: 12px;
  color: #7b5a61;
}

.hero-card h3 {
  margin: 4px 0;
  font-size: 34px;
  color: #7a2433;
}

.hero-card p {
  margin: 0;
  font-size: 13px;
}

.badge {
  background: #7a2433;
  color: white;
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 12px;
}

.section-title {
  margin-top: 24px;
}

.product-grid {
  display: grid;
  gap: 12px;
}

.product-card {
  background: #fff;
  border: 1px solid #f0d5dc;
  border-radius: 18px;
  padding: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.product-card h4 {
  margin: 0;
}

.product-card p {
  margin: 4px 0 0;
  color: #7b5a61;
}

.qty {
  display: flex;
  align-items: center;
  gap: 10px;
}

.qty button {
  width: 30px;
  height: 30px;
  border: none;
  border-radius: 50%;
  background: #e8796b;
  color: white;
  font-size: 18px;
}

.summary {
  margin-top: 18px;
  background: #f8fafc;
  border-radius: 18px;
  padding: 16px;
  display: grid;
  gap: 10px;
}

.summary div {
  display: flex;
  justify-content: space-between;
}

.save strong {
  color: #15803d;
}

.main-btn {
  width: 100%;
  margin-top: 18px;
  padding: 15px;
  border: none;
  border-radius: 999px;
  background: #e8796b;
  color: white;
  font-weight: 700;
}
</style>