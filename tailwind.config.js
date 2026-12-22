const v = (n) => `rgb(var(--${n}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink: v('ink'), panel: v('panel'), mist: v('mist'), blue: v('blue'), violet: v('violet'), white: v('fg') },
    fontFamily: { display: ['"Bricolage Grotesque"', 'sans-serif'], sans: ['Inter', 'sans-serif'] },
  } },
}
