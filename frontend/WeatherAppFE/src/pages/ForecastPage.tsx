import {
  Box,
  Button,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Paper,
  Alert,
  CircularProgress,
  Stack,
} from "@mui/material";
import { useMemo, useRef, useState } from "react";
import { weatherApi } from "../api/weatherApi";
import { ApiError } from "../api/http";
import type { ForecastResponseDto } from "../types/weather";
import { ForecastChart } from "../features/forecast/ForecastChart";
import { EmptyState } from "../components/EmptyState";
import { formatLocalDate, toLocalDatetimeInputValue } from "../utils/dateUtils";
import { getOpenWeatherIconUrl } from "../utils/weatherIcon";

function localToUtcMs(value: string): number | null {
  if (!value.trim()) return null;
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? null : ms;
}

function itemUtcMs(isoUtc: string): number {
  return new Date(isoUtc).getTime();
}

function getErrorMessage(err: unknown): string {
  if (err instanceof ApiError) {
    if (err.status === 404) return "City not found, try another spelling.";
    if (err.status === 401) return "Session expired, please log in again.";
    return err.message || "Something went wrong. Please try again.";
  }
  if (err instanceof TypeError && err.message?.includes("fetch")) {
    return "Network error, please try again.";
  }
  return err instanceof Error ? err.message : "Something went wrong. Please try again.";
}

export default function ForecastPage() {
  const [city, setCity] = useState("");
  const [data, setData] = useState<ForecastResponseDto | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [fromLocal, setFromLocal] = useState<string>("");
  const [toLocal, setToLocal] = useState<string>("");
  const [appliedFrom, setAppliedFrom] = useState<string>("");
  const [appliedTo, setAppliedTo] = useState<string>("");
  const lastSearchedCityRef = useRef<string>("");

  async function handleSearch() {
    setError(null);
    const cityTrimmed = city.trim();
    const shouldFetch = !data || cityTrimmed !== lastSearchedCityRef.current;

    if (shouldFetch) {
      setLoading(true);
      setData(null);
      try {
        const res = await weatherApi.forecastByCity(cityTrimmed);
        setData(res);
        lastSearchedCityRef.current = cityTrimmed;
        if (res.items.length > 0) {
          const from = toLocalDatetimeInputValue(res.items[0].timestampUtc);
          const to = toLocalDatetimeInputValue(
            res.items[res.items.length - 1].timestampUtc,
          );
          setFromLocal(from);
          setToLocal(to);
          setAppliedFrom(from);
          setAppliedTo(to);
        } else {
          setAppliedFrom("");
          setAppliedTo("");
        }
      } catch (err: unknown) {
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    } else {
      setAppliedFrom(fromLocal);
      setAppliedTo(toLocal);
    }
  }

  const filteredItems = useMemo(() => {
    const items = data?.items ?? [];
    if (items.length === 0) return [];

    const fromMs = localToUtcMs(appliedFrom);
    const toMs = localToUtcMs(appliedTo);
    const fromBound = fromMs ?? -Infinity;
    const toBound = toMs ?? Infinity;

    return items.filter((item) => {
      const itemMs = itemUtcMs(item.timestampUtc);
      return itemMs >= fromBound && itemMs <= toBound;
    });
  }, [data?.items, appliedFrom, appliedTo]);

  const totalCount = data?.items?.length ?? 0;
  const hasData = data != null;
  const hasItems = (data?.items?.length ?? 0) > 0;
  const hasFilteredItems = filteredItems.length > 0;

  return (
    <Box>
      <Typography variant="h5" mb={2}>
        Forecast
      </Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Filters
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center" flexWrap="wrap">
          <TextField
            label="City"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            size="small"
            sx={{ minWidth: 180 }}
          />
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={loading || !city.trim()}
            >
              Search
            </Button>
            {loading && (
              <CircularProgress size={24} sx={{ flexShrink: 0 }} />
            )}
          </Box>
          {hasData && (
            <>
              <TextField
                label="From"
                type="datetime-local"
                size="small"
                value={fromLocal}
                onChange={(e) => setFromLocal(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                label="To"
                type="datetime-local"
                size="small"
                value={toLocal}
                onChange={(e) => setToLocal(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </>
          )}
        </Stack>
      </Paper>

      {hasData && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Total: {totalCount} | Filtered: {filteredItems.length}
        </Typography>
      )}

      {error && (
        <Alert severity="error" onClose={() => setError(null)} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 2, minHeight: 280 }}>
        {!hasData && !loading && !error && (
          <EmptyState variant="search" />
        )}

        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {hasData && !loading && !hasItems && (
          <EmptyState variant="noData" />
        )}

        {hasData && hasItems && !hasFilteredItems && (
          <EmptyState variant="noFilterMatch" />
        )}

        {hasData && hasFilteredItems && (
          <Stack spacing={3}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Chart
              </Typography>
              <ForecastChart items={filteredItems} />
            </Box>
            <Box>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Forecast table
              </Typography>
              <TableContainer component={Paper} variant="outlined">
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Time (local)</TableCell>
                      <TableCell align="right">Temp (°C)</TableCell>
                      <TableCell align="right">Humidity (%)</TableCell>
                      <TableCell align="right">Wind (m/s)</TableCell>
                      <TableCell>Condition</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredItems.map((x) => (
                      <TableRow key={x.timestampUtc}>
                        <TableCell>{formatLocalDate(x.timestampUtc)}</TableCell>
                        <TableCell align="right">
                          {x.temperatureC.toFixed(1)}
                        </TableCell>
                        <TableCell align="right">{x.humidity}</TableCell>
                        <TableCell align="right">
                          {x.windSpeedMps.toFixed(1)}
                        </TableCell>
                        <TableCell sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                          {x.icon ? (
                            <img
                              src={getOpenWeatherIconUrl(x.icon)}
                              alt={x.conditionText || "Weather"}
                              width={40}
                              height={40}
                              loading="lazy"
                            />
                          ) : null}
                          <span>{x.conditionText}</span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Box>
          </Stack>
        )}
      </Paper>
    </Box>
  );
}
