export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
}

export interface AuthUser {
  id: string
  email: string
  firstName: string
  lastName: string
  phone: string
  avatar?: string
  isKycVerified: boolean
  kycLevel: KycLevel
  twoFactorEnabled: boolean
  createdAt: string
}

export type KycLevel = "none" | "pending" | "basic" | "advanced"

export interface AuthResponse {
  user: AuthUser
  token: string
  refreshToken: string
}

export interface OtpPayload {
  email: string
  otp: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  token: string
  password: string
  confirmPassword: string
}

export interface BiometricAuthPayload {
  deviceId: string
  biometricToken: string
}
