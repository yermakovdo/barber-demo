<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section id="reviews" class="section">
    <FadeInSection>
      <div class="section-head">
        <span class="section-label">{{ t.reviews.label }}</span>
        <h2>{{ t.reviews.title }}</h2>
      </div>
    </FadeInSection>

    <div class="reviews-grid">
      <FadeInSection
          v-for="(item, index) in t.reviews.items"
          :key="item.author"
          :delay="index * 120"
      >
        <article class="card review-card">
          <p>{{ item.text }}</p>
          <strong>— {{ item.author }}</strong>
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

.reviews-grid {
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

.review-card p {
  color: #b8b8b8;
  line-height: 1.7;
  margin-top: 0;
}

@media (max-width: 1100px) {
  .reviews-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .section {
    padding: 68px 18px;
  }
}
</style>