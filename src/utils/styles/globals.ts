import { createGlobalStyle } from 'styled-components'

import { theme } from '@/utils'

const GlobalStyle = createGlobalStyle`
  :root {
    font-size: 14px;

    @media screen and (min-width: 1024px) {
      font-size: 16px;
    }
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: none;
    outline: none;
    font-family: ${theme.typography.family.body};
    text-decoration: none;
    user-select: none;

    -webkit-tap-highlight-color: transparent !important;

    input:-webkit-autofill,
    input:-webkit-autofill:hover,
    input:-webkit-autofill:focus,
    textarea:-webkit-autofill,
    textarea:-webkit-autofill:hover,
    textarea:-webkit-autofill:focus,
    select:-webkit-autofill,
    select:-webkit-autofill:hover,
    select:-webkit-autofill:focus {
      -webkit-box-shadow: 0 0 0px 1000px transparent inset !important; 
      -webkit-text-fill-color: #000000 !important; 
      transition: background-color 5000s ease-in-out 0s; 
    }
  }

  scroll-behavior: smooth;


  /* ::-webkit-scrollbar {
    width: 4px;
    border-radius: 10px;
    z-index: 1000;
  }

  ::-webkit-scrollbar-track {
    background: ${theme.colors.scrollbar.track};
  }

  ::-webkit-scrollbar-thumb {
    border-radius: 10px;
    background: ${theme.colors.scrollbar.thumb};
  } */
`

export default GlobalStyle
