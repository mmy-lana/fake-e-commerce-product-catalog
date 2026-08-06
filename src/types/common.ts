export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

export interface ApiError {
  message: string;
  statusCode?: number;
}

export type SortOrder = 'asc' | 'desc';

export interface PriceRange {
  min: number;
  max: number;
}

export interface BaseComponentProps {
  className?: string;
  style?: React.CSSProperties;
}