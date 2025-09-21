/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend:  {
      screens: {
        sm: '320px',
        md: '768px',
        lg: '1024px'
      },
      fontSize: {
        'xs': ['10px', { letterSpacing: '0.75px' }],
        'sm': ['12px', { letterSpacing: '0.75px' }],
        'tiny': ['13.5px', { lineHeight: '18.9px', letterSpacing: '0.75px' }],
        'base': ['14px', { lineHeight: '22.4px', letterSpacing: '0.75px' }],
        'lg': ['16px', { lineHeight: '25.6px', letterSpacing: '0.75px' }],
        'xl': ['17.5px', { lineHeight: '24.5px', letterSpacing: '0.5px' }],
        '2xl': ['21.88px', { lineHeight: '30.63px', letterSpacing: '0.5px' }],
        '3xl': ['27.34px', { lineHeight: '38.28px', letterSpacing: '0.5px' }],
        '4xl': ['34.18px', { lineHeight: '47.9px', letterSpacing: '0.5px' }],
        '5xl': ['42.72px', { lineHeight: '59.8px', letterSpacing: '0.5px' }],
        '6xl': ['53.04px', { lineHeight: '74.3px', letterSpacing: '0.5px' }]
      },
      colors: {
        black: '#000000',
        white: '#FFFFFF',
        surface: '#0C0C0F',
        elevation: '#18181A'
      },
      borderWidth: {
        DEFAULT: '1px',
        '0.25': '0.25px',
        '0.5': '0.5px',
        '0.75': '0.75px',
        '1': '1px',
        '1.25': '1.25px',
        '1.5': '1.5px',
        '2': '2px',
        '3': '3px',
        '4': '4px',
        '5': '5px',
        '6': '6px',
        '7': '7px',
        '8': '8px'
      },
      borderRadius: {
        DEFAULT: '4px',
        2: '2px',
        4: '4px',
        6: '6px',
        8: '8px',
        12: '12px',
        16: '16px',
        24: '24px',
        32: '32px',
        full: '9999px',
      },
      boxShadow: {
        'selected': '0 0 4px 0 rgba(0, 0, 0, 0.08)',
        'error': '0 0 4px 0 rgba(255, 0, 0, 0.08)',
        'success': '0 0 4px 0 rgba(65, 117, 28, 0.08)',
        'xs': '0 2px 5px -1px rgba(0, 0, 0, 0.16)',
        'sm': '0 6px 12px -2px rgba(0, 0, 0, 0.16)',
        'base': '0 13px 27px -5px rgba(0, 0, 0, 0.16)',
        'md': '0 30px 60px -12px rgba(0, 0, 0, 0.16)',
        'lg': '0 50px 100px -20px rgba(0, 0, 0, 0.16)'
      },
      aspectRatio: {
        "16/9": "16/9",
        "9/16": "9/16",
        "5/4": "5/4",
        "4/3": "4/3",
        "3/4": "3/4",
        "3/2": "3/2",
        "2/3": "2/3",
        "2/1": "2/1",
        "1/1": "1/1",
        "8.5/11": "8.5/11",
        "11/8.5": "11/8.5"
      },
      keyframes: {
        reveal: {
          '0%': {
            opacity: 0,
            transform: 'translateY(20px)', // Start slightly below the original position
          },
          '100%': {
            opacity: 1,
            transform: 'translateY(0)', // Move to the original position
          },
        },
        revealdelay: {
          '0%': {
            opacity: 0,
            transform: 'translateY(20px)', // Start slightly below the original position
          },
          '100%': {
            opacity: 1,
            transform: 'translateY(0)', // Move to the original position
          },
        },
        fadeIn: {
          '0%': {
            opacity: 0,
          },
          '100%': {
            opacity: 1,
          },
        },
        slideIn: {
          '0%': {
            transform: 'translateX(100%)',
          },
          '100%': {
            transform: 'translateX(0)',
          },
        },
        slideOut: {
          '0%': {
            transform: 'translateX(0)',
          },
          '100%': {
            transform: 'translateX(100%)',
          },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
         popUp: {
          '0%': {
            opacity: 0,
            transform: 'scale(0.5)',
          },
          '100%': {
            opacity: 1,
            transform: 'scale(1)',
          },
          },
          squishy: {
            "0%": { width: "180px", opacity: "1" },  
            "50%": { width: "280px", opacity: "1" },  
            "100%": { width: "240px", opacity: "1" },  
        },
        depth: {
          "0%": { transform: "scale(0)", opacity: "0" },  // Starts big & invisible
          "100%": { transform: "scale(1)", opacity: "1" },  // Moves to normal size & visible
        },

        // Add more animations here as needed
        wiggle: {
          "0%, 100%": { transform: "rotate(0deg)" },  
          "25%": { transform: "rotate(0.75deg)" },  
          "50%": { transform: "rotate(-0.75deg)" },  
          "75%": { transform: "rotate(0.75deg)" },
        },
        islandMenu: {
          "0%": { transform: "translateY(-200px) scale(0)", opacity: "0", zIndex:"50", },
          "100%": { transform: "translateY(0) scale(1)", opacity: "1",
            zIndex:"50",
           },
        },
        fadeInMove: {
          "0%": {
            opacity: "0",
            transform: "translate(0px, 400px) scaleX(1)", // Start below & bigger,
          },
          "100%": {
            opacity: "1",
            transform: "translate(0, 0) scaleX(1)", // Moves up & resizes,
          },
        },
      },
      animation: {
        reveal: 'reveal 1s ease-out forwards',
        revealdelay: 'reveal 2s ease-out forwards',
        fadeIn: 'fadeIn 0.7s ease-in forwards',
        fadeInWithDelay: 'fadeIn 0.7s ease-in 0.5s forwards',
        popUp: 'popUp 0.5s ease-out forwards',
        spinslow: 'spin 3s linear infinite',


        popUpdelay: {
          animation: 'popUp 0.5s ease-out forwards',
          animationdelay: '0.3s',},
        slideIn: 'slideIn 0.2s ease-out forwards',
        slideOut: 'slideOut 0.2s ease-in forwards',
        slideUp: 'slideUp 0.2s ease-out forwards',
        squishy: 'squishy 0.8s ease-in-out forwards',
        depth: "depth 0.8s ease-out forwards",
        wiggle: "wiggle 0.4s ease-in-out infinite",
        islandMenu: "islandMenu 0.5s ease-out forwards",
        fadeInMove: "fadeInMove 0.5s ease-out forwards",
      },

    },
  },
  plugins: [],
}