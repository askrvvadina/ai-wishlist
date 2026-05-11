import type { Config } from 'tailwindcss'

export default {
    content: ['./index.html', './src/**/*.{ts,tsx}'],
    darkMode: 'class',
    theme: {
        extend: {
            boxShadow: {
                soft: '0 18px 50px rgba(15, 23, 42, 0.08)',
            },
            backgroundImage: {
                gradientBorder: 'linear-gradient(135deg, #7c3aed 0%, #22d3ee 60%, #f472b6 100%)',
            },
            colors: {
                surface: '#f8fafc',
                'surface-dark': '#0f172a',
            },
        },
    },
    plugins: [],
} satisfies Config
