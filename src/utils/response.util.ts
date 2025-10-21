export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  pagination?: {
    limit: number;
    offset: number;
    total: number;
    hasMore: boolean;
  };
}

export class ResponseUtil {
  static success<T>(data: T, message?: string): ApiResponse<T> {
    return {
      success: true,
      data,
      message
    };
  }

  static error(error: string, message?: string): ApiResponse {
    return {
      success: false,
      error,
      message
    };
  }

  static successWithPagination<T>(
    data: T[],
    pagination: {
      limit: number;
      offset: number;
      total: number;
      hasMore: boolean;
    },
    message?: string
  ): ApiResponse<T[]> {
    return {
      success: true,
      data,
      message,
      pagination
    };
  }
}

