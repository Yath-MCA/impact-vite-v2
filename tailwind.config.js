/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    prefix: 'tw-',
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#ff8635',
                    hover: '#ff9b55',
                    dark: '#e46e22',
                    50: '#fff3e8',
                    100: '#ffe2c3',
                    500: '#ff8635',
                    600: '#e46e22',
                    700: '#c95f1d',
                },
                'brand-navy': '#002147',
                'navy': '#002164',
            },
            fontFamily: {
                sans: ['"Segoe UI"', '"Helvetica Neue"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
};