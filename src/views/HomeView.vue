<template>
  <div class="app-shell home">
    <div class="top-bg"></div>

    <div class="content">
      <header class="header">
        <div>
          <p class="hello">Good Morning</p>
          <h2>Sarah</h2>
        </div>
        <div class="logo">Medieco</div>
      </header>

      <section class="family-card">
        <div class="section-head">
          <h3>Family Circle</h3>
          <span>4 members</span>
        </div>

        <div class="family-row">
          <button
            v-for="member in family"
            :key="member.name"
            class="family"
            :class="{ active: selectedMember === member.name }"
            @click="selectedMember = member.name"
          >
            <div class="avatar">{{ member.initial }}</div>
            <span>{{ member.name }}</span>
          </button>
        </div>
      </section>

      <section class="booking-card">
        <div>
          <span class="pill">Active Booking</span>
          <h3>Clinic Visit</h3>
          <p>22 Sept • 10:30 AM</p>
        </div>
        <button @click="router.push('/booking')">Manage</button>
      </section>

      <section class="quick-grid">
        <button class="quick-card pink" @click="router.push('/period-box')">
          <span>🌸</span>
          <strong>Period Box</strong>
          <small>Care package</small>
        </button>

        <button class="quick-card blue" @click="router.push('/booking')">
          <span>📅</span>
          <strong>Book Visit</strong>
          <small>Check slots</small>
        </button>

        <button class="quick-card green" @click="router.push('/analytics')">
          <span>📊</span>
          <strong>Analytics</strong>
          <small>AI insights</small>
        </button>

        <button class="quick-card blue" @click="router.push('/records')">
          <span>📄</span>
          <strong>Records</strong>
          <small>Visit history</small>
        </button>

        <button class="quick-card orange" @click="router.push('/marketplace')">
          <span>🛍️</span>
          <strong>Marketplace</strong>
          <small>Packages</small>
        </button>

        <button class="quick-card purple" @click="router.push('/clinics')">
          <span>🏥</span>
          <strong>Clinics</strong>
          <small>Partner clinics</small>
        </button>

        <button class="quick-card purple" @click="router.push('/corporate')">
        <span>🏢</span>
        <strong>Corporate</strong>
        <small>Benefits</small>
        </button>

         <button class="quick-card green" @click="router.push('/notifications')">
      <span>🔔</span>
      <strong>Alerts</strong>
      <small>Reminders</small>
    </button>
      </section>

      <section class="snapshot">
        <div class="section-head">
          <h3>Health Snapshot</h3>
          <span>{{ selectedMember }}</span>
        </div>

        <div class="snapshot-grid">
          <div class="mini-card">
            <small>Blood Pressure</small>
            <strong>Normal</strong>
          </div>
          <div class="mini-card">
            <small>Vitamin D</small>
            <strong class="warn">Low</strong>
          </div>
          <div class="mini-card">
            <small>Health Score</small>
            <strong>85%</strong>
          </div>
        </div>
      </section>
    </div>

    <nav class="bottom-nav">
      <button class="active">Home</button>
      <button @click="router.push('/booking')">Booking</button>
      <button @click="router.push('/records')">Records</button>
      <button @click="router.push('/profile')">Profile</button>
    </nav>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selectedMember = ref('Sarah')

const family = [
  { name: 'Sarah', initial: 'S' },
  { name: 'Michael', initial: 'M' },
  { name: 'Lily', initial: 'L' },
  { name: 'Emma', initial: 'E' },
]
</script>

<style scoped>
.home {
  position: relative;
  background: #f6f8fb;
  padding-bottom: 82px;
}

.top-bg {
  position: absolute;
  inset: 0 0 auto 0;
  height: 210px;
  background: linear-gradient(135deg, #1fb6a6, #2f6bff);
  border-bottom-left-radius: 34px;
  border-bottom-right-radius: 34px;
}

.content {
  position: relative;
  padding: 22px 18px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  margin-bottom: 18px;
}

.hello {
  margin: 0;
  opacity: 0.85;
}

.header h2 {
  margin: 2px 0 0;
  font-size: 30px;
}

.logo {
  background: rgba(255, 255, 255, 0.2);
  padding: 9px 12px;
  border-radius: 999px;
  font-weight: 800;
}

.family-card,
.booking-card,
.snapshot {
  background: white;
  border-radius: 24px;
  padding: 16px;
  box-shadow: 0 10px 26px rgba(15, 23, 42, 0.08);
  margin-bottom: 16px;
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
  color: #6b7280;
  font-size: 13px;
}

.family-row {
  display: flex;
  gap: 12px;
  margin-top: 14px;
  overflow-x: auto;
}

.family {
  border: 0;
  background: transparent;
  text-align: center;
}

.avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: #eef2ff;
  display: grid;
  place-items: center;
  font-weight: 800;
  color: #2f6bff;
  margin-bottom: 6px;
}

.family.active .avatar {
  background: #d1fae5;
  color: #149385;
  border: 3px solid #1fb6a6;
}

.booking-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.pill {
  display: inline-block;
  background: #e0f2fe;
  color: #0369a1;
  font-size: 12px;
  padding: 5px 9px;
  border-radius: 999px;
}

.booking-card h3 {
  margin: 8px 0 4px;
}

.booking-card p {
  margin: 0;
  color: #6b7280;
}

.booking-card button {
  border: 0;
  background: #1fb6a6;
  color: white;
  border-radius: 999px;
  padding: 10px 14px;
  font-weight: 700;
}

.quick-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 16px;
}

.quick-card {
  border: 0;
  border-radius: 22px;
  padding: 16px;
  text-align: left;
  min-height: 118px;
  box-shadow: 0 8px 20px rgba(15, 23, 42, 0.06);
}

.quick-card span {
  font-size: 24px;
}

.quick-card strong {
  display: block;
  margin-top: 10px;
  font-size: 16px;
}

.quick-card small {
  color: #6b7280;
}

.pink {
  background: #fff1f2;
}

.blue {
  background: #eff6ff;
}

.green {
  background: #ecfdf5;
}

.orange {
  background: #fff7ed;
}

.purple {
  background: #f5f3ff;
}

.snapshot-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
  margin-top: 14px;
}

.mini-card {
  background: #f8fafc;
  border-radius: 18px;
  padding: 12px;
}

.mini-card small {
  color: #6b7280;
}

.mini-card strong {
  display: block;
  margin-top: 5px;
}

.warn {
  color: #dc2626;
}

.bottom-nav {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  max-width: 430px;
  margin: 0 auto;
  height: 70px;
  background: white;
  border-top: 1px solid #e5e7eb;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
}

.bottom-nav button {
  border: 0;
  background: transparent;
  color: #6b7280;
  font-weight: 700;
}

.bottom-nav .active {
  color: #1fb6a6;
}
</style>