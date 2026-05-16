/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ---------- Brand palette (IESCO/SNGPL inspired) ----------
        brand: {
          navy: '#0E2A47', // Sidebar, header, dark surfaces
          blue: '#1E5BB8', // Primary buttons, key CTAs
          sky:  '#3B82F6', // Links, focus rings, highlights
          pale: '#DBEAFE', // Card backgrounds, badges, hover states
        },
        // ---------- Surfaces & layout ----------
        canvas:  '#F8FAFC', // Page background
        surface: '#FFFFFF', // Card background
        line:    '#E2E8F0', // Borders, dividers
        // ---------- Text ----------
        ink:     '#0F172A', // Primary text (body, headings)
        muted:   '#64748B', // Secondary text (captions, hints)
        // ---------- Semantic ----------
        success: '#059669', // Safe budget, success messages
        warning: '#D97706', // Near-limit budget, caution
        danger:  '#DC2626', // Exceeded budget, errors, flagged
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px 0 rgb(0 0 0 / 0.05), 0 1px 2px -1px rgb(0 0 0 / 0.05)',
        cardHover: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [],
};