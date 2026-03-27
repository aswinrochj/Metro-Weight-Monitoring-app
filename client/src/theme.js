import { extendTheme } from '@chakra-ui/react';

const theme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  styles: {
    global: {
      'html, body': {
        color: 'white',
        minHeight: '100vh',
      },
      '#root': {
        background: 'linear-gradient(135deg, #090912 0%, #1a1a3a 100%)',
        minHeight: '100vh',
        backgroundAttachment: 'fixed',
      }
    },
  },
  fonts: {
    heading: `'Inter', -apple-system, sans-serif`,
    body: `'Inter', -apple-system, sans-serif`,
  },
  components: {
    Button: {
      baseStyle: {
        borderRadius: 'full',
        fontWeight: 'bold',
      },
      variants: {
        glass: {
          bg: 'whiteAlpha.100',
          border: '1px solid',
          borderColor: 'whiteAlpha.200',
          backdropFilter: 'blur(10px)',
          color: 'white',
          _hover: { 
            bg: 'whiteAlpha.200', 
            transform: 'translateY(-2px)', 
            boxShadow: '0 8px 16px rgba(0,0,0,0.3)',
            borderColor: 'whiteAlpha.300'
          },
          _active: { bg: 'whiteAlpha.300' },
          transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        },
        solid: (props) => ({
          bg: props.colorScheme ? `${props.colorScheme}.500` : 'blue.500',
          color: 'white',
          _hover: {
            bg: props.colorScheme ? `${props.colorScheme}.400` : 'blue.400',
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 16px rgba(0,0,0,0.4)',
          },
          transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        }),
      },
    },
    Input: {
      variants: {
        glass: {
          field: {
            bg: 'var(--chakra-colors-whiteAlpha-100)',
            border: '1px solid',
            borderColor: 'var(--chakra-colors-whiteAlpha-300)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            borderRadius: 'lg',
            _hover: { borderColor: 'whiteAlpha.400' },
            _focus: { borderColor: 'blue.300', boxShadow: '0 0 0 1px var(--chakra-colors-blue-300)' },
          },
        },
      },
      defaultProps: {
        variant: 'glass',
      },
    },
    Select: {
      variants: {
        glass: {
          field: {
            bg: 'var(--chakra-colors-whiteAlpha-100)',
            border: '1px solid',
            borderColor: 'var(--chakra-colors-whiteAlpha-300)',
            color: 'white',
            backdropFilter: 'blur(10px)',
            borderRadius: 'lg',
            _hover: { borderColor: 'whiteAlpha.400' },
            _focus: { borderColor: 'blue.300', boxShadow: '0 0 0 1px var(--chakra-colors-blue-300)' },
            '> option, > optgroup': {
              bg: '#1a1a3a',
            },
          },
        },
      },
      defaultProps: {
        variant: 'glass',
      },
    },
  },
});

export default theme;
