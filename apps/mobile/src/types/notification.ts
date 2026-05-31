export type NotificationType = "transaction" | "security" | "promotion" | "system"
export type NotificationPriority = "low" | "medium" | "high"

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  priority: NotificationPriority
  title: string
  message: string
  isRead: boolean
  actionUrl?: string
  metadata?: Record<string, string>
  createdAt: string
}

export interface NotificationPreferences {
  pushEnabled: boolean
  emailEnabled: boolean
  smsEnabled: boolean
  transactionAlerts: boolean
  securityAlerts: boolean
  marketingEmails: boolean
}
