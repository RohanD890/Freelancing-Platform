import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  styles: {
    global: {
      body: {
        bg: '#e5f5ec',
        color: '#404145',
      },
    },
  },
  colors: {
    dark: {
      bg: '#e5f5ec',
    },
    brand: {
      primary: '#e5f5ec',
      secondary: '#1dbf73',
      accent: '#1dbf73',
      highlight: '#404145',
    },
  },
  components: {
    Container: {
      baseStyle: {
        maxW: 'container.xl',
      },
    },
    Button: {
      baseStyle: {
        _hover: {
          transform: 'translateY(-2px)',
          transition: 'all 0.2s ease',
        },
      },
    },
  },
})

export default theme; 