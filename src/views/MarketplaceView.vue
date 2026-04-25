<template>
  <div class="app-shell marketplace">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Medieco Marketplace</h2>
      <p class="subtitle">Health packages, wellness boxes, and clinic offers</p>

      <section class="featured" @click="router.push('/period-box')">
        <span class="pill">Featured</span>
        <h3>Everyday Bloom Box</h3>
        <p>Monthly women’s wellness care package</p>
        <strong>From RM29/month →</strong>
      </section>

      <div class="category-row">
        <button class="active">All</button>
        <button>Women</button>
        <button>Screening</button>
        <button>Family</button>
      </div>

      <div class="product-list">
        <div
          v-for="item in products"
          :key="item.name"
          class="product-card"
          @click="goProduct(item)"
        >
          <div class="icon">{{ item.icon }}</div>

          <div class="product-info">
            <h3>{{ item.name }}</h3>
            <p>{{ item.desc }}</p>
            <strong>{{ item.price }}</strong>
          </div>

          <span class="arrow">→</span>
        </div>
      </div>

      <section class="campaign-card">
        <div>
          <span>Limited Campaign</span>
          <h3>Free Basic Checkup</h3>
          <p>20 slots every Saturday for nearby residents.</p>
        </div>
        <button @click.stop="router.push('/booking')">Book</button>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const products = [
  {
    icon: '🌸',
    name: 'Period Care Box',
    desc: 'Pads, heat patch, wellness essentials',
    price: 'RM29/month',
    type: 'period',
  },
  {
    icon: '🩺',
    name: 'Basic Health Screening',
    desc: 'BP, glucose, BMI and consultation',
    price: 'RM39',
  },
  {
    icon: '💊',
    name: 'Vitamin D Review',
    desc: 'Screening and follow-up advice',
    price: 'RM49',
  },
  {
    icon: '👨‍👩‍👧',
    name: 'Family Wellness Plan',
    desc: 'Monthly health support for families',
    price: 'RM89/month',
  },
]

function goProduct(item) {
  if (item.type === 'period') {
    router.push('/period-box')
  }
}
</script>

<style scoped>
.marketplace {
  background: #f6f8fb;
  min-height: 100vh;
}

.content {
  padding: 20px;
  padding-bottom: 30px;
}

.back {
  border: none;
  background: transparent;
  margin-bottom: 10px;
  color: #1f2937;
}

h2 {
  margin: 0;
  color: #1f2937;
}

.subtitle {
  color: #6b7280;
  margin-top: 6px;
}

.featured {
  margin-top: 16px;
  border-radius: 26px;
  padding: 20px;
  background: linear-gradient(135deg, #fff1f2, #fff7ed);
  box-shadow: 0 10px 26px rgba(122, 36, 51, 0.1);
  cursor: pointer;
}

.pill {
  background: #7a2433;
  color: white;
  border-radius: 999px;
  padding: 6px 10px;
  font-size: 12px;
}

.featured h3 {
  margin: 14px 0 4px;
  color: #7a2433;
  font-size: 24px;
}

.featured p {
  color: #7b5a61;
}

.featured strong {
  color: #7a2433;
}

.category-row {
  display: flex;
  gap: 8px;
  margin: 18px 0;
  overflow-x: auto;
}

.category-row button {
  border: none;
  background: #f1f5f9;
  border-radius: 999px;
  padding: 9px 13px;
  color: #475569;
  font-weight: 700;
}

.category-row .active {
  background: #1fb6a6;
  color: white;
}

.product-list {
  display: grid;
  gap: 12px;
}

.product-card {
  background: white;
  border-radius: 22px;
  padding: 14px;
  display: grid;
  grid-template-columns: 48px 1fr 20px;
  align-items: center;
  gap: 12px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
  cursor: pointer;
}

.icon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: #f8fafc;
  display: grid;
  place-items: center;
  font-size: 24px;
}

.product-info h3 {
  margin: 0;
  font-size: 16px;
}

.product-info p {
  margin: 4px 0;
  color: #6b7280;
  font-size: 13px;
}

.product-info strong {
  color: #149385;
}

.arrow {
  font-size: 20px;
  color: #94a3b8;
}

.campaign-card {
  margin-top: 16px;
  background: linear-gradient(135deg, #eef6ff, #f7fffb);
  border-radius: 24px;
  padding: 16px;
  display: flex;
  gap: 12px;
  justify-content: space-between;
  align-items: center;
}

.campaign-card span {
  color: #1f7ea6;
  font-size: 12px;
  font-weight: 800;
}

.campaign-card h3 {
  margin: 5px 0;
}

.campaign-card p {
  margin: 0;
  color: #6b7280;
  font-size: 13px;
}

.campaign-card button {
  border: none;
  background: #1f7ea6;
  color: white;
  border-radius: 999px;
  padding: 10px 14px;
  font-weight: 700;
}
</style>