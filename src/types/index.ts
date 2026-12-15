export interface EventSpeaker {
  name: string;
  role: string;
  avatar?: string;
  handle?: string;
  bio?: string;
}

export interface EventAgendaItem {
  time: string;
  duration: string;
  title: string;
  description: string;
  tags?: string[];
}

export interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: 'Workshop' | 'Tech Talk & Panel' | 'Bootcamp Series' | 'Certification Jam' | 'Competitions';
  badgeText?: string;
  status: 'Open' | 'Filling Fast' | 'Upcoming' | 'Closed';
  date: string;
  time: string;
  venue: string;
  isHybrid?: boolean;
  capacity: number;
  bookedSeats: number;
  shortDescription: string;
  fullDescription: string;
  bannerImage: string;
  isFlagship?: boolean;
  registrationCutoff?: string;
  allowRegistration?: boolean;
  showSchedule?: boolean;
  showSpeakers?: boolean;
  showPerks?: boolean;
  showRequirements?: boolean;
  instructors: EventSpeaker[];
  agenda: EventAgendaItem[];
  hardwareRequirements?: string[];
  entryRequirements?: string[];
  perks?: { title: string; desc: string; icon: string }[];
  customFormFields?: any[];
}

export interface HackathonTrack {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  registeredSquads?: number;
}

export interface HackathonPrize {
  place: string;
  badge?: string;
  title: string;
  amount: string;
  perks: string[];
  sponsor: string;
  isGrand?: boolean;
}

export interface HackathonTimelineItem {
  step: string;
  date: string;
  title: string;
  description: string;
  active?: boolean;
  flagship?: boolean;
}

export interface HackathonWinner {
  place: string;
  teamName: string;
  projectTitle: string;
  university: string;
  prize: string;
  badge?: string;
}

export interface HackathonItem {
  id: string;
  name: string;
  edition: string;
  theme: string;
  tagline: string;
  description?: string | string[];
  timelineRange: string;
  eventStartDate?: string;
  eventEndDate?: string;
  registrationCutoff: string;
  registrationCloseDate?: string;
  venue: string;
  teamSizeMin: number;
  teamSizeMax: number;
  grandPrize: string;
  totalPool: string;
  azureCredits: string;
  hidePrizePool?: boolean;
  showTracks?: boolean;
  showTimeline?: boolean;
  showPrizes?: boolean;
  showEligibility?: boolean;
  showRegistration?: boolean;
  showFaqs?: boolean;
  showWinners?: boolean;
  showPerks?: boolean;
  showSolutionBlueprint?: boolean;
  showRegistrationEligibility?: boolean;
  enablePaymentReceipt?: boolean;
  enablePaymentNotice?: boolean;
  paymentNotice?: string;
  perks?: { title: string; desc: string; icon: string }[];
  status?: 'Registration Open' | 'Upcoming' | 'Completed' | 'In Progress' | 'Coming Soon';
  isComingSoon?: boolean;
  comingSoonBanner?: {
    enabled?: boolean;
    headline?: string;
    subheadline?: string;
    bannerImage?: string;
    badge?: string;
    announcementDate?: string;
  };
  bannerImage?: string;
  featured?: boolean;
  registrationType?: 'team' | 'individual' | 'none';
  customFormFields?: any[];
  winnerTeams?: HackathonWinner[];
  daysRemaining: number;
  hoursRemaining: number;
  minsRemaining: number;
  secsRemaining: number;
  tracks: HackathonTrack[];
  timeline: HackathonTimelineItem[];
  prizes: HackathonPrize[];
  eligibility?: string[];
  faqs: { question: string; answer: string }[];
}

export interface ArticleItem {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'AI & Cloud' | 'Software Engineering' | 'Competitions' | 'Cloud Computing' | 'Open Source' | 'Career Development';
  readTime: string;
  publishedAt: string;
  isFeatured?: boolean;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  tags: string[];
  viewsCount?: number;
  sharesCount?: number;
  externalUrl?: string;
  platform?: 'Medium' | 'Microsoft Tech Community' | 'Dev.to' | 'Substack' | 'External';
  status?: 'Live' | 'In Review' | 'Draft';
}

export interface GalleryItem {
  id: string;
  title: string;
  event: string;
  category: 'Workshops & Labs' | 'Inventrix Hackathon' | 'Guest Keynotes & Panels' | 'Campus Community';
  date: string;
  imageUrl: string;
  badge?: string;
  photographer: string;
  location: string;
  cameraGear: string;
  resolution: string;
  relatedEventSlug?: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department: string;
  academicYear: string;
  mlsaBadge?: 'MLSA Gold' | 'MLSA Beta' | 'MLSA Alpha' | 'Fiscal Lead' | 'Lead Designer' | 'OSS Maintainer' | 'Competition Lead' | 'Lead Facilitator';
  category:
  | 'Executive Leadership'
  | 'Committee Lead'
  | 'Committee Member'
  | 'Domain Specialists'
  | 'Faculty & Advisors';
  avatar: string;
  bio?: string;
  skills?: string[];
  githubUrl?: string;
  linkedinUrl?: string;
  msLearnUrl?: string;
  email?: string;
}

export interface RegistrationRecord {
  id: string;
  studentName: string;
  leaderName?: string;
  teamName?: string;
  email: string;
  enrolmentId: string;
  faculty: string;
  department?: string;
  eventTitle: string;
  eventSlug?: string;
  eventDate?: string;
  timestamp: string;
  status: 'Approved' | 'Pending Review' | 'Waitlisted' | 'Checked-In' | string;
  qrCode?: string;
  azureSandboxStatus?: string;
  ticketNumber?: string;
  phone?: string;
  academicYear?: string;
  experienceLevel?: string;
  github?: string;
  notes?: string;
  registrationType?: 'event' | 'hackathon' | string;
  rawHackathonData?: any;
  customResponses?: Record<string, any>;
}

export interface HackathonTeamRecord {
  id: string;
  hackathonId?: string;
  hackathonName?: string;
  teamName: string;
  trackId: string;
  trackName: string;
  leaderName: string;
  leaderEmail: string;
  leaderRegNo: string;
  leaderPhone: string;
  faculty: string;
  membersCount: number;
  members: {
    name: string;
    email: string;
    regNo: string;
    role: string;
  }[];
  solutionTitle: string;
  pitchSummary: string;
  azureServices: string[];
  paymentReceipt?: string;
  paymentReceiptPublicId?: string;
  paymentReceiptFormat?: string;
  paymentReceiptResourceType?: string;
  paymentReceiptName?: string;
  customResponses?: Record<string, any>;
  status: 'Approved' | 'Pending Review' | 'Waitlisted' | string;
  submittedAt: string;
  ticketNumber?: string;
  createdAt?: string;
}

export interface ContactMessage {
  id: string;
  inquiryCategory: 'General Inquiry' | 'Event Sponsorship' | 'Hackathons' | 'Speaker Proposal' | 'Tech Support' | 'MLSA Program';
  senderName: string;
  senderEmail: string;
  organization?: string;
  subject: string;
  message: string;
  timestamp: string;
  status: 'Unread' | 'In Review' | 'Resolved';
  priority?: 'High Priority' | 'Normal' | 'Sponsor Proposal';
  assignedLead?: string;
  leadAvatar?: string;
}

export interface FormBuilderField {
  id: string;
  type: 'short_text' | 'email' | 'student_id' | 'dropdown' | 'radio' | 'checkboxes' | 'multi_text' | 'file_upload';
  label: string;
  helperText?: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  validationRule?: string;
}
