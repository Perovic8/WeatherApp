import { Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import { useEffect, useState } from "react";
import { weatherApi } from "../api/weatherApi";
import type { CurrentWeatherDto } from "../types/weather";
import { getOpenWeatherIconUrl } from "../utils/weatherIcon";

type Status =
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "ready"; data: CurrentWeatherDto };

export default function CurrentWeatherWidget() {
  const [status, setStatus] = useState<Status>({ kind: "loading" });

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus({ kind: "error", message: "Geolocation is not supported by this browser." });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const data = await weatherApi.current(lat, lon);
          setStatus({ kind: "ready", data });
        } catch (err) {
          const message = err instanceof Error ? err.message : "Failed to load current weather.";
          setStatus({ kind: "error", message });
        }
      },
      () => {
        setStatus({ kind: "error", message: "Location permission denied. Current weather unavailable." });
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }, []);

  return (
    <Card variant="outlined" sx={{ minWidth: 260 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">
          Current weather
        </Typography>

        {status.kind === "loading" && (
          <Box display="flex" alignItems="center" gap={1} mt={1}>
            <CircularProgress size={18} />
            <Typography>Loading…</Typography>
          </Box>
        )}

        {status.kind === "error" && (
          <Typography color="error" mt={1}>
            {status.message}
          </Typography>
        )}

        {status.kind === "ready" && (
          <Box mt={1}>
            <Typography variant="h6">{status.data.locationName}</Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
              {status.data.icon ? (
                <img
                  src={getOpenWeatherIconUrl(status.data.icon)}
                  alt={status.data.conditionText || "Current weather"}
                  width={40}
                  height={40}
                  loading="lazy"
                />
              ) : null}
              <Typography>
                {status.data.temperatureC.toFixed(1)}°C · {status.data.conditionText}
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Humidity {status.data.humidity}% · Wind {status.data.windSpeedMps.toFixed(1)} m/s
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
