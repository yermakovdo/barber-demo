export const content = {
    de: {
        brand: 'Barber Demo',
        nav: {
            services: 'Leistungen',
            prices: 'Preise',
            about: 'Über uns',
            gallery: 'Galerie',
            reviews: 'Bewertungen',
            contact: 'Kontakt',
            book: 'Termin buchen',
        },
        hero: {
            badge: 'Premium Barbershop in Zürich',
            title1: 'Saubere Fades.',
            title2: 'Scharfe Bärte.',
            title3: 'Ohne Schnickschnack.',
            text: 'Moderner Barbershop für Männer, die einen starken Look, schnelle Buchung und ein sauberes Erlebnis wollen.',
            primary: 'Termin buchen',
            secondary: 'Preise ansehen',
            stats: [
                { value: '500+', label: 'zufriedene Kunden' },
                { value: '4.9/5', label: 'durchschnittliche Bewertung' },
                { value: '6 Tage', label: 'pro Woche geöffnet' },
            ],
            imageAlt: 'Moderner Barbershop in Zürich',
            openNow: 'Heute geöffnet',
            openHours: '09:00 – 19:00',
            imagePlaceholder: 'Barbershop Foto',
        },
        services: {
            label: 'Leistungen',
            title: 'Alles, was ein moderner Barbershop braucht',
            items: [
                {
                    icon: '✂',
                    title: 'Klassischer Haarschnitt',
                    text: 'Sauberer Schnitt, angepasst an deinen Stil, deine Gesichtsform und deinen Alltag.',
                },
                {
                    icon: '🧔',
                    title: 'Bart trimmen',
                    text: 'Scharfe Linien, saubere Konturen und präzises Finishing.',
                },
                {
                    icon: '★',
                    title: 'Haare + Bart Combo',
                    text: 'Komplettes Upgrade für Kunden, die den ganzen Look auffrischen wollen.',
                },
            ],
        },
        prices: {
            label: 'Preise',
            title: 'Einfache Preise. Keine Überraschungen.',
            featuredTag: 'Am beliebtesten',
            cards: [
                {
                    title: 'Haare + Bart Combo',
                    price: '45 CHF',
                    features: ['Haarschnitt', 'Bart formen', 'Sauberes Finish', 'Ca. 50 Min'],
                    button: 'Combo buchen',
                    featured: true,
                },
                {
                    title: 'Klassischer Haarschnitt',
                    price: '30 CHF',
                    features: ['Fade oder klassischer Stil', 'Kurze Beratung', 'Ca. 30 Min'],
                    button: 'Haarschnitt buchen',
                    featured: false,
                },
                {
                    title: 'Bart trimmen',
                    price: '20 CHF',
                    features: ['Form und Details', 'Scharfe Konturen', 'Ca. 20 Min'],
                    button: 'Bart buchen',
                    featured: false,
                },
            ],
        },
        about: {
            label: 'Über uns',
            title: 'Gebaut für Vertrauen, Klarheit und schnelle Aktionen',
            paragraphs: [
                'Eine gute Barbershop-Website sollte drei Dinge stark machen: Qualität zeigen, Leistungen klar erklären und die Buchung einfach machen.',
            ],
            boxes: [
                {
                    title: 'Mobile first',
                    text: 'Optimiert für Besucher, die über das Handy auf die Website kommen.',
                },
                {
                    title: 'Schnelle Buchung',
                    text: 'Klare Buttons und direkte Kontaktmöglichkeiten auf der ganzen Seite.',
                },
                {
                    title: 'Local SEO bereit',
                    text: 'Starke Basis für einen Barbershop in Zürich.',
                },
            ],
        },
        gallery: {
            label: 'Galerie',
            items: [
                { title: 'Studio Innenraum', image: '/images/gallery-1.jpg', large: true, alt: 'Innenraum vom Barbershop' },
                { title: 'Fade Cut', image: '/images/gallery-2.jpg', large: false, alt: 'Fade Haarschnitt' },
                { title: 'Bart trimmen', image: '/images/gallery-3.jpg', large: false, alt: 'Bart trimmen beim Kunden' },
                { title: 'Werkzeuge & Details', image: '/images/gallery-4.jpg', large: false, alt: 'Werkzeuge im Barbershop' },
            ],
        },
        reviews: {
            label: 'Bewertungen',
            title: 'Was Kunden sagen',
            items: [
                {
                    text: '„Bester Barber in Zürich. Sauberer Fade, pünktlich und der Laden sieht top aus.“',
                    author: 'Daniel M.',
                },
                {
                    text: '„Sehr einfache Buchung und immer ein konstantes Ergebnis. Klare Empfehlung.“',
                    author: 'Alex R.',
                },
                {
                    text: '„Professioneller Service, gute Atmosphäre und starke Bartarbeit.“',
                    author: 'Marco S.',
                },
            ],
        },
        contact: {
            label: 'Kontakt',
            title: 'Bereit für deinen nächsten Schnitt?',
            addressLabel: 'Adresse',
            addressValue: 'Bahnhofstrasse 10, 8001 Zürich',
            phoneLabel: 'Telefon',
            phoneValue: '+41 79 000 00 00',
            hoursLabel: 'Öffnungszeiten',
            hoursValue: 'Mo–Sa · 09:00–19:00',
            call: 'Jetzt anrufen',
            whatsapp: 'WhatsApp',
            instagram: 'Instagram',
        },
    },

    en: {
        brand: 'Barber Demo',
        nav: {
            services: 'Services',
            prices: 'Prices',
            about: 'About',
            gallery: 'Gallery',
            reviews: 'Reviews',
            contact: 'Contact',
            book: 'Book now',
        },
        hero: {
            badge: 'Premium Barbershop in Zurich',
            title1: 'Clean fades.',
            title2: 'Sharp beards.',
            title3: 'No nonsense.',
            text: 'Modern barbershop for men who want a sharp look, fast booking, and a clean experience from start to finish.',
            primary: 'Book appointment',
            secondary: 'See prices',
            stats: [
                { value: '500+', label: 'happy clients' },
                { value: '4.9/5', label: 'average rating' },
                { value: '6 days', label: 'open weekly' },
            ],
            imageAlt: 'Modern barbershop in Zurich',
            openNow: 'Open today',
            openHours: '09:00 – 19:00',
            imagePlaceholder: 'Barbershop photo',
        },
        services: {
            label: 'Services',
            title: 'Everything a modern barbershop needs',
            items: [
                {
                    icon: '✂',
                    title: 'Classic Haircut',
                    text: 'Clean cut adapted to your style, face shape, and daily routine.',
                },
                {
                    icon: '🧔',
                    title: 'Beard Trim',
                    text: 'Sharp beard lines, shaping, detailing, and clean finishing.',
                },
                {
                    icon: '★',
                    title: 'Hair + Beard Combo',
                    text: 'Full look refresh for clients who want the complete package.',
                },
            ],
        },
        prices: {
            label: 'Pricing',
            title: 'Simple prices. No surprises.',
            featuredTag: 'Most popular',
            cards: [
                {
                    title: 'Hair + Beard Combo',
                    price: '45 CHF',
                    features: ['Haircut', 'Beard shaping', 'Clean finish', 'Approx. 50 min'],
                    button: 'Book combo',
                    featured: true,
                },
                {
                    title: 'Classic Haircut',
                    price: '30 CHF',
                    features: ['Fade or classic style', 'Short consultation', 'Approx. 30 min'],
                    button: 'Book haircut',
                    featured: false,
                },
                {
                    title: 'Beard Trim',
                    price: '20 CHF',
                    features: ['Shape and detail', 'Sharp contours', 'Approx. 20 min'],
                    button: 'Book beard trim',
                    featured: false,
                },
            ],
        },
        about: {
            label: 'About',
            title: 'Built for trust, clarity, and fast action',
            paragraphs: [
                'A good barbershop website should do three things well: show quality, explain services clearly, and make booking easy.',
            ],
            boxes: [
                {
                    title: 'Mobile first',
                    text: 'Optimized for visitors coming from their phone.',
                },
                {
                    title: 'Fast booking',
                    text: 'Clear buttons and direct contact paths across the page.',
                },
                {
                    title: 'Local SEO ready',
                    text: 'Strong base for a barbershop in Zurich.',
                },
            ],
        },
        gallery: {
            label: 'Gallery',
            items: [
                { title: 'Studio interior', image: '/images/gallery-1.jpg', large: true, alt: 'Barbershop interior' },
                { title: 'Fade cut', image: '/images/gallery-2.jpg', large: false, alt: 'Fade haircut' },
                { title: 'Beard trim', image: '/images/gallery-3.jpg', large: false, alt: 'Beard trim on client' },
                { title: 'Tools & detail', image: '/images/gallery-4.jpg', large: false, alt: 'Barbershop tools' },
            ],
        },
        reviews: {
            label: 'Reviews',
            title: 'What clients say',
            items: [
                {
                    text: '“Best barber in Zurich. Clean fade, on time, and the place looks great.”',
                    author: 'Daniel M.',
                },
                {
                    text: '“Super easy booking and always a consistent result. Highly recommended.”',
                    author: 'Alex R.',
                },
                {
                    text: '“Professional service, good atmosphere, and sharp beard work.”',
                    author: 'Marco S.',
                },
            ],
        },
        contact: {
            label: 'Contact',
            title: 'Ready to book your next cut?',
            addressLabel: 'Address',
            addressValue: 'Bahnhofstrasse 10, 8001 Zurich',
            phoneLabel: 'Phone',
            phoneValue: '+41 79 000 00 00',
            hoursLabel: 'Hours',
            hoursValue: 'Mon–Sat · 09:00–19:00',
            call: 'Call now',
            whatsapp: 'WhatsApp',
            instagram: 'Instagram',
        },
    },
}