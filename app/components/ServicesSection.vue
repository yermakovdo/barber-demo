<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section id="services" class="section">
    <FadeInSection>
      <div class="section-head">
        <span class="section-label">{{ t.services.label }}</span>
        <h2>{{ t.services.title }}</h2>
        <p>{{ t.services.text }}</p>
      </div>
    </FadeInSection>

    <div class="services-grid">
      <FadeInSection
          v-for="(item, index) in t.services.items"
          :key="item.title"
          :delay="index * 120"
      >
        <article class="card service-card">
          <div class="service-icon">{{ item.icon }}</div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </FadeInSection>
    </div>
  </section>
</template>

<style scoped>
.section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 88px 24px;
}

.section-head {
  max-width: 720px;
  margin-bottom: 34px;
}

.section-label {
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(212, 175, 55, 0.12);
  color: #f0cd6a;
  border: 1px solid rgba(212, 175, 55, 0.25);
  font-size: 14px;
}

.section-head h2 {
  margin: 14px 0;
  font-size: clamp(30px, 5vw, 48px);
  line-height: 1.05;
}

.section-head p,
.service-card p {
  color: #b8b8b8;
  line-height: 1.7;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.card {
  border-radius: 22px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
}

.service-icon {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: rgba(212, 175, 55, 0.12);
  color: #f0cd6a;
  font-size: 24px;
  margin-bottom: 18px;
}

.service-card h3 {
  margin: 0 0 10px;
  font-size: 24px;
}

@media (max-width: 1100px) {
  .services-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .section {
    padding: 68px 18px;
  }
}
</style>