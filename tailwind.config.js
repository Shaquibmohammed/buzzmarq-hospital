export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    fontFamily: { sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'] },
    colors: { brand: { DEFAULT: '#0F766E', dark: '#0B5A54', mint: '#CCFBF1', sky: '#0284C7', slate: '#F8FAFC' }, alert: '#DC2626' } } },
  plugins: [],
}
