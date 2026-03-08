/** @type {import('tailwindcss').Config} */
module.exports = {
  // Aponta para onde seus componentes estarão na estrutura que criamos
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Paleta Principal
        primary: "#E8521A",
        secondary: "#FF6B35",
        success: "#2E9E5B",
        
        // Fundos
        background: "#F4F4F8", // Fundo geral
        card: "#FFFFFF",
        highlight: "#FFF0EB",  // Laranja 10% - fundo de itens/badges
        
        // Textos
        text: {
          primary: "#1A1A2E",  // Quase preto
          secondary: "#8A8A9A", // Cinza médio
          muted: "#B0B0BC",     // Placeholders
        },
        
        // Bordas e Divisores
        border: {
          light: "#EEEEEE",
          default: "#E0E0EA",
        },
        
        // Status Específicos (Doses de Hoje)
        status: {
          pendenteBg: "#FFF8F5",
          atrasadoBg: "#FFE8E8",
        }
      },
      borderRadius: {
        'card': '16px',
        'item': '12px',
        'btn': '10px',
        'pill': '20px', // Para badges
      },
      fontSize: {
        'xs': '11px',   // Labels, badges
        'sm': '13px',   // Subtítulos, instruções
        'base': '15px', // Botões, placeholders
        'lg': '18px',   // Títulos de seção
        'xl': '24px',   // Títulos maiores
        '2xl': '28px',  // Saudação
        '3xl': '36px',  // Percentual de adesão
      },
      boxShadow: {
        'card': '0 2px 12px rgba(0,0,0,0.06)',
        'fab': '0 4px 20px rgba(232,82,26,0.35)',
      }
    },
  },
  plugins: [],
}