<script setup lang="ts">
import { onBeforeUnmount, watch, ref } from 'vue'

const { t } = useLanguage()

const isOpen = ref(false)

const toggleMenu = () => {
  isOpen.value = !isOpen.value
}

const closeMenu = () => {
  isOpen.value = false
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    closeMenu()
  }
}

watch(isOpen, (open) => {
  if (open) {
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeydown)
  } else {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', onKeydown)
  }
})

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header class="header">
    <div class="logo-wrap">
      <div class="logo">BD</div>
      <span class="brand">{{ t.brand }}</span>
    </div>

    <nav class="nav desktop">
      <a href="#services">{{ t.nav.services }}</a>
      <a href="#prices">{{ t.nav.prices }}</a>
      <a href="#about">{{ t.nav.about }}</a>
      <a href="#gallery">{{ t.nav.gallery }}</a>
      <a href="#reviews">{{ t.nav.reviews }}</a>
      <a href="#contact">{{ t.nav.contact }}</a>
    </nav>

    <div class="right-side">
      <LanguageSwitcher />
      <a href="#contact" class="header-btn desktop">
        {{ t.nav.book }}
      </a>

      <button
          class="burger"
          :class="{ active: isOpen }"
          @click="toggleMenu"
          aria-label="Toggle navigation menu"
          :aria-expanded="isOpen"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>

    <Transition name="backdrop-fade">
      <div v-if="isOpen" class="backdrop" @click="closeMenu"></div>
    </Transition>

    <aside class="mobile-menu" :class="{ open: isOpen }">
      <div class="mobile-menu-top">
        <div class="logo-wrap mobile-logo">
          <div class="logo">BD</div>
          <span class="brand">{{ t.brand }}</span>
        </div>

        <button class="close-btn" @click="closeMenu" aria-label="Close menu">
          ✕
        </button>
      </div>

      <nav class="mobile-nav">
        <a href="#services" @click="closeMenu" :class="{ visible: isOpen }" style="transition-delay: 90ms">
          {{ t.nav.services }}
        </a>
        <a href="#prices" @click="closeMenu" :class="{ visible: isOpen }" style="transition-delay: 150ms">
          {{ t.nav.prices }}
        </a>
        <a href="#about" @click="closeMenu" :class="{ visible: isOpen }" style="transition-delay: 210ms">
          {{ t.nav.about }}
        </a>
        <a href="#gallery" @click="closeMenu" :class="{ visible: isOpen }" style="transition-delay: 270ms">
          {{ t.nav.gallery }}
        </a>
        <a href="#reviews" @click="closeMenu" :class="{ visible: isOpen }" style="transition-delay: 330ms">
          {{ t.nav.reviews }}
        </a>
        <a href="#contact" @click="closeMenu" :class="{ visible: isOpen }" style="transition-delay: 390ms">
          {{ t.nav.contact }}
        </a>
      </nav>

      <div class="mobile-bottom" :class="{ visible: isOpen }" style="transition-delay: 460ms">
        <a href="#contact" class="btn-mobile" @click="closeMenu">
          {{ t.nav.book }}
        </a>
      </div>
    </aside>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 24px;
  backdrop-filter: blur(14px);
  background: rgba(10, 10, 10, 0.75);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.logo-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #d4af37, #f5deb3);
  color: #111;
  font-weight: 800;
  flex-shrink: 0;
}

.brand {
  font-weight: 700;
  letter-spacing: 0.3px;
}

.nav {
  display: flex;
  gap: 24px;
}

.nav a {
  color: #d7d7d7;
  text-decoration: none;
  transition: color 0.2s ease;
}

.nav a:hover {
  color: #ffffff;
}

.right-side {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-btn {
  padding: 10px 18px;
  border-radius: 12px;
  background: linear-gradient(135deg, #d4af37, #f1d487);
  color: #111;
  text-decoration: none;
  font-weight: 700;
  transition: transform 0.2s ease;
}

.header-btn:hover {
  transform: translateY(-1px);
}

.burger {
  display: none;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.04);
  align-items: center;
  justify-content: center;
  position: relative;
  cursor: pointer;
  transition:
      background 0.25s ease,
      border-color 0.25s ease,
      transform 0.2s ease;
}

.burger:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.07);
}

.burger span {
  position: absolute;
  width: 20px;
  height: 2px;
  border-radius: 999px;
  background: #ffffff;
  transition:
      transform 0.3s ease,
      opacity 0.2s ease,
      top 0.3s ease,
      bottom 0.3s ease;
}

.burger span:nth-child(1) {
  top: 15px;
}

.burger span:nth-child(2) {
  top: 22px;
}

.burger span:nth-child(3) {
  top: 29px;
}

.burger.active span:nth-child(1) {
  top: 22px;
  transform: rotate(45deg);
}

.burger.active span:nth-child(2) {
  opacity: 0;
}

.burger.active span:nth-child(3) {
  top: 22px;
  transform: rotate(-45deg);
}

.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.52);
  backdrop-filter: blur(6px);
  z-index: 55;
}

.backdrop-fade-enter-active,
.backdrop-fade-leave-active {
  transition: opacity 0.28s ease;
}

.backdrop-fade-enter-from,
.backdrop-fade-leave-to {
  opacity: 0;
}

.mobile-menu {
  position: fixed;
  top: 0;
  right: 0;
  width: min(360px, 88vw);
  height: 100vh;
  padding: 22px 22px 28px;
  background:
      linear-gradient(180deg, rgba(18, 18, 18, 0.98), rgba(10, 10, 10, 0.98));
  border-left: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: -20px 0 50px rgba(0, 0, 0, 0.35);
  z-index: 60;
  transform: translateX(108%);
  transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
}

.mobile-menu.open {
  transform: translateX(0);
}

.mobile-menu-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 34px;
}

.mobile-logo {
  min-width: 0;
}

.close-btn {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
  cursor: pointer;
  font-size: 18px;
  transition:
      transform 0.2s ease,
      background 0.2s ease;
}

.close-btn:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.08);
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mobile-nav a {
  font-size: 24px;
  line-height: 1.2;
  font-weight: 700;
  text-decoration: none;
  color: #f3f3f3;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  opacity: 0;
  transform: translateY(14px);
  transition:
      opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.45s cubic-bezier(0.22, 1, 0.36, 1),
      color 0.2s ease;
}

.mobile-nav a:hover {
  color: #f0cd6a;
}

.mobile-nav a.visible {
  opacity: 1;
  transform: translateY(0);
}

.mobile-bottom {
  margin-top: auto;
  padding-top: 24px;
  opacity: 0;
  transform: translateY(16px);
  transition:
      opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.mobile-bottom.visible {
  opacity: 1;
  transform: translateY(0);
}

.btn-mobile {
  display: inline-flex;
  width: 100%;
  justify-content: center;
  align-items: center;
  min-height: 50px;
  border-radius: 14px;
  background: linear-gradient(135deg, #d4af37, #f1d487);
  color: #111;
  font-weight: 800;
  text-decoration: none;
  box-shadow: 0 16px 32px rgba(212, 175, 55, 0.16);
}

@media (max-width: 900px) {
  .desktop {
    display: none;
  }

  .burger {
    display: inline-flex;
  }
}
</style>