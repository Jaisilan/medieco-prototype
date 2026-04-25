<template>
  <div class="app-shell corporate">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Corporate Benefits</h2>
      <p class="subtitle">Your employee healthcare coverage in Medieco</p>

      <section class="company-card">
        <span class="pill">Linked Company</span>
        <h3>Apex Manufacturing Sdn Bhd</h3>
        <p>Employee ID: EMP-2048</p>
      </section>

      <section class="coverage-grid">
        <div class="coverage-card">
          <small>Consultation</small>
          <strong>Covered</strong>
          <span>Up to RM60 / visit</span>
        </div>

        <div class="coverage-card">
          <small>Medication</small>
          <strong>Partial</strong>
          <span>Up to RM40 / visit</span>
        </div>

        <div class="coverage-card">
          <small>Screening</small>
          <strong>Discounted</strong>
          <span>20% off packages</span>
        </div>

        <div class="coverage-card">
          <small>Monthly Limit</small>
          <strong>RM250</strong>
          <span>Remaining RM170</span>
        </div>
      </section>

      <section class="usage-card">
        <div class="section-head">
          <h3>This Month Usage</h3>
          <span>RM80 / RM250</span>
        </div>

        <div class="progress">
          <div></div>
        </div>

        <p>2 visits used this month under corporate coverage.</p>
      </section>

      <section class="visit-list">
        <h3>Recent Corporate Visits</h3>

        <div class="visit-item" v-for="visit in visits" :key="visit.date">
          <div>
            <strong>{{ visit.title }}</strong>
            <span>{{ visit.date }}</span>
          </div>
          <p>{{ visit.amount }}</p>
        </div>
      </section>

      <button class="main-btn" @click="router.push('/booking')">
        Book Under Corporate
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const visits = [
  { title: 'General Consultation', date: '12 Sept 2026', amount: 'RM45' },
  { title: 'Medication Coverage', date: '12 Sept 2026', amount: 'RM35' },
]
</script>

<style scoped>
.corporate {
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
}

h2 {
  margin: 0;
}

.subtitle {
  color: #6b7280;
  margin-top: 6px;
}

.company-card {
  margin-top: 16px;
  background: linear-gradient(135deg, #1f7ea6, #1fb6a6);
  color: white;
  border-radius: 26px;
  padding: 20px;
  box-shadow: 0 10px 26px rgba(31, 126, 166, 0.2);
}

.pill {
  display: inline-block;
  background: rgba(255,255,255,0.22);
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
}

.company-card h3 {
  margin: 14px 0 6px;
  font-size: 24px;
}

.company-card p {
  margin: 0;
  opacity: 0.85;
}

.coverage-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 16px;
}

.coverage-card,
.usage-card,
.visit-list {
  background: white;
  border-radius: 22px;
  padding: 16px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.coverage-card small {
  color: #6b7280;
}

.coverage-card strong {
  display: block;
  margin: 7px 0;
  font-size: 20px;
  color: #149385;
}

.coverage-card span {
  color: #6b7280;
  font-size: 13px;
}

.usage-card,
.visit-list {
  margin-top: 14px;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-head h3 {
  margin: 0;
}

.section-head span {
  font-weight: 800;
  color: #1f7ea6;
}

.progress {
  height: 10px;
  background: #e5e7eb;
  border-radius: 999px;
  margin-top: 14px;
  overflow: hidden;
}

.progress div {
  width: 32%;
  height: 100%;
  background: #1fb6a6;
}

.usage-card p {
  color: #6b7280;
}

.visit-list h3 {
  margin-top: 0;
}

.visit-item {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #eef2f7;
  padding: 12px 0;
}

.visit-item span {
  display: block;
  color: #6b7280;
  font-size: 13px;
  margin-top: 4px;
}

.visit-item p {
  margin: 0;
  font-weight: 800;
  color: #149385;
}

.main-btn {
  width: 100%;
  margin-top: 16px;
  border: none;
  background: #1f7ea6;
  color: white;
  padding: 15px;
  border-radius: 999px;
  font-weight: 800;
}
</style>