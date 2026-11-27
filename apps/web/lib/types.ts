export type EventStatus =
  | 'UPCOMING'
  | 'REGISTRATION_OPEN'
  | 'REGISTRATION_CLOSED'
  | 'COMPLETED'
  | 'CANCELLED';

export type RegistrationStatus =
  | 'DRAFT'
  | 'PENDING_PAYMENT'
  | 'CONFIRMED'
  | 'CANCELLED'
  | 'REJECTED';

export type PaymentStatus =
  | 'UNPAID'
  | 'PENDING'
  | 'PAID'
  | 'FAILED'
  | 'CANCELLED'
  | 'REFUNDED';

export type EligibilityStatus = 'PENDING_REVIEW' | 'APPROVED' | 'FLAGGED';

export type AdminRole =
  | 'SUPER_ADMIN'
  | 'EVENT_MANAGER'
  | 'FINANCE_MANAGER'
  | 'REGISTRATION_STAFF'
  | 'CHECKIN_STAFF';

export interface ThezarEvent {
  id: string;
  slug: string;
  code: string;
  name: string;
  tamilName?: string | null;
  tagline?: string | null;
  description: string;
  coverImageUrl?: string | null;
  eventDate?: string | null; // ISO date YYYY-MM-DD or null (To Be Announced)
  eventStartTime?: string | null;
  eventEndTime?: string | null;
  timezone: string;
  venueName?: string | null;
  venueAddress?: string | null;
  registrationFeePaise: number;
  currency: string;
  registrationOpenAt?: string | null;
  registrationCloseAt?: string | null;
  status: EventStatus;
  isFeatured: boolean;
  announcementBarText?: string | null;
  eligibilitySummary?: string | null;
  rulesSummary?: string | null;
  highlights: Array<{ title: string; description: string }>;
  updatedAt: string;
}

export interface EventCategory {
  id: string;
  eventId: string;
  slug: string;
  name: string;
  tamilName?: string | null;
  description: string;
  imageUrl?: string | null;
  eligibility?: string | null;
  participationInstructions?: string | null;
  preparationRequirements?: string | null;
  judgingCriteria: string[];
  rules?: string | null;
  isPublished: boolean;
  isDraft: boolean;
  registrationOpen: boolean;
  displayOrder: number;
}

export interface ScheduleItem {
  id: string;
  eventId: string;
  activityName: string;
  activityDate?: string | null;
  startTime?: string | null;
  endTime?: string | null;
  location?: string | null;
  description?: string | null;
  status: 'PROPOSED' | 'CONFIRMED' | 'LIVE' | 'COMPLETED' | 'DELAYED';
  displayOrder: number;
}

export interface UserAccount {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  role: 'PARTICIPANT' | AdminRole;
  phoneVerified: boolean;
  createdAt: string;
}

export interface EventRegistration {
  id: string;
  registrationCode: string; // THZ-CT-000001
  eventId: string;
  userId: string;
  categoryId?: string | null;
  categoryName?: string | null;
  fullName: string;
  phone: string;
  email: string;
  district: string;
  city: string;
  dateOfBirth?: string | null;
  guardianName?: string | null;
  guardianPhone?: string | null;
  cakeName?: string | null;
  experienceLevel?: string | null;
  participantDescription?: string | null;
  specialRequirements?: string | null;
  feePaise: number;
  currency: string;
  status: RegistrationStatus;
  paymentStatus: PaymentStatus;
  eligibilityStatus: EligibilityStatus;
  policyVersionAccepted?: string | null;
  consentAcceptedAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentOrder {
  id: string;
  registrationId: string;
  userId: string;
  gateway: 'RAZORPAY';
  gatewayOrderId: string;
  amountPaise: number;
  currency: string;
  receiptNumber: string;
  status: 'CREATED' | 'ATTEMPTED' | 'PAID' | 'FAILED' | 'CANCELLED';
  isTestMode: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentTransaction {
  id: string;
  paymentOrderId: string;
  registrationId: string;
  registrationCode: string;
  userId: string;
  participantName: string;
  gateway: 'RAZORPAY';
  gatewayOrderId: string;
  gatewayPaymentId?: string | null;
  amountPaise: number;
  currency: string;
  method?: string | null;
  status: 'PENDING' | 'CAPTURED' | 'FAILED' | 'CANCELLED' | 'REFUNDED';
  verifiedVia?: 'SIGNATURE' | 'WEBHOOK' | 'RECONCILE' | null;
  failureReason?: string | null;
  paidAt?: string | null;
  createdAt: string;
}

export interface EventPass {
  id: string;
  registrationId: string;
  registrationCode: string;
  eventId: string;
  userId: string;
  passToken: string; // Opaque cryptographically random token
  status: 'ACTIVE' | 'REVOKED' | 'USED';
  issuedAt: string;
}

export interface AttendanceRecord {
  id: string;
  eventId: string;
  registrationId: string;
  registrationCode: string;
  participantName: string;
  categoryName?: string | null;
  passId: string;
  checkedInBy?: string | null;
  checkInMethod: 'QR_SCAN' | 'MANUAL_ID';
  checkedInAt: string;
}

export interface Announcement {
  id: string;
  eventId?: string | null;
  title: string;
  message: string;
  status: 'DRAFT' | 'PUBLISHED';
  isPinned: boolean;
  publishedAt?: string | null;
  createdAt: string;
}

export interface GalleryImage {
  id: string;
  eventId?: string | null;
  title: string;
  caption?: string | null;
  category: 'Cake Creations' | 'Baking Moments' | 'Cake Art' | 'Event Highlights';
  imageUrl: string;
  isPromotional: boolean;
  isPublished: boolean;
  displayOrder: number;
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  registrationCode?: string | null;
  category: string;
  subject: string;
  message: string;
  consentAccepted: boolean;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  adminNotes?: string | null;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorId?: string | null;
  actorRole?: string | null;
  action: string;
  entityType: string;
  entityId?: string | null;
  details: Record<string, unknown>;
  createdAt: string;
}
