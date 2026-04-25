<template>
  <div class="app-shell profile">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <section class="profile-hero">
        <div class="avatar-main">S</div>
        <h2>Sarah Williams</h2>
        <p>Primary Account Holder</p>
      </section>

      <section class="card">
        <h3>Personal Details</h3>

        <div class="detail-row">
          <span>IC / Passport</span>
          <strong>900101-10-XXXX</strong>
        </div>

        <div class="detail-row">
          <span>Phone</span>
          <strong>+60 12-345 6789</strong>
        </div>

        <div class="detail-row">
          <span>Emergency Contact</span>
          <strong>Michael</strong>
        </div>
      </section>

      <section class="card">
        <div class="section-head">
          <h3>Family Members</h3>
          <button>+ Add</button>
        </div>

        <div class="family-list">
          <div class="family-item" v-for="member in family" :key="member.name">
            <div class="mini-avatar">{{ member.initial }}</div>
            <div>
              <strong>{{ member.name }}</strong>
              <span>{{ member.relation }}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="card">
        <h3>Medieco Account</h3>

        <div class="detail-row">
          <span>Plan</span>
          <strong>Free Member</strong>
        </div>

        <div class="detail-row">
          <span>Linked Clinic</span>
          <strong>Shalu Clinic</strong>
        </div>

        <div class="detail-row">
          <span>Corporate</span>
          <strong>Not Linked</strong>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const family = [
  { name: 'Michael', relation: 'Spouse', initial: 'M' },
  { name: 'Lily', relation: 'Daughter', initial: 'L' },
  { name: 'Emma', relation: 'Daughter', initial: 'E' },
]
</script>

<style scoped>
.content {
  padding: 20px;
}

.back {
  border: none;
  background: transparent;
  margin-bottom: 10px;
}

.profile-hero {
  text-align: center;
  background: linear-gradient(135deg, #1fb6a6, #2f6bff);
  color: white;
  border-radius: 28px;
  padding: 28px 16px;
  margin-bottom: 16px;
}

.avatar-main {
  width: 82px;
  height: 82px;
  border-radius: 50%;
  background: rgba(255,255,255,0.25);
  display: grid;
  place-items: center;
  margin: 0 auto 12px;
  font-size: 36px;
  font-weight: 800;
}

.profile-hero h2 {
  margin: 0;
}

.profile-hero p {
  margin: 6px 0 0;
  opacity: 0.85;
}

.card {
  background: white;
  border-radius: 22px;
  padding: 16px;
  margin-bottom: 14px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.card h3 {
  margin-top: 0;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid #eef2f7;
  padding: 12px 0;
}

.detail-row span {
  color: #6b7280;
}

.detail-row strong {
  text-align: right;
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.section-head h3 {
  margin: 0;
}

.section-head button {
  border: none;
  background: #1fb6a6;
  color: white;
  border-radius: 999px;
  padding: 8px 12px;
  font-weight: 700;
}

.family-list {
  margin-top: 14px;
  display: grid;
  gap: 12px;
}

.family-item {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #f8fafc;
  padding: 12px;
  border-radius: 18px;
}

.mini-avatar {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #d1fae5;
  color: #149385;
  display: grid;
  place-items: center;
  font-weight: 800;
}

.family-item span {
  display: block;
  color: #6b7280;
  font-size: 13px;
}
</style>