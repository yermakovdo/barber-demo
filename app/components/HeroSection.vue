<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section class="section hero">
    <FadeInSection>
      <div class="hero-content">
        <span class="badge">{{ t.hero.badge }}</span>

        <h1>
          {{ t.hero.title1 }}<br />
          {{ t.hero.title2 }}<br />
          {{ t.hero.title3 }}
        </h1>

        <p class="hero-text">
          {{ t.hero.text }}
        </p>

        <div class="hero-actions">
          <a href="#contact" class="btn btn-primary">{{ t.hero.primary }}</a>
          <a href="#prices" class="btn btn-secondary">{{ t.hero.secondary }}</a>
        </div>

        <div class="hero-stats">
          <div
              v-for="stat in t.hero.stats"
              :key="stat.label"
              class="stat-card"
          >
            <strong>{{ stat.value }}</strong>
            <span>{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </FadeInSection>

    <FadeInSection :delay="150">
      <div class="hero-visual">
        <div class="hero-image-card">
          <img
              class="hero-image"
              src="/images/hero-barber.jpg"
              :alt="t.hero.imageAlt"
              @error="(e) => ((e.target as HTMLImageElement).style.display = 'none')"
          />
          <div class="image-placeholder">
            {{ t.hero.imagePlaceholder }}
          </div>
        </div>

        <div class="floating-card">
          <span>{{ t.hero.openNow }}</span>
          <strong>{{ t.hero.openHours }}</strong>
        </div>
      </div>
    </FadeInSection>
  </section>
</template>

<style scoped>
.section {
  max-width: 1200px;
  margin: 0 auto;
  padding: 88px 24px;
}

.hero {
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  align-items: center;
  gap: 40px;
  min-height: calc(100vh - 85px);
  padding-top: 40px;
}

.badge {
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

.hero h1 {
  margin: 20px 0 18px;
  font-size: clamp(42px, 7vw, 78px);
  line-height: 0.95;
  letter-spacing: -2px;
}

.hero-text {
  max-width: 620px;
  color: #b8b8b8;
  line-height: 1.7;
  font-size: 18px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  margin: 28px 0 34px;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 0 20px;
  border-radius: 14px;
  font-weight: 700;
  text-decoration: none;
  transition:
      transform 0.2s ease,
      background 0.2s ease;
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

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.stat-card {
  padding: 18px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
}

.stat-card strong {
  display: block;
  font-size: 22px;
}

.stat-card span {
  color: #b8b8b8;
  font-size: 14px;
}

.hero-visual {
  position: relative;
}

.hero-image-card {
  position: relative;
  border-radius: 28px;
  padding: 18px;
  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.08),
      rgba(255, 255, 255, 0.03)
  );
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.hero-image {
  width: 100%;
  min-height: 540px;
  max-height: 540px;
  object-fit: cover;
  border-radius: 22px;
  display: block;
}

.image-placeholder {
  min-height: 540px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  background:
      linear-gradient(rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.25)),
      linear-gradient(135deg, #242424, #111111);
  color: #d0d0d0;
  font-size: 20px;
}

.hero-image + .image-placeholder {
  display: none;
}

.floating-card {
  position: absolute;
  right: -20px;
  bottom: 30px;
  padding: 16px 18px;
  border-radius: 18px;
  background: rgba(17, 17, 17, 0.92);
  border: 1px solid rgba(212, 175, 55, 0.22);
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.floating-card span {
  color: #b8b8b8;
  font-size: 14px;
}

@media (max-width: 1100px) {
  .hero {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-top: 24px;
  }

  .hero-stats {
    grid-template-columns: 1fr;
  }

  .floating-card {
    right: 10px;
    bottom: 10px;
  }
}

@media (max-width: 820px) {
  .section {
    padding: 68px 18px;
  }

  .hero h1 {
    letter-spacing: -1px;
  }

  .hero-image,
  .image-placeholder {
    min-height: 360px;
    max-height: 360px;
  }
}
</style>