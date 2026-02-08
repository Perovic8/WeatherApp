import { Paper, Typography } from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { ForecastItemDto } from "../../types/weather";
import { formatLocalDate } from "../../utils/dateUtils";

export type ChartDataPoint = {
  timeLabel: string;
  timeLocal: string;
  temperatureC: number;
  humidity: number;
  conditionText: string;
};

function itemsToChartData(items: ForecastItemDto[]): ChartDataPoint[] {
  return items.map((item) => ({
    timeLabel: formatLocalDate(item.timestampUtc, {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }),
    timeLocal: formatLocalDate(item.timestampUtc),
    temperatureC: Number(item.temperatureC) ?? 0,
    humidity: Number(item.humidity) ?? 0,
    conditionText: item.conditionText ?? "",
  }));
}

const CHART_HEIGHT = 300;

interface ForecastChartProps {
  items: ForecastItemDto[];
}

export function ForecastChart({ items }: ForecastChartProps) {
  const chartData = itemsToChartData(items);

  if (items.length === 0) {
    return (
      <Paper sx={{ p: 2, mt: 2 }}>
        <Typography color="text.secondary" textAlign="center" py={4}>
          No data matches filter
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 2, mt: 2 }}>
      <Typography variant="subtitle2" color="text.secondary" gutterBottom>
        Temperature & humidity
      </Typography>
      <ResponsiveContainer width="100%" height={CHART_HEIGHT}>
        <LineChart
          data={chartData}
          margin={{ top: 8, right: 16, left: 8, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            dataKey="timeLabel"
            tick={{ fontSize: 11 }}
            interval="preserveStartEnd"
          />
          <YAxis
            yAxisId="temp"
            tick={{ fontSize: 11 }}
            label={{
              value: "°C",
              angle: 0,
              position: "insideTopRight",
              style: { fontSize: 10 },
            }}
          />
          <YAxis
            yAxisId="humidity"
            orientation="right"
            tick={{ fontSize: 11 }}
            domain={[0, 100]}
            label={{
              value: "%",
              angle: 0,
              position: "insideTopRight",
              style: { fontSize: 10 },
            }}
          />
          <Tooltip
            formatter={(value: number | undefined, name: string | undefined) => {
              const v = value ?? 0;
              const n = name ?? "";
              if (n === "temperatureC") return [`${Number(v).toFixed(1)} °C`, "Temp"];
              if (n === "humidity") return [`${v} %`, "Humidity"];
              return [v, n];
            }}
            labelFormatter={(_, payload) => {
              const point = (payload?.[0] as { payload?: ChartDataPoint })?.payload;
              if (!point) return "";
              return (
                <>
                  <div>{point.timeLocal}</div>
                  {point.conditionText ? (
                    <div style={{ marginTop: 4 }}>{point.conditionText}</div>
                  ) : null}
                </>
              );
            }}
            contentStyle={{ fontSize: 12 }}
          />
          <Legend />
          <Line
            yAxisId="temp"
            type="monotone"
            dataKey="temperatureC"
            name="Temp (°C)"
            stroke="#1976d2"
            strokeWidth={2}
            dot={{ r: 3 }}
            connectNulls
          />
          <Line
            yAxisId="humidity"
            type="monotone"
            dataKey="humidity"
            name="Humidity (%)"
            stroke="#ed6c02"
            strokeWidth={1.5}
            dot={{ r: 2 }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </Paper>
  );
}
