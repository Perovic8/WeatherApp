import {
  Box,
  Typography,
  Alert,
  CircularProgress,
  Paper,
  Stack,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { useSearchHistory } from "../features/history/useSearchHistory";
import { computeStats } from "../features/stats/computeStats";
import { ConditionDistributionChart } from "../features/stats/components/ConditionDistributionChart";

export default function StatsPage() {
  const { data, loading, error, refetch } = useSearchHistory();

  const is401 = error === "Session expired, please log in again.";
  const hasData = Array.isArray(data) && data.length > 0;
  const stats = hasData ? computeStats(data) : computeStats([]);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Stats
      </Typography>

      {error && (
        <Alert
          severity={is401 ? "warning" : "error"}
          onClose={() => refetch()}
          sx={{ mb: 2 }}
        >
          {error}
        </Alert>
      )}

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {!loading && !error && !hasData && (
        <Paper sx={{ p: 3, textAlign: "center" }}>
          <Typography color="text.secondary">
            No search history yet. Use Forecast to search cities, then come back
            here for statistics.
          </Typography>
        </Paper>
      )}

      {!loading && !error && hasData && (
        <Stack spacing={3}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 2, height: "100%" }}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Top 3 cities
                </Typography>
                {stats.top3Cities.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    No data
                  </Typography>
                ) : (
                  <TableContainer>
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>City</TableCell>
                          <TableCell align="right">Searches</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {stats.top3Cities.map((row) => (
                          <TableRow key={row.city}>
                            <TableCell>{row.city}</TableCell>
                            <TableCell align="right">{row.count}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 2, height: "100%" }}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Latest 3 searches
                </Typography>
                {stats.latest3.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    No data
                  </Typography>
                ) : (
                  <List dense disablePadding>
                    {stats.latest3.map((row) => (
                      <ListItem key={row.id} disablePadding sx={{ py: 0.5 }}>
                        <ListItemText
                          primary={row.city}
                          secondary={
                            <>
                              {row.searchedAtLocal}
                              {row.condition && ` · ${row.condition}`}
                            </>
                          }
                          primaryTypographyProps={{ variant: "body2" }}
                          secondaryTypographyProps={{ variant: "caption" }}
                        />
                      </ListItem>
                    ))}
                  </List>
                )}
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Paper sx={{ p: 2, height: "100%" }}>
                <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                  Condition distribution
                </Typography>
                <ConditionDistributionChart
                  distribution={stats.conditionDistribution}
                />
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      )}
    </Box>
  );
}
