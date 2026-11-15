import { ContactMessage } from '../types';

export const INITIAL_MESSAGES: ContactMessage[] = [
  {
    id: 'DISP-2026-089',
    inquiryCategory: 'Event Sponsorship',
    senderName: 'Dilhan Rathnayake',
    senderEmail: 'dilshan.r@virtusa.com',
    organization: 'Virtusa (Pvt) Ltd – Sri Lanka',
    subject: 'Sponsorship & Judge Nominations for UWU INVENTRIX 2026',
    message: `Dear Executive Committee of the Microsoft Student Club – Uva Wellassa University,

Greetings from the Campus Engagement & Technology Outreach team at Virtusa Sri Lanka.

We have been keenly following the remarkable trajectory of MS Club UWU, notably your recent cloud developer summits and competitive programming hackathons. In alignment with our industry-academia collaboration charter for 2026, Virtusa is enthusiastic to formally explore tier sponsorship for your upcoming flagship national hackathon, UWU INVENTRIX 2026.

Specifically, our executive board has pre-approved an evaluation budget under our Platinum Sponsorship Tier (LKR 150,000), which includes:
- Title / Co-branding placement on digital collaterals, website, and event live stream feeds.
- Two (2) Senior Solution Architects nominated as official hackathon Grand Finale jury members.
- Dedicated 45-minute keynote / technical workshop session slot on Enterprise Cloud & Microservices.
- Priority access to resumes of finalists and pre-placement intern interviews.

Kindly furnish the comprehensive official Sponsorship Prospectus Deck along with your club's formal bank endorsement credentials and event timeline schedule so that we may expedite the financial approval through our Colombo finance office.

Warm regards,
Dilhan Rathnayake
Lead – Campus Relations & Talent Acquisition | Virtusa Sri Lanka
Direct / WhatsApp: +94 77 349 8120`,
    timestamp: '24m ago',
    status: 'In Review',
    priority: 'High Priority',
    assignedLead: 'Kasun Perera (MLSA Gold)',
    leadAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'DISP-2026-088',
    inquiryCategory: 'Tech Support',
    senderName: 'Sanduni Perera',
    senderEmail: 'sanduni.p@std.uwu.ac.lk',
    organization: 'UWU/CST/22/045',
    subject: 'Azure for Students token activation error',
    message: 'Hello MLSA Leads, I am a 2nd year student from Faculty of Technological Studies. When trying to redeem the Azure student subscription with my std.uwu.ac.lk email, it says verification code timed out. Can you help me unblock this for the AI workshop?',
    timestamp: '1h ago',
    status: 'Unread',
    priority: 'Normal',
  },
  {
    id: 'DISP-2026-087',
    inquiryCategory: 'General Inquiry',
    senderName: 'Dr. Chathura Jayawardena',
    senderEmail: 'chathura.j@uwu.ac.lk',
    organization: 'Faculty App. Sciences',
    subject: 'Endorsement letter & computer lab reservation approval',
    message: "The Dean's office has reviewed your formal request for reserving Computer Lab 01 & 02 for the upcoming overnight hackathon. The safety protocols and security clearance forms have been approved.",
    timestamp: '3h ago',
    status: 'Resolved',
    priority: 'Normal',
  },
  {
    id: 'DISP-2026-086',
    inquiryCategory: 'Hackathons',
    senderName: 'Nisitha Fernando',
    senderEmail: 'nisitha.f@sliit.lk',
    organization: "Team 'ByteCrafters'",
    subject: 'Inter-university team formation eligibility rules',
    message: 'Can our squad have 3 members from SLIIT and 1 member from UWU? Seeking clarification on the cross-institutional bonus point calculation.',
    timestamp: '5h ago',
    status: 'Resolved',
    priority: 'Normal',
  },
  {
    id: 'DISP-2026-085',
    inquiryCategory: 'MLSA Program',
    senderName: 'MS Dev Community Lead',
    senderEmail: 'apac-students@microsoft.com',
    organization: 'Microsoft Corp',
    subject: 'Swag pack shipment & Surface Go demo tracking',
    message: 'DHL tracking number for the 250 t-shirts, stickers and 2 Azure Sphere IoT kits is LK-89421. Scheduled delivery to Badulla campus reception on Monday.',
    timestamp: 'Yesterday',
    status: 'Resolved',
    priority: 'Normal',
  },
];
