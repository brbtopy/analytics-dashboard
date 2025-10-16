export interface Metrics {
  revenue: number;
  users: number;
  conversionRate: number;
  bounceRate: number;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  label: string;
}

export interface CategoryData {
  name: string;
  value: number;
  percentage: number;
}

export interface UserGrowthData {
  month: string;
  users: number;
}

export interface AnalyticsData {
  metrics: Metrics;
  timeSeries: TimeSeriesData[];
  categories: CategoryData[];
  userGrowth: UserGrowthData[];
}

export interface AnalyticsState {
  data: AnalyticsData | null;
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

export interface ChartProps {
  data: any[];
  width?: number;
  height?: number;
  className?: string;
}

export interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
  className?: string;
}