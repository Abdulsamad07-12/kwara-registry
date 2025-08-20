/** @type {import('tailwindcss').Config} */

export default {
    content: [
        "./app/**/*.{js,jsx}",       // Include all JS files in app/
        "./components/**/*.{js,jsx}", // Include all JS files in components/
      ],
    theme: {
      extend: {
        colors: {
          primary: {
            '50': '#F2F2F2',
            '100': '#E6E6E6',
            '200': '#D9D9D9',
            '300': '#BDBDBD',
            '400': '#818181',
          },
          primaryComplement1: {
            '50': '#F2F2F2',
            '100': '#D9D9D9',
            '200': '#BDBDBD',
            '300': '#818181',
            '400': '#454545',
          },
          primaryComplement2: {
            '50': '#F2F2F2',
            '100': '#E6E6E6',
            '200': '#D9D9D9',
            '300': '#BDBDBD',
            '400': '#818181',
          },
          secondary: {
            '50': '#F2F2F2',
            '100': '#E6E6E6',
            '200': '#D9D9D9',
            '300': '#BDBDBD',
            '400': '#818181',
          },
          secondaryComplement1: {
            '50': '#F2F2F2',
            '100': '#E6E6E6',
            '200': '#D9D9D9',
            '300': '#BDBDBD',
            '400': '#818181',
          },
          secondaryComplement2: {
            '50': '#F2F2F2',
            '100': '#D9D9D9',
            '200': '#BDBDBD',
            '300': '#818181',
            '400': '#454545',
          },
          neutral: {
            '50': '#F2F2F2',
            '100': '#E6E6E6',
            '200': '#D9D9D9',
            '300': '#BDBDBD',
            '400': '#818181',
          },
        },
      },
    },
  };