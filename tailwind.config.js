/** Rang salon ke andar ke look se liye gaye hain: laal, sunehra, ivy-hara */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ruby: { DEFAULT: '#8f1d2c', dark: '#6e1421' },
        gold: { DEFAULT: '#c8963e', light: '#ecd9ae' },
        ivory: '#fbf6ee',
        ivy: { DEFAULT: '#26492f', dark: '#1b3722' },
        ink: '#2a1215',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Hind', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
