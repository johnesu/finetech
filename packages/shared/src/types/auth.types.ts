export interface LoginDto {
  email: string;
  password: string;
  deviceInfo?: DeviceInfoDto;
}

export interface RegisterDto {
  email: string;
  phoneNumber: string;
  firstName: string;
  lastName: string;
  password: string;
  confirmPassword: string;
  referralCode?: string;
}

export interface ForgotPasswordDto {
  email: string;
}

export interface ResetPasswordDto {
  token: string;
  password: string;
  confirmPassword: string;
}

export interface VerifyEmailDto {
  token: string;
}

export interface VerifyOtpDto {
  otp: string;
  purpose: OtpPurpose;
}

export enum OtpPurpose {
  EMAIL_VERIFICATION = 'EMAIL_VERIFICATION',
  PHONE_VERIFICATION = 'PHONE_VERIFICATION',
  PASSWORD_RESET = 'PASSWORD_RESET',
  LOGIN_2FA = 'LOGIN_2FA',
  TRANSACTION_CONFIRM = 'TRANSACTION_CONFIRM',
}

export interface AuthResponse {
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    kycStatus: string;
    kycLevel: string;
  };
  tokens: TokenPair;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: string;
  permissions: string[];
  iat?: number;
  exp?: number;
}

export interface JwtRefreshPayload {
  sub: string;
  tokenId: string;
  iat?: number;
  exp?: number;
}

export interface RefreshTokenDto {
  refreshToken: string;
}

export interface Enable2faDto {
  method: 'app' | 'sms' | 'email';
  phoneNumber?: string;
}

export interface Verify2faDto {
  token: string;
  code: string;
}

export interface DeviceInfoDto {
  deviceName: string;
  deviceType: string;
  os: string;
  browser: string;
  ipAddress: string;
}

export interface LoginAttempt {
  id: string;
  userId?: string;
  email: string;
  ipAddress: string;
  userAgent?: string;
  success: boolean;
  failureReason?: string;
  createdAt: string;
}
