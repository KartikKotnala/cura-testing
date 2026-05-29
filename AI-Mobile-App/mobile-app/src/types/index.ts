export type UserRole = 'patient' | 'doctor';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  displayName?: string;
}

export interface AuthTokens {
  token: string;
  refreshToken: string;
}

export interface AuthResponse extends AuthTokens {
  user: User;
}

export interface AIInferenceRequest {
  prompt: string;
  context?: Record<string, unknown>;
}

export interface AIInferenceResponse {
  result: string;
  confidence?: number;
  modelVersion?: string;
}
