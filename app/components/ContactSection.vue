<script setup lang="ts">
const { t } = useLanguage()
</script>

<template>
  <section id="contact" class="section contact-section">
    <FadeInSection>
      <div class="contact-card">
        <div class="contact-left">
          <span class="section-label">{{ t.contact.label }}</span>
          <h2>{{ t.contact.title }}</h2>
          <p>{{ t.contact.text }}</p>

          <div class="contact-list">
            <div>
              <strong>{{ t.contact.addressLabel }}</strong>
              <span>{{ t.contact.addressValue }}</span>
            </div>

            <div>
              <strong>{{ t.contact.phoneLabel }}</strong>
              <span>{{ t.contact.phoneValue }}</span>
            </div>

            <div>
              <strong>{{ t.contact.hoursLabel }}</strong>
              <span>{{ t.contact.hoursValue }}</span>
            </div>
          </div>
        </div>

        <div class="contact-right">
          <a href="tel:+41790000000" class="btn btn-primary">
            {{ t.contact.call }}
          </a>
          <a href="#" class="btn btn-secondary">
            {{ t.contact.whatsapp }}
          </a>
          <a href="#" class="btn btn-secondary">
            {{ t.contact.instagram }}
          </a>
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

.contact-card {
  border-radius: 28px;
  padding: 32px;
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: 28px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.25);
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

.contact-left h2 {
  margin: 14px 0;
  font-size: clamp(30px, 5vw, 48px);
  line-height: 1.05;
}

.contact-left p {
  color: #b8b8b8;
  line-height: 1.7;
}

.contact-list {
  display: grid;
  gap: 16px;
  margin-top: 24px;
}

.contact-list div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-list strong {
  color: #ffffff;
}

.contact-list span {
  color: #b8b8b8;
}

.contact-right {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 14px;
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
  .contact-card {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 820px) {
  .section {
    padding: 68px 18px;
  }
}
</style>