import { useMemo, useState, type ReactElement } from 'react';
import { Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Tooltip } from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import WalletIcon from '@mui/icons-material/Wallet';
import SavingsIcon from '@mui/icons-material/Savings';
import MenuIcon from '@mui/icons-material/Menu';

export type AppSection = 'dashboard' | 'transactions' | 'savings';

const items: Array<{ key: AppSection; icon: ReactElement; label: string }> = [
  { key: 'dashboard', icon: <DashboardIcon />, label: 'Dashboard' },
  { key: 'transactions', icon: <WalletIcon />, label: 'Przychody i wydatki' },
  { key: 'savings', icon: <SavingsIcon />, label: 'Oszczędności / IKE / IKZE' }
];

interface Props {
  active: AppSection;
  onSelect: (section: AppSection) => void;
}

export const Sidebar = ({ active, onSelect }: Props) => {
  const [collapsed, setCollapsed] = useState(false);
  const width = useMemo(() => (collapsed ? 88 : 280), [collapsed]);

  return (
    <Drawer
      variant="permanent"
      sx={{
        width,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          transition: 'width .2s',
          position: 'relative',
          boxSizing: 'border-box',
          overflowX: 'hidden'
        }
      }}
    >
      <IconButton sx={{ m: 1, alignSelf: 'flex-end' }} onClick={() => setCollapsed((x) => !x)}>
        <MenuIcon />
      </IconButton>
      <List>
        {items.map((item) => (
          <Tooltip title={collapsed ? item.label : ''} key={item.label} placement="right">
            <ListItemButton selected={active === item.key} onClick={() => onSelect(item.key)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              {!collapsed && <ListItemText primary={item.label} />}
            </ListItemButton>
          </Tooltip>
        ))}
      </List>
    </Drawer>
  );
};
