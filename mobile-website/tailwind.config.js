/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{html,js}"],
    theme: {
      container:{
        center:"true",
        padding:"6rem",
      },
      extend: {
        colors:{
          rgb2:"#FD3D57",
          rgb1:"#2d2b42"
          
        },
        
      },
    },
    plugins: [],
  }