import * as XLSX from 'xlsx';
import { HackathonTeamRecord } from '../types';

export interface ColumnDefinition {
  id: string;
  label: string;
  category: 'squad' | 'captain' | 'members' | 'project' | 'custom';
  defaultVisible: boolean;
}

/**
 * Standard list of customizable columns
 */
export const CORE_COLUMN_OPTIONS: ColumnDefinition[] = [
  // Squad Information
  { id: 'squadId', label: 'Squad ID', category: 'squad', defaultVisible: true },
  { id: 'teamName', label: 'Team Name', category: 'squad', defaultVisible: true },
  { id: 'trackName', label: 'Competition Track', category: 'squad', defaultVisible: true },
  { id: 'membersCount', label: 'Squad Strength', category: 'squad', defaultVisible: true },
  { id: 'status', label: 'Registration Status', category: 'squad', defaultVisible: true },
  { id: 'submittedAt', label: 'Submission Date', category: 'squad', defaultVisible: true },

  // Captain / Leader
  { id: 'leaderName', label: 'Captain Full Name', category: 'captain', defaultVisible: true },
  { id: 'leaderRegNo', label: 'Captain Enrolment ID', category: 'captain', defaultVisible: true },
  { id: 'leaderEmail', label: 'Captain University Email', category: 'captain', defaultVisible: true },
  { id: 'leaderPhone', label: 'Captain Contact Phone', category: 'captain', defaultVisible: true },

  // Teammates
  { id: 'membersRoster', label: 'All Teammates Summary', category: 'members', defaultVisible: true },
  { id: 'member02_name', label: 'Member 02 Name', category: 'members', defaultVisible: true },
  { id: 'member02_regNo', label: 'Member 02 Enrolment ID', category: 'members', defaultVisible: true },
  { id: 'member02_email', label: 'Member 02 Email', category: 'members', defaultVisible: false },
  { id: 'member03_name', label: 'Member 03 Name', category: 'members', defaultVisible: true },
  { id: 'member03_regNo', label: 'Member 03 Enrolment ID', category: 'members', defaultVisible: true },
  { id: 'member03_email', label: 'Member 03 Email', category: 'members', defaultVisible: false },
  { id: 'member04_name', label: 'Member 04 Name', category: 'members', defaultVisible: true },
  { id: 'member04_regNo', label: 'Member 04 Enrolment ID', category: 'members', defaultVisible: true },
  { id: 'member04_email', label: 'Member 04 Email', category: 'members', defaultVisible: false },
  { id: 'member05_name', label: 'Member 05 Name', category: 'members', defaultVisible: true },
  { id: 'member05_regNo', label: 'Member 05 Enrolment ID', category: 'members', defaultVisible: true },
  { id: 'member05_email', label: 'Member 05 Email', category: 'members', defaultVisible: false },

  // Project proposal
  { id: 'solutionTitle', label: 'Solution / Project Title', category: 'project', defaultVisible: true },
  { id: 'pitchSummary', label: 'Pitch Synopsis', category: 'project', defaultVisible: false },
  { id: 'azureServices', label: 'Planned Azure Services', category: 'project', defaultVisible: false },
];

/**
 * Computes optimal column widths so cell contents are never clipped or hidden in Excel
 */
function autoFitColumns(rows: Array<Array<any>>): Array<{ wch: number }> {
  const colWidths: number[] = [];

  rows.forEach((row) => {
    row.forEach((cell, colIdx) => {
      const cellLen = cell !== undefined && cell !== null ? String(cell).length : 0;
      colWidths[colIdx] = Math.max(colWidths[colIdx] || 10, cellLen);
    });
  });

  return colWidths.map((w) => ({ wch: Math.min(Math.max(w + 3, 12), 60) }));
}

/**
 * Format custom form response for clean spreadsheet output
 */
function formatValue(val: any): string {
  if (val === undefined || val === null || val === '') return '';
  if (typeof val === 'boolean') return val ? 'Yes' : 'No';
  if (Array.isArray(val)) return val.join('; ');
  return String(val);
}

/**
 * Exports complete hackathon squad registrations into a professional native Excel (.xlsx) file
 * with multiple organized worksheets:
 *  - Sheet 1: Squads Overview (1 row per team, with optional custom column filtering)
 *  - Sheet 2: All Members Roster (1 row per participant, including captain & each teammate)
 */
export function exportHackathonSquadsToExcel(
  squads: HackathonTeamRecord[],
  hackathonName: string,
  selectedColumnIds?: Set<string>,
  customFormFields: Array<{ id: string; label: string }> = []
): void {
  if (!squads || squads.length === 0) return;

  const isColEnabled = (id: string, defaultVal: boolean = true): boolean => {
    if (!selectedColumnIds) return defaultVal;
    return selectedColumnIds.has(id);
  };

  // Build Sheet 1: SQUADS OVERVIEW
  const headersSheet1: string[] = [];
  const colExtractorsSheet1: Array<(squad: HackathonTeamRecord) => any> = [];

  // Squad metadata
  if (isColEnabled('squadId')) {
    headersSheet1.push('Squad ID');
    colExtractorsSheet1.push((s) => s.id);
  }
  if (isColEnabled('teamName')) {
    headersSheet1.push('Team Name');
    colExtractorsSheet1.push((s) => s.teamName);
  }
  if (isColEnabled('trackName')) {
    headersSheet1.push('Competition Track');
    colExtractorsSheet1.push((s) => s.trackName || 'General Track');
  }
  if (isColEnabled('membersCount')) {
    headersSheet1.push('Squad Strength');
    colExtractorsSheet1.push((s) => s.membersCount || (s.members ? s.members.length + 1 : 1));
  }
  if (isColEnabled('status')) {
    headersSheet1.push('Registration Status');
    colExtractorsSheet1.push((s) => s.status);
  }
  if (isColEnabled('submittedAt')) {
    headersSheet1.push('Submission Date');
    colExtractorsSheet1.push((s) => s.submittedAt || (s as any).createdAt || '');
  }

  // Captain
  if (isColEnabled('leaderName')) {
    headersSheet1.push('Captain Name');
    colExtractorsSheet1.push((s) => s.leaderName);
  }
  if (isColEnabled('leaderRegNo')) {
    headersSheet1.push('Captain Enrolment ID');
    colExtractorsSheet1.push((s) => s.leaderRegNo || '');
  }
  if (isColEnabled('leaderEmail')) {
    headersSheet1.push('Captain Email');
    colExtractorsSheet1.push((s) => s.leaderEmail || '');
  }
  if (isColEnabled('leaderPhone')) {
    headersSheet1.push('Captain Phone');
    colExtractorsSheet1.push((s) => s.leaderPhone || '');
  }

  // Teammates slots (Members 2 to 5)
  for (let idx = 2; idx <= 5; idx++) {
    const memIdx = idx - 2; // 0-based index in squad.members
    const colNameKey = `member0${idx}_name`;
    const colRegKey = `member0${idx}_regNo`;
    const colEmailKey = `member0${idx}_email`;

    if (isColEnabled(colNameKey)) {
      headersSheet1.push(`Member 0${idx} Name`);
      colExtractorsSheet1.push((s) => (s.members && s.members[memIdx] ? s.members[memIdx].name : ''));
    }
    if (isColEnabled(colRegKey)) {
      headersSheet1.push(`Member 0${idx} Enrolment ID`);
      colExtractorsSheet1.push((s) => (s.members && s.members[memIdx] ? s.members[memIdx].regNo || '' : ''));
    }
    if (isColEnabled(colEmailKey, false)) {
      headersSheet1.push(`Member 0${idx} Email`);
      colExtractorsSheet1.push((s) => (s.members && s.members[memIdx] ? s.members[memIdx].email || '' : ''));
    }
  }

  // Roster summary
  if (isColEnabled('membersRoster')) {
    headersSheet1.push('All Teammates Summary');
    colExtractorsSheet1.push((s) => {
      const parts = [
        `1. [Captain] ${s.leaderName} (${s.leaderRegNo || 'No ID'})`,
        ...(s.members || []).map(
          (m: any, idx: number) => `${idx + 2}. ${m.name || 'Member'} (${m.regNo || 'No ID'})`
        ),
      ];
      return parts.join(' | ');
    });
  }

  // Project
  if (isColEnabled('solutionTitle')) {
    headersSheet1.push('Solution / Project Title');
    colExtractorsSheet1.push((s) => s.solutionTitle || '');
  }
  if (isColEnabled('pitchSummary', false)) {
    headersSheet1.push('Pitch Synopsis');
    colExtractorsSheet1.push((s) => s.pitchSummary || '');
  }
  if (isColEnabled('azureServices', false)) {
    headersSheet1.push('Planned Azure Services');
    colExtractorsSheet1.push((s) => (s.azureServices || []).join(', '));
  }

  // Custom Form Fields
  customFormFields.forEach((cf) => {
    if (isColEnabled(`custom_${cf.id}`, true)) {
      headersSheet1.push(cf.label);
      colExtractorsSheet1.push((s) => {
        const val = s.customResponses ? s.customResponses[cf.id] : undefined;
        return formatValue(val);
      });
    }
  });

  // Construct Sheet 1 data
  const dataSheet1: Array<Array<any>> = [headersSheet1];
  squads.forEach((squad) => {
    const row = colExtractorsSheet1.map((extractor) => extractor(squad));
    dataSheet1.push(row);
  });

  const wsSheet1 = XLSX.utils.aoa_to_sheet(dataSheet1);
  wsSheet1['!cols'] = autoFitColumns(dataSheet1);

  // Build Sheet 2: ALL MEMBERS ROSTER (1 row per participant)
  const headersSheet2 = [
    'Squad ID',
    'Team Name',
    'Competition Track',
    'Squad Strength',
    'Member #',
    'Participant Role',
    'Student Full Name',
    'Student Enrolment ID',
    'University Email',
    'Contact Phone',
    'Solution Title',
    'Pitch Summary',
    'Registration Status',
    'Submission Date',
    ...customFormFields.map((cf) => cf.label),
  ];

  const dataSheet2: Array<Array<any>> = [headersSheet2];

  squads.forEach((s) => {
    const squadSize = s.membersCount || (s.members ? s.members.length + 1 : 1);
    const customColValues = customFormFields.map((cf) => {
      const val = s.customResponses ? s.customResponses[cf.id] : undefined;
      return formatValue(val);
    });

    // 1. Leader / Captain row
    const leaderRow = [
      s.id,
      s.teamName,
      s.trackName || 'General Track',
      squadSize,
      1,
      'Squad Captain / Lead',
      s.leaderName,
      s.leaderRegNo || '',
      s.leaderEmail || '',
      s.leaderPhone || '',
      s.solutionTitle || '',
      s.pitchSummary || '',
      s.status,
      s.submittedAt || (s as any).createdAt || '',
      ...customColValues,
    ];
    dataSheet2.push(leaderRow);

    // 2. Teammates rows
    if (s.members && s.members.length > 0) {
      s.members.forEach((m: any, idx: number) => {
        const memberRow = [
          s.id,
          s.teamName,
          s.trackName || 'General Track',
          squadSize,
          idx + 2,
          `Squad Member 0${idx + 2}`,
          m.name || `Member ${idx + 2}`,
          m.regNo || '',
          m.email || '',
          m.phone || s.leaderPhone || '',
          s.solutionTitle || '',
          s.pitchSummary || '',
          s.status,
          s.submittedAt || (s as any).createdAt || '',
          ...customColValues,
        ];
        dataSheet2.push(memberRow);
      });
    }
  });

  const wsSheet2 = XLSX.utils.aoa_to_sheet(dataSheet2);
  wsSheet2['!cols'] = autoFitColumns(dataSheet2);

  // Assemble Workbook
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, wsSheet1, 'Squads Overview');
  XLSX.utils.book_append_sheet(wb, wsSheet2, 'All Members Roster');

  const cleanName = (hackathonName || 'Hackathon').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `${cleanName}_Teams_Details.xlsx`;

  XLSX.writeFile(wb, filename);
}

/**
 * Exports a single squad's full roster and details into an Excel (.xlsx) file
 */
export function exportSingleSquadToExcel(
  squad: HackathonTeamRecord,
  hackathonName: string,
  customFormFields: Array<{ id: string; label: string }> = []
): void {
  const squadSize = squad.membersCount || (squad.members ? squad.members.length + 1 : 1);

  const headers = [
    'Squad ID',
    'Team Name',
    'Competition Track',
    'Squad Strength',
    'Member #',
    'Participant Role',
    'Student Full Name',
    'Student Enrolment ID',
    'University Email',
    'Contact Phone',
    'Solution Title',
    'Pitch Summary',
    'Registration Status',
    'Submission Date',
    ...customFormFields.map((cf) => cf.label),
  ];

  const customColValues = customFormFields.map((cf) => {
    const val = squad.customResponses ? squad.customResponses[cf.id] : undefined;
    return formatValue(val);
  });

  const data: Array<Array<any>> = [headers];

  // 1. Leader row
  data.push([
    squad.id,
    squad.teamName,
    squad.trackName || 'General Track',
    squadSize,
    1,
    'Squad Captain / Lead',
    squad.leaderName,
    squad.leaderRegNo || '',
    squad.leaderEmail || '',
    squad.leaderPhone || '',
    squad.solutionTitle || '',
    squad.pitchSummary || '',
    squad.status,
    squad.submittedAt || (squad as any).createdAt || '',
    ...customColValues,
  ]);

  // 2. Members rows
  if (squad.members && squad.members.length > 0) {
    squad.members.forEach((m: any, idx: number) => {
      data.push([
        squad.id,
        squad.teamName,
        squad.trackName || 'General Track',
        squadSize,
        idx + 2,
        `Squad Member 0${idx + 2}`,
        m.name || `Member ${idx + 2}`,
        m.regNo || '',
        m.email || '',
        m.phone || squad.leaderPhone || '',
        squad.solutionTitle || '',
        squad.pitchSummary || '',
        squad.status,
        squad.submittedAt || (squad as any).createdAt || '',
        ...customColValues,
      ]);
    });
  }

  const ws = XLSX.utils.aoa_to_sheet(data);
  ws['!cols'] = autoFitColumns(data);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'Squad Roster');

  const cleanTeam = (squad.teamName || 'Squad').replace(/[^a-zA-Z0-9_-]/g, '_');
  const filename = `${cleanTeam}_Squad_Roster.xlsx`;

  XLSX.writeFile(wb, filename);
}
