/**
 * API Client Base
 * 
 * Base class cho tất cả API clients.
 * Cung cấp common functionality như error handling, interceptors, etc.
 */

export interface ApiResponse<T> {
    data: T;
    status: number;
    message?: string;
}

export interface ApiError {
    message: string;
    status: number;
    errors?: Record<string, string[]>;
}

export class ApiClient {
    private baseURL: string;

    constructor(baseURL: string = '/api') {
        this.baseURL = baseURL;
    }

    /**
     * GET request
     */
    async get<T>(endpoint: string): Promise<T> {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw await this.handleError(response);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            throw this.transformError(error);
        }
    }

    /**
     * POST request
     */
    async post<T, D = unknown>(endpoint: string, data: D): Promise<T> {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw await this.handleError(response);
            }

            const result = await response.json();
            return result;
        } catch (error) {
            throw this.transformError(error);
        }
    }

    /**
     * PUT request
     */
    async put<T, D = unknown>(endpoint: string, data: D): Promise<T> {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                throw await this.handleError(response);
            }

            const result = await response.json();
            return result;
        } catch (error) {
            throw this.transformError(error);
        }
    }

    /**
     * DELETE request
     */
    async delete<T>(endpoint: string): Promise<T> {
        try {
            const response = await fetch(`${this.baseURL}${endpoint}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            if (!response.ok) {
                throw await this.handleError(response);
            }

            const result = await response.json();
            return result;
        } catch (error) {
            throw this.transformError(error);
        }
    }

    /**
     * Handle HTTP errors
     */
    private async handleError(response: Response): Promise<ApiError> {
        let errorData: any;

        try {
            errorData = await response.json();
        } catch {
            errorData = { message: response.statusText };
        }

        return {
            message: errorData.message || 'An error occurred',
            status: response.status,
            errors: errorData.errors,
        };
    }

    /**
     * Transform errors to consistent format
     */
    private transformError(error: any): Error {
        if (error instanceof Error) {
            return error;
        }

        return new Error(error.message || 'Unknown error occurred');
    }
}
