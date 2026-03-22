/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'Poppins', 'Urbanist', 'system-ui', 'sans-serif'],
            },
            colors: {
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    200: '#bae6fd',
                    300: '#7dd3fc',
                    400: '#38bdf8',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1',
                    800: '#075985',
                    900: '#0c4a6e',
                },
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                'gradient-blue-purple': 'linear-gradient(135deg, #4f46e5 0%, #9333ea 100%)',
                'gradient-indigo-cyan': 'linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)',
                'gradient-teal-blue': 'linear-gradient(135deg, #14b8a6 0%, #3b82f6 100%)',
                'gradient-light': 'linear-gradient(135deg, #93c5fd 0%, #c4b5fd 100%)',
            },
            boxShadow: {
                'soft': '0 4px 20px rgba(0, 0, 0, 0.08)',
                'soft-lg': '0 10px 40px rgba(0, 0, 0, 0.12)',
            },
        },
    },
    plugins: [],
}
