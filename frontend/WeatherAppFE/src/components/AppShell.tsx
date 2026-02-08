import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import CurrentWeatherWidget from "./CurrentWeatherWidget";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/login", { replace: true });
  }

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            WeatherApp
          </Typography>

          <Button color="inherit" component={Link} to="/forecast">
            Forecast
          </Button>
          <Button color="inherit" component={Link} to="/history">
            History
          </Button>
          <Button color="inherit" component={Link} to="/stats">
            Stats
          </Button>

          <Typography sx={{ mx: 2 }}>{user?.email}</Typography>

          <Button color="inherit" onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ padding: 3, display: "flex", gap: 2 }}>
        <Box sx={{ flex: 1 }}>{children}</Box>
        <CurrentWeatherWidget />
      </Box>
    </Box>
  );
}
