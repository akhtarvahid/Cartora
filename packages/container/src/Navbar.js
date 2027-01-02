// Navbar.js
import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Box,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  Hidden,
  makeStyles,
} from '@material-ui/core';
import {
  Menu as MenuIcon,
  Home as HomeIcon,
  Info as InfoIcon,
  Build as BuildIcon,
  ContactMail as ContactIcon,
  AccountCircle,
  ExitToApp,
  Settings,
} from '@material-ui/icons';

const useStyles = makeStyles((theme) => ({
  root: {
    flexGrow: 1,
  },
  appBar: {
    backgroundColor: '#1e293b',
    boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
  },
  toolbar: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: theme.spacing(0, 3),
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
    '&:hover': {
      opacity: 0.85,
    },
  },
  logo: {
    marginRight: theme.spacing(1),
    color: '#38bdf8',
    fontSize: 32,
  },
  brandText: {
    fontWeight: 700,
    letterSpacing: '0.5px',
    color: '#fff',
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
  },
  navButton: {
    color: '#e2e8f0',
    textTransform: 'none',
    fontWeight: 500,
    fontSize: '0.95rem',
    padding: theme.spacing(1, 2),
    borderRadius: 8,
    transition: 'all 0.2s ease',
    '&:hover': {
      backgroundColor: 'rgba(56, 189, 248, 0.15)',
      color: '#38bdf8',
    },
  },
  activeButton: {
    color: '#38bdf8',
    backgroundColor: 'rgba(56, 189, 248, 0.12)',
  },
  drawerPaper: {
    width: 260,
    backgroundColor: '#1e293b',
    color: '#fff',
  },
  drawerHeader: {
    padding: theme.spacing(2),
    display: 'flex',
    alignItems: 'center',
    borderBottom: '1px solid rgba(255,255,255,0.08)',
  },
  drawerItem: {
    color: '#e2e8f0',
    '&:hover': {
      backgroundColor: 'rgba(56, 189, 248, 0.15)',
      color: '#38bdf8',
    },
  },
  avatar: {
    width: 36,
    height: 36,
    backgroundColor: '#38bdf8',
    color: '#1e293b',
    fontWeight: 700,
    cursor: 'pointer',
  },
}));

export default function Navbar() {
  const classes = useStyles();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeNav, setActiveNav] = useState('Home');

  const navItems = [
    { label: 'Home', icon: <HomeIcon /> },
    { label: 'Services', icon: <BuildIcon /> },
    { label: 'About', icon: <InfoIcon /> },
    { label: 'Contact', icon: <ContactIcon /> },
  ];

  const handleMenuOpen = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <div className={classes.root}>
      <AppBar position="sticky" className={classes.appBar}>
        <Toolbar className={classes.toolbar}>
          {/* Brand */}
          <Box className={classes.brand}>
            <HomeIcon className={classes.logo} />
            <Typography variant="h6" className={classes.brandText}>
              BrandName
            </Typography>
          </Box>

          {/* Desktop Nav */}
          <Hidden smDown>
            <Box className={classes.navLinks}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  className={`${classes.navButton} ${
                    activeNav === item.label ? classes.activeButton : ''
                  }`}
                  onClick={() => setActiveNav(item.label)}
                >
                  {item.label}
                </Button>
              ))}
              <Button
                variant="contained"
                style={{
                  backgroundColor: '#38bdf8',
                  color: '#1e293b',
                  textTransform: 'none',
                  fontWeight: 600,
                  marginLeft: 8,
                  borderRadius: 8,
                }}
              >
                Sign Up
              </Button>
              <IconButton onClick={handleMenuOpen} edge="end">
                <Avatar className={classes.avatar}>U</Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                getContentAnchorEl={null}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              >
                <MenuItem onClick={handleMenuClose}>
                  <AccountCircle style={{ marginRight: 8 }} /> Profile
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                  <Settings style={{ marginRight: 8 }} /> Settings
                </MenuItem>
                <Divider />
                <MenuItem onClick={handleMenuClose}>
                  <ExitToApp style={{ marginRight: 8 }} /> Logout
                </MenuItem>
              </Menu>
            </Box>
          </Hidden>

          {/* Mobile Menu Button */}
          <Hidden mdUp>
            <IconButton
              edge="end"
              color="inherit"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          </Hidden>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        classes={{ paper: classes.drawerPaper }}
      >
        <Box className={classes.drawerHeader}>
          <HomeIcon style={{ color: '#38bdf8', marginRight: 8 }} />
          <Typography variant="h6" style={{ fontWeight: 700 }}>
            BrandName
          </Typography>
        </Box>
        <List>
          {navItems.map((item) => (
            <ListItem
              button
              key={item.label}
              className={classes.drawerItem}
              onClick={() => {
                setActiveNav(item.label);
                setDrawerOpen(false);
              }}
            >
              <ListItemIcon style={{ color: 'inherit', minWidth: 40 }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          ))}
        </List>
        <Divider style={{ backgroundColor: 'rgba(255,255,255,0.08)' }} />
        <Box style={{ padding: 16 }}>
          <Button
            fullWidth
            variant="contained"
            style={{
              backgroundColor: '#38bdf8',
              color: '#1e293b',
              fontWeight: 600,
              textTransform: 'none',
              borderRadius: 8,
            }}
          >
            Sign Up
          </Button>
        </Box>
      </Drawer>
    </div>
  );
}
