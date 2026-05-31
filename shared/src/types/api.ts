export type ApiResponse<T = unknown> = {
  data: T;
  message: string;
  success: boolean;
};

export type ApiError = {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
};
