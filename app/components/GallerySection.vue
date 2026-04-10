<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section id="gallery" class="section">
    <FadeInSection>
      <div class="section-head">
        <span class="section-label">{{ t.gallery.label }}</span>
        <h2>{{ t.gallery.title }}</h2>
        <p>{{ t.gallery.text }}</p>
      </div>
    </FadeInSection>

    <div class="gallery-grid">
      <FadeInSection
          v-for="(item, index) in t.gallery.items"
          :key="item.title"
          :delay="index * 120"
      >
        <div class="gallery-item" :class="{ large: item.large }">
          <img
              class="gallery-image"
              :src="item.image"
              :alt="item.alt"
              @error="(e) => ((e.target as HTMLImageElement).style.display = 'none')"
          />
          <div class="gallery-placeholder">
            {{ item.title }}
          </div>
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

.section-head p {
  color: #b8b8b8;
  line-height: 1.7;
}


.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-areas:
    "big big big"
    "a b c";
  gap: 18px;
}

.gallery-item {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  height: 240px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: linear-gradient(135deg, #1c1c1c, #111111);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
  isolation: isolate;
}

.gallery-item:nth-child(1) {
  grid-area: big;
  height: 380px;
}

.gallery-item:nth-child(2) {
  grid-area: a;
}

.gallery-item:nth-child(3) {
  grid-area: b;
}

.gallery-item:nth-child(4) {
  grid-area: c;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transform: scale(1);
  transition:
      transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
      filter 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

.gallery-placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  text-align: center;
  color: #d4d4d4;
  background:
      linear-gradient(rgba(0, 0, 0, 0.18), rgba(0, 0, 0, 0.18)),
      linear-gradient(135deg, #1c1c1c, #111111);
  font-size: 18px;
}

.gallery-image + .gallery-placeholder {
  display: none;
}

.gallery-item::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
      180deg,
      rgba(0, 0, 0, 0.06) 0%,
      rgba(0, 0, 0, 0.28) 100%
  );
  opacity: 0.85;
  transition: opacity 0.35s ease;
  pointer-events: none;
}

.gallery-item:hover .gallery-image {
  transform: scale(1.06);
  filter: saturate(1.05) contrast(1.03);
}

.gallery-item:hover::after {
  opacity: 0.55;
}

@media (max-width: 980px) {
  .gallery-grid {
    grid-template-columns: 1fr 1fr;
    grid-template-areas:
      "big big"
      "a b"
      "c c";
  }

  .gallery-item {
    height: 220px;
  }

  .gallery-item:nth-child(1) {
    height: 320px;
  }

  .gallery-item:nth-child(4) {
    height: 220px;
  }
}

@media (max-width: 700px) {
  .section {
    padding: 68px 18px;
  }

  .gallery-grid {
    grid-template-columns: 1fr;
    grid-template-areas:
      "big"
      "a"
      "b"
      "c";
  }

  .gallery-item,
  .gallery-item:nth-child(4) {
    height: 220px;
  }

  .gallery-item:nth-child(1) {
    height: 240px;
  }

  .gallery-placeholder {
    font-size: 16px;
  }
}
</style>