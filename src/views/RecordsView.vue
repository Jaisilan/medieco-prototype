<template>
  <div class="app-shell records">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Medical Records</h2>
      <p class="subtitle">Your recent visits and prescriptions</p>

      <div class="record-card" v-for="record in records" :key="record.id">
        <div class="record-top">
          <div>
            <span>{{ record.date }}</span>
            <h3>{{ record.title }}</h3>
          </div>
          <strong>{{ record.status }}</strong>
        </div>

        <p>{{ record.summary }}</p>

        <div class="tags">
          <span v-for="tag in record.tags" :key="tag">{{ tag }}</span>
        </div>
      </div>

      <div class="ai-summary">
        <h3>AI Summary</h3>
        <p>
          You have had recurring fatigue and migraine-related visits.
          Medieco recommends monitoring sleep, hydration, and Vitamin D levels.
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const records = [
  {
    id: 1,
    date: '22 Sept 2026',
    title: 'General Consultation',
    status: 'Completed',
    summary: 'Mild fever and fatigue. Medication prescribed with 2-day follow-up advice.',
    tags: ['Fever', 'Fatigue', 'Medication'],
  },
  {
    id: 2,
    date: '10 Aug 2026',
    title: 'Migraine Review',
    status: 'Completed',
    summary: 'Tension migraine noted. Advised hydration, rest, and symptom monitoring.',
    tags: ['Migraine', 'Review'],
  },
  {
    id: 3,
    date: '15 July 2026',
    title: 'Blood Test Review',
    status: 'Completed',
    summary: 'Vitamin D level slightly low. Follow-up recommended in 8 weeks.',
    tags: ['Blood Test', 'Vitamin D'],
  },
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
  margin: 0;
}

.subtitle {
  color: #6b7280;
  margin-top: 5px;
}

.record-card,
.ai-summary {
  background: white;
  border-radius: 22px;
  padding: 16px;
  margin-top: 14px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.record-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.record-top span {
  color: #6b7280;
  font-size: 13px;
}

.record-top h3 {
  margin: 5px 0;
}

.record-top strong {
  color: #15803d;
  font-size: 13px;
}

.record-card p,
.ai-summary p {
  color: #4b5563;
  line-height: 1.5;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tags span {
  background: #eef6ff;
  color: #1f7ea6;
  padding: 6px 9px;
  border-radius: 999px;
  font-size: 12px;
}

.ai-summary {
  background: linear-gradient(135deg, #eef6ff, #f7fffb);
}
</style>