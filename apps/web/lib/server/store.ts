import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type {
  Announcement,
  AttendanceRecord,
  AuditLog,
  ContactEnquiry,
  EventCategory,
  EventPass,
  EventRegistration,
  GalleryImage,
  PaymentOrder,
  PaymentTransaction,
  ScheduleItem,
  ThezarEvent,
  UserAccount,
} from '../types';
import { CAKE_THIRUVILA_CONFIG } from '../brand';
import { generateOpaquePassToken } from './crypto';

interface OtpChallenge {
  phone: string;
  otpHash: string;
  expiresAt: number;
  attempts: number;
  lastSentAt: number;
  fullName?: string;
  email?: string;
}

interface StoreData {
  regCounter: number;
  events: ThezarEvent[];
  categories: EventCategory[];
  schedules: ScheduleItem[];
  users: UserAccount[];
  registrations: EventRegistration[];
  paymentOrders: PaymentOrder[];
  payments: PaymentTransaction[];
  passes: EventPass[];
  attendance: AttendanceRecord[];
  announcements: Announcement[];
  gallery: GalleryImage[];
  enquiries: ContactEnquiry[];
  auditLogs: AuditLog[];
  otpChallenges: Record<string, OtpChallenge>;
  policyApproved: boolean;
}

const DATA_FILE = path.join(process.cwd(), '.thezar-store.json');

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  return Boolean(url && key && !url.includes('mock.supabase.co') && !key.includes('mock-'));
}

export function getSupabaseAdmin(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null;
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL)!;
  const key = (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY)!;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function createInitialSeed(): StoreData {
  const now = new Date().toISOString();
  const cakeEventId = 'evt-cake-thiruvila-2026';
  const legacyEventId = 'evt-thezar-culinary-2026';

  return {
    regCounter: 0,
    policyApproved: true,
    events: [
      {
        id: cakeEventId,
        slug: CAKE_THIRUVILA_CONFIG.slug,
        code: CAKE_THIRUVILA_CONFIG.code,
        name: CAKE_THIRUVILA_CONFIG.name,
        tamilName: CAKE_THIRUVILA_CONFIG.tamilName,
        tagline: CAKE_THIRUVILA_CONFIG.tagline,
        description:
          'Step into a world of sweetness, creativity and celebration. THEZAR proudly presents Cake Thiruvila, a festival dedicated to the art of baking, bringing together passionate bakers, creative minds and cake enthusiasts.',
        coverImageUrl: '/images/cake-thiruvila/hero-cake.jpg',
        eventDate: null,
        eventStartTime: null,
        eventEndTime: null,
        timezone: 'Asia/Kolkata',
        venueName: 'Kovilpatti, Tamil Nadu',
        venueAddress: null,
        registrationFeePaise: CAKE_THIRUVILA_CONFIG.feePaise,
        currency: 'INR',
        registrationOpenAt: now,
        registrationCloseAt: null,
        status: 'REGISTRATION_OPEN',
        isFeatured: true,
        announcementBarText: CAKE_THIRUVILA_CONFIG.announcementDefault,
        eligibilitySummary:
          'Open to passionate bakers, home bakers, culinary students and cake artists. Subject to officially approved event eligibility guidelines.',
        rulesSummary:
          'Participants must adhere to food safety, hygiene, original craftsmanship, and full ingredient & allergen disclosure guidelines.',
        highlights: [
          {
            title: 'Cake Competition',
            description: 'Showcase your baking talent and signature creations.',
          },
          {
            title: 'Creative Cake Art',
            description: 'Celebrate imagination through extraordinary edible designs.',
          },
          {
            title: 'Cake Showcase',
            description: 'Discover inspiring creations and delightful flavours.',
          },
          {
            title: 'Talent Recognition',
            description: 'Celebrate the passion and craftsmanship behind every creation.',
          },
        ],
        updatedAt: now,
      },
      {
        id: legacyEventId,
        slug: 'tamil-nadu-culinary-championship-archive',
        code: 'CC',
        name: 'Tamil Nadu Culinary Championship (Archive)',
        tamilName: 'தமிழ்நாடு சமையல் பெருவிழா',
        tagline: 'Celebrating Regional Culinary Heritage.',
        description:
          'Historical THEZAR multi-district culinary championship celebrating traditional recipes across Tamil Nadu. Preserved in the THEZAR archive.',
        coverImageUrl: '/cooking-hero-stage.jpg',
        eventDate: null,
        eventStartTime: null,
        eventEndTime: null,
        timezone: 'Asia/Kolkata',
        venueName: 'Tirunelveli & Chennai Archive',
        venueAddress: null,
        registrationFeePaise: 0,
        currency: 'INR',
        status: 'COMPLETED',
        isFeatured: false,
        announcementBarText: null,
        eligibilitySummary: 'Historical championship record.',
        rulesSummary: 'Historical championship archive.',
        highlights: [],
        updatedAt: now,
      },
    ],
    categories: [
      {
        id: 'cat-classic-cake-baking',
        eventId: cakeEventId,
        slug: 'classic-cake-baking',
        name: 'Classic Cake Baking',
        tamilName: 'பாரம்பரிய கேக் பேக்கிங்',
        description:
          'Celebrate timeless flavours, perfect textures and the fundamentals of exceptional baking.',
        imageUrl: '/images/cake-thiruvila/cake-showcase.jpg',
        eligibility:
          'Open to home bakers, enthusiasts and aspiring pastry cooks (Draft: subject to final company approval).',
        participationInstructions:
          'Prepare and present a classic sponge, butter, fruit, or chocolate cake showcasing clean crumb and balanced flavour.',
        preparationRequirements:
          'Participants must bring their finished creation ready for display and tasting along with an ingredient & allergen card.',
        judgingCriteria: [
          'Flavour & Balance',
          'Crumb & Texture',
          'Baking Technique',
          'Hygiene & Presentation',
        ],
        rules:
          'All ingredients must be food-grade and freshly prepared. Full ingredient disclosure is mandatory.',
        isPublished: true,
        isDraft: true,
        registrationOpen: true,
        displayOrder: 1,
      },
      {
        id: 'cat-creative-theme-cakes',
        eventId: cakeEventId,
        slug: 'creative-theme-cakes',
        name: 'Creative Theme Cakes',
        tamilName: 'கருப்பொருள் கேக் கலை',
        description:
          'Transform your imagination into edible art through unique concepts, themes and extraordinary designs.',
        imageUrl: '/images/cake-thiruvila/hero-cake.jpg',
        eligibility:
          'Open to creative bakers and theme cake designers (Draft: subject to final company approval).',
        participationInstructions:
          'Design an original themed cake telling a visual story through structure, colour harmony and edible elements.',
        preparationRequirements:
          'All decorative elements should be edible unless structurally required (non-edible supports must be clearly declared).',
        judgingCriteria: [
          'Originality & Theme',
          'Visual Impact',
          'Craftsmanship',
          'Flavour & Taste',
        ],
        rules: 'Pre-approved theme concepts must remain family-friendly and culturally respectful.',
        isPublished: true,
        isDraft: true,
        registrationOpen: true,
        displayOrder: 2,
      },
      {
        id: 'cat-cake-decoration-artistry',
        eventId: cakeEventId,
        slug: 'cake-decoration-artistry',
        name: 'Cake Decoration & Artistry',
        tamilName: 'கேக் அலங்காரக் கலை',
        description: 'Showcase precision, artistic expression and decorative craftsmanship.',
        imageUrl: '/images/cake-thiruvila/sugar-artistry.jpg',
        eligibility:
          'Open to cake decorators, sugar artists and piping specialists (Draft: subject to final company approval).',
        participationInstructions:
          'Demonstrate mastery in buttercream piping, fondant work, sugar flowers, palette knife artistry or royal icing.',
        preparationRequirements:
          'Present a decorated showpiece cake with clean finishing, proportion and refined colour balance.',
        judgingCriteria: [
          'Precision & Technique',
          'Artistic Expression',
          'Finishing & Neatness',
          'Colour & Composition',
        ],
        rules: 'Handmade decorative details are strongly encouraged; commercial toppers should be minimized.',
        isPublished: true,
        isDraft: true,
        registrationOpen: true,
        displayOrder: 3,
      },
      {
        id: 'cat-innovative-specialty-cakes',
        eventId: cakeEventId,
        slug: 'innovative-specialty-cakes',
        name: 'Innovative & Specialty Cakes',
        tamilName: 'புதுமை மற்றும் சிறப்பு கேக்குகள்',
        description:
          'Explore distinctive ingredients, alternative recipes and innovative approaches to cake making.',
        imageUrl: '/images/cake-thiruvila/artisan-decorating.jpg',
        eligibility:
          'Open to culinary innovators, millet/heritage bakers and specialty diet bakers (Draft: subject to final company approval).',
        participationInstructions:
          'Present a unique cake featuring regional flavours, millets, eggless mastery, or innovative patisserie techniques.',
        preparationRequirements:
          'Include a clear recipe concept note highlighting the specialty ingredients and nutritional or flavour innovation.',
        judgingCriteria: [
          'Innovation & Concept',
          'Ingredient Harmony',
          'Taste & Texture',
          'Presentation',
        ],
        rules: 'Clearly label any allergen-free, vegan, millet-based or eggless claims.',
        isPublished: true,
        isDraft: true,
        registrationOpen: true,
        displayOrder: 4,
      },
    ],
    schedules: [
      {
        id: 'sch-1',
        eventId: cakeEventId,
        activityName: 'Participant Check-In',
        activityDate: null,
        startTime: 'To Be Announced',
        endTime: null,
        location: 'Registration Desk',
        description: 'Verify your Digital QR Event Pass and receive your participant badge.',
        status: 'PROPOSED',
        displayOrder: 1,
      },
      {
        id: 'sch-2',
        eventId: cakeEventId,
        activityName: 'Inauguration',
        activityDate: null,
        startTime: 'To Be Announced',
        endTime: null,
        location: 'Main Stage',
        description: 'Official opening ceremony of Cake Thiruvila by THEZAR.',
        status: 'PROPOSED',
        displayOrder: 2,
      },
      {
        id: 'sch-3',
        eventId: cakeEventId,
        activityName: 'Participant Briefing',
        activityDate: null,
        startTime: 'To Be Announced',
        endTime: null,
        location: 'Exhibition Arena',
        description: 'Orientation on display stations, allergen cards and judging flow.',
        status: 'PROPOSED',
        displayOrder: 3,
      },
      {
        id: 'sch-4',
        eventId: cakeEventId,
        activityName: 'Cake Competition & Showcase',
        activityDate: null,
        startTime: 'To Be Announced',
        endTime: null,
        location: 'Exhibition Arena',
        description: 'Public showcase and presentation of creations across approved categories.',
        status: 'PROPOSED',
        displayOrder: 4,
      },
      {
        id: 'sch-5',
        eventId: cakeEventId,
        activityName: 'Evaluation',
        activityDate: null,
        startTime: 'To Be Announced',
        endTime: null,
        location: 'Judging Zone',
        description: 'Assessment of creations based on published judging criteria.',
        status: 'PROPOSED',
        displayOrder: 5,
      },
      {
        id: 'sch-6',
        eventId: cakeEventId,
        activityName: 'Celebration & Closing Ceremony',
        activityDate: null,
        startTime: 'To Be Announced',
        endTime: null,
        location: 'Main Stage',
        description: 'Community celebration, recognition and closing remarks.',
        status: 'PROPOSED',
        displayOrder: 6,
      },
    ],
    users: [],
    registrations: [],
    paymentOrders: [],
    payments: [],
    passes: [],
    attendance: [],
    announcements: [
      {
        id: 'ann-1',
        eventId: cakeEventId,
        title: 'Registrations Open for Cake Thiruvila',
        message:
          'Online registrations for Cake Thiruvila (கேக் திருவிழா) are now open! Complete your registration for ₹100 and access your Digital Event Pass from your dashboard.',
        status: 'PUBLISHED',
        isPinned: true,
        publishedAt: now,
        createdAt: now,
      },
    ],
    gallery: [
      {
        id: 'gal-1',
        eventId: cakeEventId,
        title: 'Three-Tiered Ivory & Burgundy Celebration Cake',
        caption: 'Promotional Showcase: Delicate buttercream, edible gold leaf, and crimson florals.',
        category: 'Cake Creations',
        imageUrl: '/images/cake-thiruvila/hero-cake.jpg',
        isPromotional: true,
        isPublished: true,
        displayOrder: 1,
      },
      {
        id: 'gal-2',
        eventId: cakeEventId,
        title: 'Artisan Piping & Gold Leaf Craftsmanship',
        caption: 'Promotional Showcase: Precision hand-piped buttercream and gold detailing.',
        category: 'Baking Moments',
        imageUrl: '/images/cake-thiruvila/artisan-decorating.jpg',
        isPromotional: true,
        isPublished: true,
        displayOrder: 2,
      },
      {
        id: 'gal-3',
        eventId: cakeEventId,
        title: 'Handcrafted Sugar Flowers & Chocolate Curls',
        caption: 'Promotional Showcase: Macro artistry in sugar craft and tempered chocolate.',
        category: 'Cake Art',
        imageUrl: '/images/cake-thiruvila/sugar-artistry.jpg',
        isPromotional: true,
        isPublished: true,
        displayOrder: 3,
      },
      {
        id: 'gal-4',
        eventId: cakeEventId,
        title: 'Curated Cake Exhibition Display',
        caption: 'Promotional Showcase: Assorted classic and specialty cakes prepared for display.',
        category: 'Event Highlights',
        imageUrl: '/images/cake-thiruvila/cake-showcase.jpg',
        isPromotional: true,
        isPublished: true,
        displayOrder: 4,
      },
    ],
    enquiries: [],
    auditLogs: [],
    otpChallenges: {},
  };
}

function readStore(): StoreData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return JSON.parse(raw) as StoreData;
    }
  } catch (err) {
    console.error('[THEZAR Store] Failed to read store file, re-seeding:', err);
  }
  const seed = createInitialSeed();
  writeStore(seed);
  return seed;
}

function writeStore(data: StoreData): void {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('[THEZAR Store] Failed to persist store file:', err);
  }
}

export function getStore(): StoreData {
  return readStore();
}

export function updateStore(mutator: (data: StoreData) => void): StoreData {
  const data = readStore();
  mutator(data);
  writeStore(data);
  return data;
}

export function generateNextRegistrationCode(data: StoreData, eventCode: string): string {
  data.regCounter += 1;
  const padded = String(data.regCounter).padStart(6, '0');
  return `THZ-${eventCode.toUpperCase()}-${padded}`;
}

export function issuePassForRegistration(
  data: StoreData,
  registration: EventRegistration
): EventPass {
  const existing = data.passes.find((p) => p.registrationId === registration.id);
  if (existing) return existing;

  const pass: EventPass = {
    id: crypto.randomUUID(),
    registrationId: registration.id,
    registrationCode: registration.registrationCode,
    eventId: registration.eventId,
    userId: registration.userId,
    passToken: generateOpaquePassToken(),
    status: 'ACTIVE',
    issuedAt: new Date().toISOString(),
  };
  data.passes.push(pass);
  return pass;
}

export function appendAuditLog(
  data: StoreData,
  entry: Omit<AuditLog, 'id' | 'createdAt'>
): void {
  data.auditLogs.unshift({
    id: crypto.randomUUID(),
    ...entry,
    createdAt: new Date().toISOString(),
  });
}
