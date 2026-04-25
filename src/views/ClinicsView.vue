<template>
  <div class="app-shell clinics">
    <div class="content">
      <button class="back" @click="router.push('/home')">← Back</button>

      <h2>Partner Clinics</h2>
      <p class="subtitle">Choose a clinic for your visit or package redemption</p>

      <section class="map-card">
        <div class="map-pin">📍</div>
        <div>
          <strong>Nearby clinics available</strong>
          <p>Showing clinics within your area</p>
        </div>
      </section>

      <div class="clinic-list">
        <div
          v-for="clinic in clinics"
          :key="clinic.name"
          class="clinic-card"
          :class="{ primary: clinic.featured }"
        >
          <div class="clinic-top">
            <div>
              <span v-if="clinic.featured" class="pill">Main Partner</span>
              <h3>{{ clinic.name }}</h3>
              <p>{{ clinic.address }}</p>
            </div>
            <div class="rating">⭐ {{ clinic.rating }}</div>
          </div>

          <div class="clinic-meta">
            <span>{{ clinic.distance }}</span>
            <span>{{ clinic.open }}</span>
          </div>

          <div class="services">
            <span v-for="service in clinic.services" :key="service">
              {{ service }}
            </span>
          </div>

          <button @click="router.push('/booking')">
            Select Clinic
          </button>
        </div>
      </div>

      <section class="partner-note">
        <h3>For Clinics</h3>
        <p>
          Medieco can onboard other clinics into the same booking,
          patient engagement, and corporate panel ecosystem.
        </p>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const clinics = [
  {
    name: 'Shalu Clinic',
    address: 'Taman Residential Area, Johor',
    rating: '4.9',
    distance: '1.2 km away',
    open: 'Open today',
    featured: true,
    services: ['GP', 'Women Care', 'Screening'],
  },
  {
    name: 'Klinik Medieco Partner A',
    address: 'Nearby Commercial Area',
    rating: '4.7',
    distance: '2.8 km away',
    open: 'Open today',
    featured: false,
    services: ['GP', 'Blood Test'],
  },
  {
    name: 'Klinik Medieco Partner B',
    address: 'Industrial Zone Clinic',
    rating: '4.6',
    distance: '4.3 km away',
    open: 'Open until 9PM',
    featured: false,
    services: ['Corporate', 'Panel', 'Screening'],
  },
]
</script>

<style scoped>
.clinics {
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

.map-card {
  margin-top: 16px;
  background: linear-gradient(135deg, #e0f2fe, #ecfdf5);
  border-radius: 24px;
  padding: 16px;
  display: flex;
  gap: 14px;
  align-items: center;
}

.map-pin {
  width: 50px;
  height: 50px;
  border-radius: 18px;
  background: white;
  display: grid;
  place-items: center;
  font-size: 24px;
}

.map-card p {
  margin: 5px 0 0;
  color: #6b7280;
}

.clinic-list {
  display: grid;
  gap: 14px;
  margin-top: 16px;
}

.clinic-card {
  background: white;
  border-radius: 24px;
  padding: 16px;
  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.08);
}

.clinic-card.primary {
  border: 2px solid #1fb6a6;
}

.clinic-top {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.pill {
  display: inline-block;
  background: #1fb6a6;
  color: white;
  padding: 5px 9px;
  border-radius: 999px;
  font-size: 12px;
  margin-bottom: 8px;
}

.clinic-card h3 {
  margin: 0;
}

.clinic-card p {
  margin: 6px 0 0;
  color: #6b7280;
  font-size: 13px;
}

.rating {
  white-space: nowrap;
  font-weight: 800;
}

.clinic-meta {
  display: flex;
  justify-content: space-between;
  margin-top: 14px;
  color: #475569;
  font-size: 13px;
}

.services {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 14px;
}

.services span {
  background: #f1f5f9;
  color: #475569;
  padding: 6px 9px;
  border-radius: 999px;
  font-size: 12px;
}

.clinic-card button {
  width: 100%;
  margin-top: 16px;
  border: none;
  background: #1f7ea6;
  color: white;
  padding: 13px;
  border-radius: 999px;
  font-weight: 800;
}

.partner-note {
  margin-top: 16px;
  background: #fff7ed;
  border-radius: 24px;
  padding: 16px;
}

.partner-note h3 {
  margin-top: 0;
}

.partner-note p {
  color: #6b7280;
  line-height: 1.5;
}
</style>