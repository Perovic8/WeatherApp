import { useMemo, useState, useEffect } from "react";
import {
  Box,
  Typography,
  Alert,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useSearchHistory } from "../features/history/useSearchHistory";
import { formatLocalDate } from "../utils/dateUtils";
import type { SearchHistoryItemDto } from "../types/history";

const PAGE_SIZE_OPTIONS = [10, 20, 50] as const;

function sortedByNewestFirst(searches: SearchHistoryItemDto[]): SearchHistoryItemDto[] {
  return [...searches].sort(
    (a, b) => new Date(b.searchedAtUtc).getTime() - new Date(a.searchedAtUtc).getTime()
  );
}

export default function HistoryPage() {
  const { data, loading, error, refetch } = useSearchHistory();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const sortedSearches = useMemo(
    () => (Array.isArray(data) ? sortedByNewestFirst(data) : []),
    [data]
  );

  const totalCount = sortedSearches.length;
  const pageCount = Math.ceil(totalCount / pageSize) || 1;
  const visibleItems = useMemo(
    () =>
      sortedSearches.slice((page - 1) * pageSize, page * pageSize),
    [sortedSearches, page, pageSize]
  );

  // Reset to page 1 when dataset arrives (e.g. first load or refetch) or when pageSize changes
  useEffect(() => {
    if (data != null) setPage(1);
  }, [data]);

  const handlePageSizeChange = (newSize: number) => {
    setPageSize(newSize);
    setPage(1);
  };

  const hasItems = totalCount > 0;
  const rangeStart = totalCount === 0 ? 0 : (page - 1) * pageSize + 1;
  const rangeEnd = Math.min(page * pageSize, totalCount);

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 2 }}>
        History
      </Typography>

      {error && (
        <Alert severity="error" onClose={() => refetch()} sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 2, minHeight: 200 }}>
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {!loading && !error && !hasItems && (
          <Box
            sx={{
              py: 4,
              px: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              minHeight: 120,
            }}
          >
            <Typography color="text.secondary" textAlign="center">
              No searches yet. Go to Forecast and search a city.
            </Typography>
          </Box>
        )}

        {!loading && !error && hasItems && (
          <>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2, mb: 2, flexWrap: "wrap" }}>
              <FormControl size="small" sx={{ minWidth: 100 }} disabled={loading}>
                <InputLabel>Per page</InputLabel>
                <Select
                  value={pageSize}
                  label="Per page"
                  onChange={(e) => handlePageSizeChange(Number(e.target.value))}
                >
                  {PAGE_SIZE_OPTIONS.map((size) => (
                    <MenuItem key={size} value={size}>
                      {size}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Typography variant="body2" color="text.secondary">
                Showing {rangeStart}–{rangeEnd} of {totalCount}
              </Typography>
            </Box>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><strong>City</strong></TableCell>
                    <TableCell><strong>Searched at (local)</strong></TableCell>
                    <TableCell align="right"><strong>Temp (°C)</strong></TableCell>
                    <TableCell><strong>Condition</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visibleItems.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>{row.city}</TableCell>
                      <TableCell>{formatLocalDate(row.searchedAtUtc)}</TableCell>
                      <TableCell align="right">
                        {row.summaryTemperatureC != null
                          ? Number(row.summaryTemperatureC).toFixed(1)
                          : "—"}
                      </TableCell>
                      <TableCell>
                        {row.summaryConditionText || row.summaryConditionCategory || "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <Pagination
                count={pageCount}
                page={page}
                onChange={(_, p) => setPage(p)}
                color="primary"
                disabled={loading}
                showFirstButton
                showLastButton
              />
            </Box>
          </>
        )}
      </Paper>
    </Box>
  );
}
