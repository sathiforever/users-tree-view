import { AppBar, Toolbar, Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";
import type { AppLayoutProps } from "../../interface/types";

export const AppLayout = ({ children }:AppLayoutProps) => (
  <div style={{ display: "flex" }}>
    <AppBar position="fixed">
      {/* <Toolbar>
        <Typography variant="h6" sx={{paddingLeft:'30px'}}>User Dashboard</Typography>
      </Toolbar> */}
    </AppBar>
    <Drawer variant="permanent" anchor="left">
      <Toolbar />
      <List>
        {/* <ListItem component={Link} to="/">
          <ListItemText primary="Dashboard" />
        </ListItem> */}
        <ListItem component={Link} to="/users">
          <ListItemText primary="Users" />
        </ListItem>
        <ListItem component={Link} to="/Action">
          <ListItemText primary="Action" />
        </ListItem>
      </List>
    </Drawer>
    <main style={{ flexGrow: 1, padding: "80px 24px", marginLeft: "40px" }}>{children}</main>
  </div>
);