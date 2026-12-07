export default {
  content: ['./index.html','./src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { navy:'#073B78', royal:'#14559A', plum:'#56345F', ember:'#ED791E', ink:'#111827', mist:'#F7F8FA' },
    fontFamily: { sans:['"Inter Tight"','Inter','system-ui','sans-serif'] },
    backgroundImage: { 'logo-grad':'linear-gradient(100deg,#073B78 0%,#56345F 55%,#ED791E 100%)' }
  } }, plugins: [] }
