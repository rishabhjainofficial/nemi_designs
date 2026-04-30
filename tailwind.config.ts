import type { Config } from 'tailwindcss'
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: { extend: {} },
  plugins: [],
  colors: {
    'inteo-bg': '#FFFFFF',
    'inteo-text': '#121212',
    'inteo-muted': '#A5A5A5',
    'inteo-border': '#EAEAEA',
  }
}
export default config
