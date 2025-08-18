export const theme = {
  colors: {
    brand: {
      primary: '#4A3F35',
      secondary: '#7B5E3B'
    },
    semantic: {
      danger: '#d1321a',
      dangerHover: '#b71c1c',
      success: '#3F6B44',
      warning: '#fdff21'
    },
    text: {
      brand: '#3a2e26ff',
      primary: '#ede8d1ff',
      secondary: '#D3C6A3',
      contrast: '#241A0E'
    },
    button: {
      active: '#e3e7e1',
      inactive: '#3a2e26ff'
    },
    border: {
      primary: '#7B5E3B',
      secondary: '#4A3F35'
    },
    rarity: {
      common: '#9A9A9A',
      uncommon: '#5D8A57',
      rare: '#36596C',
      special: '#6E3F75',
      epic: '#A0522D',
      legendary: '#E6C200'
    },
    scrollbar: {
      track: '#7B5E3B',
      thumb: '#4A3F35'
    }
  },

  typography: {
    family: {
      brand: "'Pirata One', system-ui",
      title: "'Fondamento', cursive",
      body: "'Lexend', sans-serif"
    },
    size: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '2.5rem',
      logoLg: '2.5rem',
      logoMd: '2rem',
    },
    weight: {
      thin: 100,
      extraLight: 200,
      light: 300,
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
      block: 900
    }
  },

  spacing: {
    xs: 5,
    sm: 10,
    md: 15,
    lg: 20,
    xl: 35
  },

  borderRadius: {
    none: '0',
    sm: '4px',
    md: '8px',
    lg: '12px',
    xl: '16px',
    full: '9999px'
  },

  shadows: {
    sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px rgba(0, 0, 0, 0.15)'
  },

  breakpoints: {
    xs: '480px',
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px'
  },

  animations: {
    fadeIn: 'fadeIn 0.3s ease-in-out',
    fadeOut: 'fadeOut 0.3s ease-in-out',
    scaleUp: 'scaleUp 0.3s ease-in-out'
  },

  ui: {
    game: {
      wrapper: '800px',
      header: '120px',
      footer: '120px'
    }
  }
} as const

export type Theme = typeof theme
