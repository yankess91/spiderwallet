import { useState } from 'react';
import { Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Tooltip } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import WalletIcon from '@mui/icons-material/Wallet';
import SavingsIcon from '@mui/icons-material/Savings';
import MenuIcon from '@mui/icons-material/Menu';

const items = [
  { icon: <DashboardIcon />, label: 'Dashboard' },
  { icon: <WalletIcon />, label: 'Przychody i wydatki' },
  { icon: <SavingsIcon />, label: 'Oszczędności / IKE / IKZE' }
];

export const Sidebar = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Drawer variant="permanent" PaperProps={{ sx: { width: collapsed ? 88 : 280, transition: 'width .2s' } }}>
      <IconButton sx={{ m: 1, alignSelf: 'flex-end' }} onClick={() => setCollapsed((x) => !x)}>
        <MenuIcon />
      </IconButton>
      <List>
        {items.map((item) => (
          <Tooltip title={collapsed ? item.label : ''} key={item.label} placement="right">
            <ListItemButton>
              <ListItemIcon>{item.icon}</ListItemIcon>
              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
    </Drawer>
  );
};
