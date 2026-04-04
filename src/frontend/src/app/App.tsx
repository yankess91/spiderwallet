import { Box } from '@mui/material';
import { Sidebar } from '../components/layout/Sidebar';
import { DashboardPage } from '../features/dashboard/DashboardPage';

export const App = () => {
  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Sidebar />
      <Box component="main" sx={{ flex: 1, p: 3 }}>
        <DashboardPage />
      </Box>
    </Box>
  );
};
