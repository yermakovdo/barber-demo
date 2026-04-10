<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section id="prices" class="section">
    <FadeInSection>
      <div class="section-head">
        <span class="section-label">{{ t.prices.label }}</span>
        <h2>{{ t.prices.title }}</h2>
      </div>
    </FadeInSection>

    <div class="prices-grid">
      <FadeInSection
          v-for="(card, index) in t.prices.cards"
          :key="card.title"
          :delay="index * 120"
      >
        <div class="price-card" :class="{ featured: card.featured }">
          <div class="price-top">
            <span v-if="card.featured" class="price-tag">
              {{ t.prices.featuredTag }}
            </span>
            <h3>{{ card.title }}</h3>
            <div class="price">{{ card.price }}</div>
          </div>

          <ul>
            <li v-for="feature in card.features" :key="feature">
              {{ feature }}
            </li>
          </ul>

          <a href="#contact" class="btn" :class="card.featured ? 'btn-primary' : 'btn-secondary'">
            {{ card.button }}
          </a>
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

.section-head {
  max-width: 720px;
  margin-bottom: 34px;
}

.section-label,
.price-tag {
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

.prices-grid {
  display: grid;
  grid-template-columns: 1.15fr 1fr 1fr;
  gap: 22px;
}

.price-card {
  border-radius: 24px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
}

.price-card.featured {
  border-color: rgba(212, 175, 55, 0.35);
  background: linear-gradient(
      180deg,
      rgba(212, 175, 55, 0.12),
      rgba(255, 255, 255, 0.04)
  );
}

.price-top {
  margin-bottom: 20px;
}

.price-card h3 {
  margin: 10px 0 0;
  font-size: 24px;
}

.price {
  margin-top: 10px;
  font-size: 34px;
  font-weight: 800;
}

.price-card ul {
  margin: 0 0 24px;
  padding-left: 18px;
  color: #cfcfcf;
  line-height: 1.8;
}

.btn {
  width: 100%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.btn:hover {
  transform: translateY(-1px);
}

.btn-primary {
  background: linear-gradient(135deg, #d4af37, #f1d487);
  color: #111;
}

.btn-secondary {
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #f2f2f2;
  background: rgba(255, 255, 255, 0.04);
}

@media (max-width: 1100px) {
  .prices-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .section {
    padding: 68px 18px;
  }
}
</style>