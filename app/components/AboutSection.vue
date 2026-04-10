<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section id="about" class="section about-section">
    <FadeInSection>
      <div class="about-text">
        <span class="section-label">{{ t.about.label }}</span>
        <h2>{{ t.about.title }}</h2>

        <p v-for="paragraph in t.about.paragraphs" :key="paragraph">
          {{ paragraph }}
        </p>
      </div>
    </FadeInSection>

    <div class="about-boxes">
      <FadeInSection
          v-for="(box, index) in t.about.boxes"
          :key="box.title"
          :delay="index * 120"
      >
        <div class="card info-box">
          <strong>{{ box.title }}</strong>
          <p>{{ box.text }}</p>
        </div>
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

.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  align-items: start;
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

.about-text h2 {
  margin: 14px 0;
  font-size: clamp(30px, 5vw, 48px);
  line-height: 1.05;
}

.about-text p,
.info-box p {
  color: #b8b8b8;
  line-height: 1.7;
}

.about-boxes {
  display: grid;
  gap: 18px;
}

.card {
  border-radius: 22px;
  padding: 24px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
}

.info-box strong {
  display: block;
  margin-bottom: 10px;
}

@media (max-width: 1100px) {
  .about-section {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .section {
    padding: 68px 18px;
  }
}
</style>