import { Box, Typography } from "@mui/material";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import InboxOutlined from "@mui/icons-material/InboxOutlined";
import FilterNoneOutlined from "@mui/icons-material/FilterNoneOutlined";

type EmptyStateVariant = "search" | "noData" | "noFilterMatch";

const config: Record<
  EmptyStateVariant,
  { message: string; Icon: React.ComponentType<{ sx?: object }> }
> = {
  search: {
    message: "Search for a city to see forecast",
    Icon: SearchOutlined,
  },
  noData: {
    message: "No forecast data returned.",
    Icon: InboxOutlined,
  },
  noFilterMatch: {
    message: "No items match your filters",
    Icon: FilterNoneOutlined,
  },
};

interface EmptyStateProps {
  variant: EmptyStateVariant;
}

export function EmptyState({ variant }: EmptyStateProps) {
  const { message, Icon } = config[variant];
  return (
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
      <Icon sx={{ fontSize: 40, color: "text.secondary", mb: 1 }} />
      <Typography color="text.secondary" textAlign="center">
        {message}
      </Typography>
    </Box>
  );
}
