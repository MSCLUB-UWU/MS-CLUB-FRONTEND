export interface EventPassData {
  ticketNumber: string;
  studentName: string;
  enrolmentId: string;
  email?: string;
  phone?: string;
  faculty?: string;
  academicYear?: string;
  eventTitle: string;
  eventDate?: string;
  eventTime?: string;
  eventVenue?: string;
  isHybrid?: boolean;
  // Squad / Team Registration Fields
  teamName?: string;
  trackName?: string;
  membersCount?: number;
  members?: Array<{ name: string; regNo?: string; email?: string; role?: string }>;
  solutionTitle?: string;
  customResponses?: Record<string, any>;
}

/**
 * Generate a self-contained, high-resolution SVG QR code representation
 */
function generateSvgQrCode(data: string, size = 120): string {
  // Deterministic pattern generation based on string hash
  let hash = 0;
  for (let i = 0; i < data.length; i++) {
    hash = (hash << 5) - hash + data.charCodeAt(i);
    hash |= 0;
  }

  const cells = 21;
  const cellSize = size / cells;
  let rects = '';

  const isCorner = (r: number, c: number) => {
    if (r < 7 && c < 7) return true; // Top-left
    if (r < 7 && c >= cells - 7) return true; // Top-right
    if (r >= cells - 7 && c < 7) return true; // Bottom-left
    return false;
  };

  // Draw 3 Corner Finder Patterns
  const drawFinder = (startX: number, startY: number) => {
    let out = '';
    // 7x7 outer black
    out += `<rect x="${startX * cellSize}" y="${startY * cellSize}" width="${7 * cellSize}" height="${7 * cellSize}" fill="#0B1426" rx="2" />`;
    // 5x5 inner white
    out += `<rect x="${(startX + 1) * cellSize}" y="${(startY + 1) * cellSize}" width="${5 * cellSize}" height="${5 * cellSize}" fill="#FFFFFF" rx="1.5" />`;
    // 3x3 center black
    out += `<rect x="${(startX + 2) * cellSize}" y="${(startY + 2) * cellSize}" width="${3 * cellSize}" height="${3 * cellSize}" fill="#0078D4" rx="1" />`;
    return out;
  };

  rects += drawFinder(0, 0);
  rects += drawFinder(cells - 7, 0);
  rects += drawFinder(0, cells - 7);

  // Timing patterns
  for (let i = 7; i < cells - 7; i++) {
    if (i % 2 === 0) {
      rects += `<rect x="${i * cellSize}" y="${6 * cellSize}" width="${cellSize * 0.9}" height="${cellSize * 0.9}" fill="#0B1426" />`;
      rects += `<rect x="${6 * cellSize}" y="${i * cellSize}" width="${cellSize * 0.9}" height="${cellSize * 0.9}" fill="#0B1426" />`;
    }
  }

  // Data modules
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      if (isCorner(r, c) || (r === 6 && c >= 7 && c < cells - 7) || (c === 6 && r >= 7 && r < cells - 7)) {
        continue;
      }
      const val = (hash ^ (r * 31 + c * 17)) & 1;
      if (val === 1) {
        rects += `<rect x="${c * cellSize}" y="${r * cellSize}" width="${cellSize * 0.92}" height="${cellSize * 0.92}" fill="#0B1426" rx="0.5" />`;
      }
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" shape-rendering="crispEdges">
    <rect width="${size}" height="${size}" fill="#FFFFFF" rx="8" />
    ${rects}
  </svg>`;
}

/**
 * Generate a complete standalone, beautifully styled HTML Pass Document
 */
export function generatePassHtml(pass: EventPassData): string {
  const qrSvg = generateSvgQrCode(
    `${pass.ticketNumber}:${pass.teamName || pass.studentName}:${pass.enrolmentId}:${pass.eventTitle}`,
    130
  );

  const isSquad = Boolean(pass.teamName || (pass.members && pass.members.length > 0));
  const badgeText = isSquad ? 'Official Hackathon Squad Pass' : 'Official Admittance Pass';

  const metaItems: string[] = [];
  if (pass.eventDate && pass.eventDate.trim() && pass.eventDate !== 'TBD' && pass.eventDate !== 'Live Sprint') {
    metaItems.push(`<span>Date: <strong>${escapeHtml(pass.eventDate)}</strong></span>`);
  }
  if (
    pass.eventTime &&
    pass.eventTime.trim() &&
    pass.eventTime !== 'Sprint Marathon' &&
    pass.eventTime !== 'Live Hackathon Sprint'
  ) {
    metaItems.push(`<span>Time: <strong>${escapeHtml(pass.eventTime)}</strong></span>`);
  }
  if (pass.eventVenue && pass.eventVenue.trim()) {
    metaItems.push(`<span>Venue: <strong>${escapeHtml(pass.eventVenue)}</strong></span>`);
  }

  const gridItems: Array<{ label: string; val: string; isBadge?: boolean }> = [];

  if (isSquad && pass.teamName) {
    gridItems.push({ label: 'Squad / Team Name', val: pass.teamName });
  }

  gridItems.push({
    label: isSquad ? 'Squad Captain / Leader' : 'Attendee Full Name',
    val: pass.studentName,
  });

  if (pass.enrolmentId && pass.enrolmentId.trim() && pass.enrolmentId !== 'UWU/STD/26/001') {
    gridItems.push({
      label: isSquad ? 'Captain Enrolment ID' : 'Student Enrolment ID',
      val: pass.enrolmentId,
      isBadge: true,
    });
  }

  if (pass.trackName && pass.trackName.trim()) {
    gridItems.push({ label: 'Competition Track', val: pass.trackName });
  }

  if (pass.email && pass.email.trim() && pass.email !== 'N/A' && pass.email !== 'student@std.uwu.ac.lk') {
    gridItems.push({ label: 'University Email', val: pass.email });
  }

  if (pass.phone && pass.phone.trim()) {
    gridItems.push({ label: 'Contact Phone', val: pass.phone });
  }

  if (
    !isSquad &&
    pass.faculty &&
    pass.faculty.trim() &&
    pass.faculty !== '—' &&
    pass.faculty !== 'N/A' &&
    pass.faculty !== 'Faculty of Applied Sciences' &&
    pass.faculty !== 'Faculty of Applied Sciences (FAS)' &&
    pass.faculty !== 'Undergraduate'
  ) {
    gridItems.push({ label: 'Faculty / Department', val: pass.faculty });
  }

  if (pass.solutionTitle && pass.solutionTitle.trim()) {
    gridItems.push({ label: 'Solution / Project Title', val: pass.solutionTitle });
  }

  let membersHtml = '';
  if (pass.members && pass.members.length > 0) {
    membersHtml = `
      <div style="margin-top: 16px; padding: 14px 16px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 14px;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
          <span style="font-size: 11px; text-transform: uppercase; font-weight: 800; letter-spacing: 0.5px; color: #50E6FF;">Squad Members Roster</span>
          <span style="font-size: 10px; font-family: monospace; background: rgba(0, 120, 212, 0.25); color: #50E6FF; padding: 2px 8px; border-radius: 999px; font-weight: 700;">Total Squad: ${pass.membersCount || pass.members.length + 1}</span>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px;">
          ${pass.members
            .map(
              (m, idx) => `
            <div style="display: flex; align-items: center; justify-content: space-between; font-size: 12px; padding: 7px 10px; background: rgba(0, 0, 0, 0.25); border-radius: 8px;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <span style="font-family: monospace; font-size: 10px; color: #94A3B8; font-weight: 700;">0${idx + 2}</span>
                <strong style="color: #FFFFFF;">${escapeHtml(m.name)}</strong>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                ${m.regNo ? `<span style="font-family: monospace; font-size: 11px; font-weight: 800; color: #38BDF8; background: rgba(56, 189, 248, 0.15); padding: 2px 6px; border-radius: 4px;">${escapeHtml(m.regNo)}</span>` : ''}
                ${m.email ? `<span style="font-size: 11px; color: #94A3B8;">${escapeHtml(m.email)}</span>` : ''}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
  }

  let customResponsesHtml = '';
  if (pass.customResponses && typeof pass.customResponses === 'object') {
    const ignoredKeys = new Set([
      'team_name', 'teamname', 'squad_name', 'squadname',
      'leader_name', 'leadername', 'team_leader_name', 'teamleadername',
      'captain_name', 'captainname', 'leader_email', 'leaderemail',
      'leader_reg_no', 'leaderregno', 'leader_phone', 'leaderphone',
      'members_roster', 'membersroster',
      'team_members', 'teammembers', 'solution_title', 'project_title',
      'pitch_summary', 'rules_accepted', 'agreed', 'track', 'trackname',
      'competitiontrack', 'faculty', 'phone', 'contactphone', 'phonenumber',
      'email', 'enrolmentid', 'registrationnumber', 'studentregno'
    ]);
    const entries: Array<{ label: string; val: string }> = [];
    for (const [k, v] of Object.entries(pass.customResponses)) {
      const norm = k.toLowerCase().replace(/[\s\-_]+/g, '');
      if (ignoredKeys.has(norm)) continue;
      if (v === undefined || v === null || v === '') continue;
      const label = k
        .replace(/_/g, ' ')
        .replace(/([A-Z])/g, ' $1')
        .trim()
        .split(' ')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ');
      const displayVal = typeof v === 'boolean' ? (v ? 'Yes' : 'No') : Array.isArray(v) ? v.join(', ') : String(v);
      entries.push({ label, val: displayVal });
    }
    if (entries.length > 0) {
      customResponsesHtml = `
        <div style="margin-top: 14px; padding: 12px 16px; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 14px;">
          <div style="font-size: 10px; text-transform: uppercase; font-weight: 800; color: #94A3B8; letter-spacing: 0.5px; margin-bottom: 8px;">Submitted Application Details</div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
            ${entries
              .map(
                (it) => `
              <div>
                <div style="font-size: 9px; text-transform: uppercase; font-weight: 700; color: #64748B; margin-bottom: 2px;">${escapeHtml(it.label)}</div>
                <div style="font-size: 12px; font-weight: 600; color: #E2E8F0; word-break: break-word;">${escapeHtml(it.val)}</div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      `;
    }
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MS Club UWU Pass - ${escapeHtml(pass.ticketNumber)}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      background: #F1F5F9;
      color: #0F172A;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 24px;
    }
    .ticket-container {
      width: 100%;
      max-width: 520px;
      background: #0B1426;
      color: #FFFFFF;
      border-radius: 24px;
      box-shadow: 0 25px 50px -12px rgba(11, 20, 38, 0.4);
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.1);
      position: relative;
    }
    .microsoft-banner {
      display: flex;
      height: 6px;
      width: 100%;
    }
    .microsoft-banner div { flex: 1; height: 100%; }
    .banner-red { background: #F25022; }
    .banner-green { background: #7FBA00; }
    .banner-blue { background: #00A4EF; }
    .banner-yellow { background: #FFB900; }

    .ticket-header {
      padding: 24px 24px 16px;
      border-bottom: 1px dashed rgba(255, 255, 255, 0.15);
      position: relative;
    }
    .brand-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 12px;
    }
    .brand-title {
      font-size: 11px;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      font-weight: 800;
      color: #50E6FF;
      font-family: monospace;
    }
    .verified-badge {
      background: rgba(16, 185, 129, 0.15);
      color: #34D399;
      border: 1px solid rgba(16, 185, 129, 0.3);
      font-size: 10px;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 999px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .event-title {
      font-size: 20px;
      font-weight: 800;
      line-height: 1.25;
      color: #FFFFFF;
      margin-bottom: 4px;
    }
    .event-subtitle {
      font-size: 12px;
      color: #38BDF8;
      font-weight: 600;
      margin-bottom: 8px;
    }
    .event-meta {
      font-size: 12px;
      color: #94A3B8;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .event-meta span strong {
      color: #E2E8F0;
    }

    .ticket-body {
      padding: 20px 24px;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
      margin-bottom: 16px;
    }
    .field-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #64748B;
      font-weight: 700;
      margin-bottom: 3px;
    }
    .field-value {
      font-size: 13px;
      font-weight: 700;
      color: #FFFFFF;
      word-break: break-word;
    }
    .enrolment-badge {
      display: inline-block;
      font-family: monospace;
      font-size: 12px;
      font-weight: 800;
      color: #0078D4;
      background: #E0F2FE;
      padding: 3px 8px;
      border-radius: 6px;
      margin-top: 2px;
    }

    .qr-section {
      margin-top: 16px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 16px;
      padding: 16px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: center;
      gap: 16px;
    }
    .qr-code-box {
      width: 100px;
      height: 100px;
      background: #FFFFFF;
      border-radius: 12px;
      padding: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .qr-details {
      flex: 1;
    }
    .pass-code-label {
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #94A3B8;
      font-weight: 700;
    }
    .pass-code {
      font-size: 18px;
      font-family: monospace;
      font-weight: 900;
      color: #FBBF24;
      margin: 2px 0 6px;
    }
    .security-note {
      font-size: 10px;
      color: #64748B;
      line-height: 1.4;
    }

    .ticket-footer {
      padding: 12px 24px 20px;
      background: rgba(0, 0, 0, 0.25);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 10px;
      color: #64748B;
      font-family: monospace;
    }

    .action-buttons {
      margin-top: 20px;
      display: flex;
      gap: 12px;
      width: 100%;
      max-width: 520px;
    }
    .btn {
      flex: 1;
      padding: 12px 20px;
      border-radius: 12px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
      text-align: center;
      border: none;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
    }
    .btn-primary {
      background: #0078D4;
      color: #FFFFFF;
    }
    .btn-primary:hover {
      background: #106EBE;
    }
    .btn-secondary {
      background: #E2E8F0;
      color: #1E293B;
    }
    .btn-secondary:hover {
      background: #CBD5E1;
    }

    @media print {
      body {
        background: transparent !important;
        padding: 0 !important;
      }
      .action-buttons {
        display: none !important;
      }
      .ticket-container {
        box-shadow: none !important;
        border: 1px solid #000000 !important;
        max-width: 100% !important;
        page-break-inside: avoid;
      }
    }
  </style>
</head>
<body>
  <div class="ticket-container">
    <div class="microsoft-banner">
      <div class="banner-red"></div>
      <div class="banner-green"></div>
      <div class="banner-blue"></div>
      <div class="banner-yellow"></div>
    </div>

    <div class="ticket-header">
      <div class="brand-row">
        <span class="brand-title">Microsoft Club UWU</span>
        <span class="verified-badge">${escapeHtml(badgeText)}</span>
      </div>
      <h1 class="event-title">${escapeHtml(isSquad && pass.teamName ? pass.teamName : pass.eventTitle)}</h1>
      ${isSquad && pass.teamName ? `<div class="event-subtitle">${escapeHtml(pass.eventTitle)}</div>` : ''}
      ${metaItems.length > 0 ? `<div class="event-meta">${metaItems.join('')}</div>` : ''}
    </div>

    <div class="ticket-body">
      <div class="grid-2">
        ${gridItems
          .map(
            (g) => `
          <div>
            <div class="field-label">${escapeHtml(g.label)}</div>
            ${
              g.isBadge
                ? `<div class="enrolment-badge">${escapeHtml(g.val)}</div>`
                : `<div class="field-value">${escapeHtml(g.val)}</div>`
            }
          </div>
        `
          )
          .join('')}
      </div>

      ${membersHtml}

      ${customResponsesHtml}

      <div class="qr-section">
        <div class="qr-code-box">
          ${qrSvg}
        </div>
        <div class="qr-details">
          <div class="pass-code-label">Gate Pass Code</div>
          <div class="pass-code">${escapeHtml(pass.ticketNumber)}</div>
          <div class="security-note">
            Please present this official verified pass for check-in and admittance at the venue.
          </div>
        </div>
      </div>
    </div>

    <div class="ticket-footer">
      <span>AUTH: UWU SSO VERIFIED</span>
      <span>DISPATCH: INSTANT SQUAD PASS</span>
    </div>
  </div>

  <div class="action-buttons">
    <button class="btn btn-primary" onclick="window.print()">
      Print / Save as PDF
    </button>
  </div>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return (str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Trigger browser file download of the pass HTML file
 */
export function downloadPassFile(pass: EventPassData): void {
  const html = generatePassHtml(pass);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const safeTitle = (pass.teamName || pass.eventTitle || 'Event')
    .replace(/[^a-zA-Z0-9_-]/g, '_')
    .slice(0, 30);
  const safeId = (pass.ticketNumber || pass.enrolmentId || pass.studentName || 'pass').replace(/[^a-zA-Z0-9_-]/g, '_');

  anchor.href = url;
  anchor.download = `MS_Club_Pass_${safeTitle}_${safeId}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

/**
 * Open printable pass in a popup window and invoke window.print()
 */
export function printPass(pass: EventPassData): void {
  const html = generatePassHtml(pass);
  const printWindow = window.open('', '_blank', 'width=600,height=800');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 300);
  } else {
    // Popup blocked, fallback to downloading file
    downloadPassFile(pass);
  }
}

/**
 * Formats raw student enrolment numbers to official UWU format: UWU/FAC/YY/XXX
 * e.g. uwu-cst-22-45 -> UWU/CST/22/045, cst/22/045 -> UWU/CST/22/045, UWU/CST/2022/45 -> UWU/CST/22/045
 */
export function formatUwuEnrolmentId(raw: string): string {
  if (!raw) return '';
  let str = raw.trim().toUpperCase();

  // Replace multiple separators, spaces, hyphens, dots, underscores or backslashes with single forward slash
  str = str.replace(/[\s\-_.\\]+/g, '/').replace(/\/+/g, '/');

  // If user entered without UWU/ prefix (e.g. CST/22/045, CST/22/45, CST/2022/45)
  if (/^[A-Z]{2,4}\/\d{2,4}\/\d{1,4}$/.test(str)) {
    str = `UWU/${str}`;
  }

  // Standardize UWU/FAC/YY/XXX with zero-padded student number (3 or 4 digits) and 2-digit academic year
  const match = str.match(/^UWU\/([A-Z]{2,4})\/(\d{2,4})\/(\d{1,4})$/);
  if (match) {
    const fac = match[1];
    const rawYear = match[2];
    const year = rawYear.length === 4 ? rawYear.slice(-2) : rawYear;
    const num = match[3].padStart(3, '0');
    return `UWU/${fac}/${year}/${num}`;
  }

  return str;
}

/**
 * Validates that an enrolment number strictly conforms to UWU/FAC/YY/XXX
 */
export function isValidUwuEnrolmentId(raw: string): boolean {
  if (!raw) return false;
  const formatted = formatUwuEnrolmentId(raw);
  return /^UWU\/[A-Z]{2,4}\/\d{2}\/\d{3,4}$/.test(formatted);
}

/**
 * Robust extractor for student credentials from either dynamic form fields or fallback inputs
 */
export function extractStudentCredentials(
  customResponses: Record<string, any>,
  customFormFields?: any[],
  fallbackFormData?: any
): {
  studentName: string;
  email: string;
  enrolmentId: string;
  faculty: string;
  year: string;
  phone: string;
  agreed: boolean;
} {
  let studentName = '';
  let email = '';
  let enrolmentId = '';
  let faculty = '';
  let year = '';
  let phone = '';
  let agreed = true;

  // 1. Check customFormFields definitions
  if (customFormFields && customFormFields.length > 0) {
    for (const f of customFormFields) {
      const fid = (f.id || '').toLowerCase();
      const flabel = (f.label || '').toLowerCase();
      const val = customResponses[f.id];
      if (val === undefined || val === null || val === '') continue;

      // Check enrolment / student reg number
      if (
        !enrolmentId &&
        (fid.includes('reg') ||
          fid.includes('enrol') ||
          fid.includes('student_id') ||
          fid.includes('uwu') ||
          flabel.includes('enrol') ||
          flabel.includes('reg') ||
          flabel.includes('student id') ||
          flabel.includes('student no') ||
          flabel.includes('index'))
      ) {
        enrolmentId = String(val).trim();
      }

      // Check name (prioritize leader/captain, exclude pure team/squad names)
      const isTeamField =
        fid.includes('team') ||
        flabel.includes('team') ||
        fid.includes('squad') ||
        flabel.includes('squad') ||
        fid.includes('group') ||
        flabel.includes('group');
      const isLeaderField =
        fid.includes('leader') ||
        flabel.includes('leader') ||
        fid.includes('captain') ||
        flabel.includes('captain') ||
        fid.includes('lead');

      if (isLeaderField && (fid.includes('name') || flabel.includes('name') || !fid.includes('role'))) {
        studentName = String(val).trim();
      } else if (
        !studentName &&
        !isTeamField &&
        (fid.includes('name') ||
          flabel.includes('name') ||
          flabel.includes('attendee') ||
          fid.includes('student') ||
          flabel.includes('student'))
      ) {
        studentName = String(val).trim();
      }

      // Check email
      if (
        !email &&
        (f.type === 'email' ||
          fid.includes('email') ||
          flabel.includes('email') ||
          String(val).includes('@'))
      ) {
        email = String(val).trim();
      }

      // Check faculty
      if (
        !faculty &&
        (fid.includes('faculty') || flabel.includes('faculty') || flabel.includes('department'))
      ) {
        faculty = String(val).trim();
      }

      // Check year
      if (
        !year &&
        (fid.includes('year') || flabel.includes('year') || flabel.includes('batch'))
      ) {
        year = String(val).trim();
      }

      // Check phone
      if (
        !phone &&
        (f.type === 'tel' ||
          fid.includes('phone') ||
          fid.includes('mobile') ||
          flabel.includes('phone') ||
          flabel.includes('contact'))
      ) {
        phone = String(val).trim();
      }

      // Check agreement / terms
      if (
        f.type === 'checkbox' ||
        fid.includes('agree') ||
        fid.includes('terms') ||
        flabel.includes('agree') ||
        flabel.includes('conduct')
      ) {
        agreed = Boolean(val);
      }
    }
  }

  // 2. Scan customResponses directly if still not found
  if (!enrolmentId) {
    for (const [k, v] of Object.entries(customResponses)) {
      const key = k.toLowerCase();
      const strVal = String(v).trim();
      if (/uwu[\/\-_ ]+[a-z]{2,4}[\/\-_ ]+\d{2}[\/\-_ ]+\d{3,4}/i.test(strVal)) {
        enrolmentId = strVal;
        break;
      }
      if (key.includes('reg') || key.includes('enrol') || key.includes('studentid')) {
        enrolmentId = strVal;
        break;
      }
    }
  }

  if (!studentName) {
    // First look for leader / captain / attendee / student name in custom responses
    for (const [k, v] of Object.entries(customResponses)) {
      const key = k.toLowerCase();
      if (
        (key.includes('leader') ||
          key.includes('captain') ||
          key.includes('lead') ||
          key.includes('student') ||
          key.includes('attendee')) &&
        key.includes('name')
      ) {
        studentName = String(v).trim();
        break;
      }
    }
    // Then general name excluding team/squad/group
    if (!studentName) {
      for (const [k, v] of Object.entries(customResponses)) {
        const key = k.toLowerCase();
        if (
          key.includes('name') &&
          !key.includes('team') &&
          !key.includes('squad') &&
          !key.includes('group') &&
          !key.includes('member')
        ) {
          studentName = String(v).trim();
          break;
        }
      }
    }
  }

  if (!email) {
    for (const [k, v] of Object.entries(customResponses)) {
      if (typeof v === 'string' && v.includes('@')) {
        email = v.trim();
        break;
      }
    }
  }

  // 3. Fallback to fallbackFormData (prioritize fallbackFormData.name if studentName looks like a team name or is empty)
  if (fallbackFormData?.name && fallbackFormData.name.trim()) {
    if (!studentName || studentName.toLowerCase().includes('team') || studentName.toLowerCase().includes('squad')) {
      studentName = fallbackFormData.name.trim();
    }
  } else if (!studentName && fallbackFormData?.name) {
    studentName = fallbackFormData.name.trim();
  }
  if (!email && fallbackFormData?.email) email = fallbackFormData.email.trim();
  if (!enrolmentId && fallbackFormData?.regNo) enrolmentId = fallbackFormData.regNo.trim();
  if (!enrolmentId && fallbackFormData?.enrolmentNo)
    enrolmentId = fallbackFormData.enrolmentNo.trim();
  if (!faculty && fallbackFormData?.faculty) faculty = fallbackFormData.faculty;
  if (!year && fallbackFormData?.year) year = fallbackFormData.year;

  // Standardize enrolment ID to official UWU format: UWU/FAC/YY/XXX
  if (enrolmentId) {
    enrolmentId = formatUwuEnrolmentId(enrolmentId);
  }

  return {
    studentName: studentName || '',
    email: email || '',
    enrolmentId: enrolmentId || '',
    faculty: faculty || '',
    year: year || '',
    phone: phone || '',
    agreed,
  };
}
