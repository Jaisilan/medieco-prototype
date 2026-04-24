<template>
  <div class="app-shell analytics">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>My Health Analytics</h2>

      <div class="chart-card">
        <h3>Common Health Patterns</h3>
        <p>V-Clinic Visit Frequency + Symptom Trend</p>

        <div class="fake-chart">
          <div class="line blue"></div>
          <div class="line green"></div>
          <div class="dot d1"></div>
          <div class="dot d2"></div>
          <div class="dot d3"></div>
        </div>

        <div class="months">
          <span>Oct</span>
          <span>Nov</span>
          <span>Dec</span>
          <span>Jan</span>
          <span>Feb</span>
          <span>Mar</span>
        </div>
      </div>

      <div class="summary-grid">
        <div class="mini-card">
          <span>Most Common Issue</span>
          <strong>Tension Migraines</strong>
        </div>

        <div class="mini-card">
          <span>Primary Symptom</span>
          <strong>Persistent Fatigue</strong>
        </div>
      </div>

      <h3>Key Medical Metrics</h3>

      <div class="metric-grid">
        <div class="metric-card">
          <span>Cholesterol</span>
          <strong>Borderline</strong>
          <div class="bar">
            <div style="width: 68%"></div>
          </div>
        </div>

        <div class="metric-card">
          <span>Vitamin D</span>
          <strong>Low</strong>
          <div class="bar">
            <div style="width: 42%"></div>
          </div>
        </div>

        <div class="metric-card">
          <span>Blood Pressure</span>
          <strong>Good</strong>
          <div class="bar">
            <div style="width: 82%"></div>
          </div>
        </div>

        <div class="metric-card">
          <span>Health Score</span>
          <strong>85</strong>
          <div class="bar">
            <div style="width: 85%"></div>
          </div>
        </div>
      </div>

      <div class="ai-card">
        <div class="ai-head">
          <span>AI</span>
          <h3>Health Precautions & Advice</h3>
        </div>

        <p>
          Based on recent fatigue patterns and low Vitamin D indicators,
          Medieco recommends a follow-up consultation and basic screening.
        </p>

        <ol>
          <li>Increase sunlight exposure safely.</li>
          <li>Review nutrition and hydration habits.</li>
          <li>Book a follow-up if fatigue continues.</li>
        </ol>

        <small>*AI insights are supportive and do not replace medical advice.</small>
      </div>

      <button class="main-btn" @click="router.push('/booking')">
        Share Full Analysis with Physician
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
</script>

<style scoped>
.content {
  padding: 20px;
  padding-bottom: 32px;
}

.back {
  border: none;
  background: transparent;
  margin-bottom: 10px;
}

h2 {
  margin: 0 0 16px;
}

.chart-card,
.mini-card,
.metric-card,
.ai-card {
  background: white;
  border-radius: 22px;
  padding: 16px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.chart-card h3,
.ai-card h3 {
  margin: 0;
}

.chart-card p {
  color: #6b7280;
  margin-top: 4px;
}

.fake-chart {
  height: 150px;
  position: relative;
  margin-top: 12px;
  background:
    linear-gradient(to top, #e5e7eb 1px, transparent 1px);
  background-size: 100% 36px;
  overflow: hidden;
  border-radius: 16px;
}

.line {
  position: absolute;
  width: 88%;
  height: 4px;
  left: 6%;
  border-radius: 99px;
  transform-origin: left center;
}

.blue {
  background: #1f7ea6;
  top: 76px;
  transform: rotate(-10deg);
}

.green {
  background: #6ba77a;
  top: 96px;
  transform: rotate(-18deg);
}

.dot {
  width: 13px;
  height: 13px;
  background: #1f7ea6;
  border-radius: 50%;
  position: absolute;
}

.d1 {
  left: 22%;
  top: 63px;
}

.d2 {
  left: 48%;
  top: 86px;
}

.d3 {
  right: 17%;
  top: 45px;
}

.months {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #6b7280;
  margin-top: 8px;
}

.summary-grid,
.metric-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 14px;
}

.mini-card span,
.metric-card span {
  display: block;
  color: #6b7280;
  font-size: 12px;
}

.mini-card strong,
.metric-card strong {
  display: block;
  margin-top: 6px;
}

.metric-grid {
  margin-bottom: 16px;
}

.bar {
  height: 8px;
  background: #e5e7eb;
  border-radius: 999px;
  margin-top: 12px;
  overflow: hidden;
}

.bar div {
  height: 100%;
  background: #1fb6a6;
  border-radius: 999px;
}

.ai-card {
  background: linear-gradient(135deg, #eef6ff, #f7fffb);
}

.ai-head {
  display: flex;
  gap: 10px;
  align-items: center;
}

.ai-head span {
  background: #1f7ea6;
  color: white;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  font-weight: 700;
}

.ai-card p,
.ai-card li,
.ai-card small {
  color: #374151;
  line-height: 1.5;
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
</style>