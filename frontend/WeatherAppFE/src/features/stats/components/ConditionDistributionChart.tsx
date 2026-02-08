import { Paper, Typography, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { ConditionCount } from "../computeStats";

const COLORS = [
  "#1976d2",
  "#2e7d32",
  "#ed6c02",
  "#9c27b0",
  "#0288d1",
  "#c62828",
  "#5d4037",
  "#616161",
];

interface ConditionDistributionChartProps {
  distribution: ConditionCount[];
}

export function ConditionDistributionChart({
  distribution,
}: ConditionDistributionChartProps) {
  if (distribution.length === 0) {
    return (
      <Paper sx={{ p: 2 }}>
        <Typography color="text.secondary" textAlign="center" py={2}>
          No condition data yet
        </Typography>
      </Paper>
    );
  }

  const chartData = distribution.map((d) => ({
    name: d.condition,
    value: d.count,
  }));

  return (
    <>
      <Paper sx={{ p: 2, mb: 2 }}>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>
          Condition distribution
        </Typography>
        <ResponsiveContainer width="100%" height={260}>
          <PieChart margin={{ top: 8, right: 8, left: 8, bottom: 8 }}>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, percent }) =>
                `${name} ${((percent ?? 0) * 100).toFixed(0)}%`
              }
              labelLine
            >
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number | undefined) => [value ?? 0, "Searches"]}
              contentStyle={{ fontSize: 12 }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </Paper>
      <TableContainer component={Paper} sx={{ overflow: "hidden" }}>
        <Table size="small" aria-label="Condition distribution">
          <TableHead>
            <TableRow>
              <TableCell>Condition</TableCell>
              <TableCell align="right">Count</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {distribution.map((row) => (
              <TableRow key={row.condition}>
                <TableCell>{row.condition}</TableCell>
                <TableCell align="right">{row.count}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </>
  );
}
