<template>
  <div class="app-shell notifications">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Notifications</h2>
      <p class="subtitle">Reminders, health alerts, and updates</p>

      <div class="notification-list">
        <div
          v-for="item in notifications"
          :key="item.id"
          class="notification-card"
          :class="item.type"
        >
          <div class="icon">{{ item.icon }}</div>
          <div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.message }}</p>
            <span>{{ item.time }}</span>
          </div>
        </div>
      </div>

      <button class="main-btn" @click="router.push('/booking')">
        Book Follow-Up
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const notifications = [
  {
    id: 1,
    icon: '📅',
    title: 'Appointment Reminder',
    message: 'Your clinic visit is scheduled for tomorrow at 10:30 AM.',
    time: 'Today',
    type: 'blue',
  },
  {
    id: 2,
    icon: '🌸',
    title: 'Period Box Renewal',
    message: 'Your Everyday Bloom Box is ready for next month’s cycle.',
    time: '2 hours ago',
    type: 'pink',
  },
  {
    id: 3,
    icon: '💊',
    title: 'Vitamin D Follow-Up',
    message: 'A follow-up screening is recommended based on your previous record.',
    time: 'Yesterday',
    type: 'green',
  },
  {
    id: 4,
    icon: '🏢',
    title: 'Corporate Benefit Available',
    message: 'Your company coverage still has RM170 remaining this month.',
    time: '2 days ago',
    type: 'orange',
  },
]
</script>

<style scoped>
.notifications {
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

.notification-list {
  display: grid;
  gap: 12px;
  margin-top: 18px;
}

.notification-card {
  background: white;
  border-radius: 22px;
  padding: 14px;
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 12px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.icon {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-size: 23px;
}

.blue .icon {
  background: #eff6ff;
}

.pink .icon {
  background: #fff1f2;
}

.green .icon {
  background: #ecfdf5;
}

.orange .icon {
  background: #fff7ed;
}

.notification-card h3 {
  margin: 0;
  font-size: 16px;
}

.notification-card p {
  margin: 6px 0;
  color: #4b5563;
  line-height: 1.4;
  font-size: 14px;
}

.notification-card span {
  color: #6b7280;
  font-size: 12px;
}

.main-btn {
  width: 100%;
  margin-top: 18px;
  padding: 15px;
  border: none;
  border-radius: 999px;
  background: #1fb6a6;
  color: white;
  font-weight: 800;
}
</style>