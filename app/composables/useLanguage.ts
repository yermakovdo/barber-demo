import { computed, ref } from 'vue'
import { content } from '~/data/content'

type Language = 'de' | 'en'

const currentLanguage = ref<Language>('de')

export function useLanguage() {
    const setLanguage = (lang: Language) => {
        currentLanguage.value = lang
    }

    const t = computed(() => content[currentLanguage.value])

    return {
        currentLanguage,
        setLanguage,
        t,
    }
}