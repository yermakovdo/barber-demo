<script setup lang="ts">
const { currentLanguage, setLanguage } = useLanguage()
</script>

<template>
  <div class="lang-switcher">
    <button
        :class="{ active: currentLanguage === 'de' }"
        @click="setLanguage('de')"
    >
      DE
    </button>
    <button
        :class="{ active: currentLanguage === 'en' }"
        @click="setLanguage('en')"
    >
      EN
    </button>
  </div>
</template>

<style scoped>
.lang-switcher {
  display: flex;
  gap: 8px;
}

button {
  min-width: 44px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: rgba(255, 255, 255, 0.05);
  color: white;
  cursor: pointer;
  transition:
      transform 0.2s ease,
      background 0.2s ease,
      border-color 0.2s ease;
}

button:hover {
  transform: translateY(-1px);
}

button.active {
  background: linear-gradient(135deg, #d4af37, #f1d487);
  color: #111;
  border-color: transparent;
}
</style>