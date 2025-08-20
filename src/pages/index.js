import Nav from '../UI/molecules/Nav/Nav.js'
import { useHomePage } from '../Application/hooks/Pages/HomePage/useHomePage.js'

import { AppProvider } from '@toolpad/core/AppProvider'
import { DashboardLayout } from '@toolpad/core/DashboardLayout'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

const NAVIGATION = [
  {
    kind: 'header',
    title: 'Main items',
  },
  {
    kind: 'divider',
  },
  {
    kind: 'header',
    title: 'Analytics',
  },
]

const DemoPageContent = ({ pathname }) => (
  <Box sx={{ py: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', }}>
    <Typography>Dashboard content for {pathname}</Typography>
  </Box>
)

export const Home = () => {
  const { state, services } = useHomePage?.() || {} // TODO: implement useHomePage hook
  const left = "TODO: implement left component"
  const middle = "TODO: implement middle component"
  const right = "TODO: implement right component"
  return (
    <>
      <AppProvider
        navigation={NAVIGATION}
      // router={router}
      //theme={demoTheme}
      //window={demoWindow}
      >
        <DashboardLayout>
          <DemoPageContent pathname={'/'} />
        </DashboardLayout>
      </AppProvider>

    </>
  )
}
export default Home

//     {/* <Nav /* slots={{ left middle, right }} */ /> */}
// {/* Implement Body */}
// {/* Implement Footer */}