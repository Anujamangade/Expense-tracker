import { useState } from 'react'
import { Outlet } from 'react-router'
import Box from '@mui/material/Box'
import Sidebar from './Sidebar'
import Header from './Header'

export default function MainLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        <Header onMenuClick={() => setMobileOpen(true)} />

        <Box component="main" sx={{ p: { xs: 2, md: 3 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  )
}