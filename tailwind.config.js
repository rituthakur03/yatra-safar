/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors : {

        'color-p' : '#89687D' , 
        'color-s' : '#FCD8CC' , 
        'color-w' : '#FFF7EC' , 
        'color-b' : '#A7E0E9' , 
    }
    },
  },
  plugins: [],
}
