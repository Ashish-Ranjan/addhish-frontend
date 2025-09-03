/**
 * Simple Authentication Service for Visual Testing
 * Provides basic auth methods without complex GraphQL dependencies
 */

export interface LoginResult {
  success: boolean;
  error?: string;
  data?: {
    user: {
      id: string;
      name: string;
      email: string;
    };
    sessionId: string;
  };
}

export interface LoginInput {
  email: string;
  password: string;
}

export class SimpleAuthService {
  private static instance: SimpleAuthService;
  private currentUser: any = null;

  static getInstance(): SimpleAuthService {
    if (!SimpleAuthService.instance) {
      SimpleAuthService.instance = new SimpleAuthService();
    }
    return SimpleAuthService.instance;
  }

  static isAuthenticated(): boolean {
    return localStorage.getItem('auth_token') !== null;
  }

  async login(credentials: LoginInput): Promise<LoginResult> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Simple validation
    if (!credentials.email || !credentials.password) {
      return {
        success: false,
        error: 'Email and password are required'
      };
    }

    if (!credentials.email.includes('@')) {
      return {
        success: false,
        error: 'Invalid email format'
      };
    }

    if (credentials.password.length < 6) {
      return {
        success: false,
        error: 'Password must be at least 6 characters'
      };
    }

    // Mock successful login
    const mockUser = {
      id: '1',
      name: 'Test User',
      email: credentials.email,
    };

    // Store mock token
    localStorage.setItem('auth_token', 'mock_token_' + Date.now());
    localStorage.setItem('user_data', JSON.stringify(mockUser));

    this.currentUser = mockUser;

    return {
      success: true,
      data: {
        user: mockUser,
        sessionId: 'session_' + Date.now()
      }
    };
  }

  async logout(): Promise<void> {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    this.currentUser = null;
  }

  getCurrentUser(): any {
    if (this.currentUser) {
      return this.currentUser;
    }

    const userData = localStorage.getItem('user_data');
    if (userData) {
      try {
        this.currentUser = JSON.parse(userData);
        return this.currentUser;
      } catch (e) {
        localStorage.removeItem('user_data');
      }
    }

    return null;
  }
}

export const simpleAuthService = SimpleAuthService.getInstance();