import { createTheme } from '@mui/material/styles'

const theme = createTheme({
  palette: {
    primary: { main: '#7367F0' },
    background: { default: '#F8F7FA' },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: '"Public Sans", "Roboto", sans-serif',
  },
})

export default theme