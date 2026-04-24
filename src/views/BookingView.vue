<template>
  <div class="app-shell booking">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Weekly Free Checkup Booking</h2>

      <div class="event-card">
        <h3>This Week’s Free Checkup</h3>
        <p>Saturday, Oct 26 • 10:00 AM at City Clinic</p>
        <div class="slots">
          <span>Slots Available</span>
          <strong>15 / 20</strong>
        </div>
      </div>

      <h3>Select Family Member</h3>

      <div class="family-row">
        <button
          v-for="member in family"
          :key="member"
          class="family"
          :class="{ active: selectedMember === member }"
          @click="selectedMember = member"
        >
          <div class="avatar">{{ member.charAt(0) }}</div>
          <span>{{ member }}</span>
        </button>
      </div>

      <h3>Select Timeslot</h3>

      <div class="slot-grid">
        <button
          v-for="slot in slots"
          :key="slot.time"
          class="slot"
          :class="{ selected: selectedSlot === slot.time, full: slot.full }"
          :disabled="slot.full"
          @click="selectedSlot = slot.time"
        >
          {{ slot.full ? 'FULL' : slot.time }}
        </button>
      </div>

      <div class="review">
        <strong>Review your selection:</strong>
        <p>Member: {{ selectedMember }}</p>
        <p>Time: {{ selectedSlot || 'Not selected' }}</p>
      </div>

      <button
        class="main-btn"
        :disabled="!selectedSlot"
        @click="router.push('/confirm')"
      >
        Confirm Booking
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const family = ['Sarah', 'Michael', 'Lily', 'Emma']
const selectedMember = ref('Sarah')
const selectedSlot = ref('10:00 AM')

const slots = [
  { time: '9:00 AM', full: false },
  { time: '9:30 AM', full: true },
  { time: '10:00 AM', full: false },
  { time: '10:30 AM', full: true },
  { time: '11:00 AM', full: false },
  { time: '11:30 AM', full: true },
  { time: '12:00 PM', full: false },
  { time: '1:00 PM', full: false },
  { time: '2:00 PM', full: false },
  { time: '3:00 PM', full: true },
  { time: '4:00 PM', full: false },
  { time: '5:00 PM', full: true },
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

h2 {
  margin: 0 0 16px;
}

.event-card {
  background: #eef6fb;
  border-radius: 22px;
  padding: 16px;
  margin-bottom: 18px;
}

.event-card h3 {
  margin: 0;
}

.event-card p {
  color: #4b5563;
}

.slots {
  display: flex;
  justify-content: space-between;
  border-top: 1px solid #dbeafe;
  padding-top: 12px;
}

.family-row {
  display: flex;
  gap: 12px;
  overflow-x: auto;
  margin-bottom: 20px;
}

.family {
  border: none;
  background: transparent;
  text-align: center;
  color: #374151;
}

.avatar {
  width: 54px;
  height: 54px;
  border-radius: 50%;
  background: #e5e7eb;
  display: grid;
  place-items: center;
  margin-bottom: 6px;
  font-weight: 700;
}

.family.active .avatar {
  background: #d1fae5;
  border: 3px solid #1fb6a6;
}

.slot-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 11px;
}

.slot {
  padding: 13px 6px;
  border: none;
  border-radius: 14px;
  background: #f8fafc;
  color: #0f4c5c;
  box-shadow: 0 5px 12px rgba(15, 23, 42, 0.08);
}

.slot.selected {
  background: #1f7ea6;
  color: white;
}

.slot.full {
  background: #e5e7eb;
  color: #9ca3af;
}

.review {
  margin-top: 20px;
  background: #fff7ed;
  padding: 14px;
  border-radius: 16px;
}

.review p {
  margin: 6px 0;
}

.main-btn {
  width: 100%;
  margin-top: 16px;
  padding: 15px;
  border: none;
  border-radius: 999px;
  background: #1f7ea6;
  color: white;
  font-weight: 700;
}

.main-btn:disabled {
  opacity: 0.5;
}
</style>