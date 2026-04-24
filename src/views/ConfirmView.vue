<template>
  <div class="app-shell confirm">
    <div class="content">
      <div class="success-badge">✓</div>

      <h2>Your Period Box is Confirmed!</h2>
      <p class="subtext">
        Collection: Saturday, Nov 2, 10:00 AM at Clinic
      </p>

      <div class="saving-card">
        <p>12-Month Plan: Total Savings</p>

        <div class="saving-row">
          <div>
            <span>Market Total</span>
            <strong class="strike">RM525.60</strong>
          </div>

          <div>
            <span>Medieco Total</span>
            <strong>RM381.60</strong>
          </div>
        </div>

        <h3>You Saved: RM144.00</h3>
      </div>

      <div class="items-card">
        <h4>Confirmed Box Includes</h4>
        <p>
          Blood Day Pads, MenstruHeat Patch, Daily Protection Wipes,
          Breakfast Bar, Self-Care Mask and wellness essentials.
        </p>
      </div>

      <div class="plan-card">
        <div>
          <span>Monthly Price</span>
          <strong>RM31.80</strong>
        </div>
        <div>
          <span>Monthly Save</span>
          <strong class="green">RM11.80</strong>
        </div>
      </div>

      <button class="main-btn" @click="router.push('/home')">
        Back to Home
      </button>

      <button class="link-btn">
        Share Confirmation
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped>
.confirm {
  background: linear-gradient(180deg, #eefaf6, #fff8f4);
}

.content {
  padding: 24px 20px;
  text-align: center;
}

.success-badge {
  width: 105px;
  height: 105px;
  border-radius: 50%;
  margin: 20px auto;
  background: linear-gradient(135deg, #9fd8b2, #3da66b);
  color: white;
  font-size: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 25px rgba(61, 166, 107, 0.25);
}

h2 {
  margin: 10px 0;
  font-size: 26px;
  color: #1f2937;
}

.subtext {
  color: #6b7280;
  margin-bottom: 20px;
}

.saving-card,
.items-card,
.plan-card {
  background: white;
  border-radius: 22px;
  padding: 16px;
  margin-bottom: 14px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
  text-align: left;
}

.saving-card p {
  margin: 0 0 12px;
  font-weight: 700;
  text-align: center;
}

.saving-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.saving-row div {
  background: #f8fafc;
  padding: 12px;
  border-radius: 16px;
}

span {
  display: block;
  color: #6b7280;
  font-size: 13px;
}

strong {
  font-size: 20px;
  color: #166534;
}

.strike {
  text-decoration: line-through;
  color: #991b1b;
}

.saving-card h3 {
  color: #15803d;
  text-align: center;
  margin-bottom: 0;
}

.items-card h4 {
  margin-top: 0;
}

.items-card p {
  color: #4b5563;
  line-height: 1.5;
}

.plan-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  text-align: center;
}

.green {
  color: #15803d;
}

.main-btn {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 999px;
  background: #6ba77a;
  color: white;
  font-weight: 700;
  margin-top: 10px;
}

.link-btn {
  background: transparent;
  border: none;
  color: #6b7280;
  margin-top: 12px;
}
</style>