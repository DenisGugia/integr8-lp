/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    teal: '#1E4F5D',
                    cyan: '#3BBFCF',
                    lavender: '#8BB8D4',
                    mint: '#A8D5B5',
                },
                dark: {
                    primary: '#030507',
                    secondary: '#080C0E',
                    elevated: '#0C1215',
                    black: '#000000',
                },
                light: {
                    primary: '#F4F7F8',
                    elevated: '#FFFFFF',
                },
                gold: {
                    DEFAULT: '#D4AF37',
                }
            },
            fontFamily: {
                display: ['Syne', 'sans-serif'],
                body: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'noise': "url('/noise.png')",
            }
        },
    },
    plugins: [],
}
