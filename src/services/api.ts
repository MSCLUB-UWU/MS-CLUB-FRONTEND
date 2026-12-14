import {
  EventItem,
  HackathonItem,
  ArticleItem,
  GalleryItem,
  RegistrationRecord,
  HackathonTeamRecord,
  ContactMessage,
  TeamMember,
} from '../types';

export const API_BASE_URL =
  (import.meta as any).env?.VITE_API_URL ||
  ((import.meta as any).env?.PROD
    ? 'https://ms-club-backend.vercel.app/api/v1'
    : 'http://localhost:5000/api/v1');

const getAuthHeaders = (): Record<string, string> => {
  const token = localStorage.getItem('ms_club_admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

async function handleResponse<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const errorMsg = data?.message || data?.errors?.[0]?.message || 'An error occurred during request';
    throw new Error(errorMsg);
  }
  return data?.data !== undefined ? data.data : data;
}

// ----------------- AUTH API -----------------
export const apiLogin = async (email: string, password: string) => {
  const res = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse<{ token: string; user: any }>(res);
};

export const apiGetMe = async () => {
  const res = await fetch(`${API_BASE_URL}/auth/me`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<any>(res);
};

// ----------------- EVENTS API -----------------
export const apiGetEvents = async (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.append('category', category);
  if (search) params.append('search', search);

  const res = await fetch(`${API_BASE_URL}/events?${params.toString()}`);
  return handleResponse<EventItem[]>(res);
};

export const apiGetEventBySlug = async (slugOrId: string) => {
  const res = await fetch(`${API_BASE_URL}/events/${slugOrId}`);
  return handleResponse<EventItem>(res);
};

export const apiCreateEvent = async (eventData: Partial<EventItem>) => {
  const res = await fetch(`${API_BASE_URL}/events`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(eventData),
  });
  return handleResponse<EventItem>(res);
};

export const apiUpdateEvent = async (id: string, eventData: Partial<EventItem>) => {
  const res = await fetch(`${API_BASE_URL}/events/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(eventData),
  });
  return handleResponse<EventItem>(res);
};

export const apiDeleteEvent = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/events/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ id: string }>(res);
};

export const apiRegisterForEvent = async (slugOrId: string, registrationData: any) => {
  const res = await fetch(`${API_BASE_URL}/events/${slugOrId}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(registrationData),
  });
  return handleResponse<RegistrationRecord>(res);
};

// ----------------- HACKATHONS API -----------------
export const apiGetHackathons = async () => {
  const res = await fetch(`${API_BASE_URL}/hackathons`);
  return handleResponse<HackathonItem[]>(res);
};

export const apiGetHackathonById = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/hackathons/${id}`);
  return handleResponse<HackathonItem>(res);
};

export const apiCreateHackathon = async (data: Partial<HackathonItem>) => {
  const res = await fetch(`${API_BASE_URL}/hackathons`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<HackathonItem>(res);
};

export const apiUpdateHackathon = async (id: string, data: Partial<HackathonItem>) => {
  const res = await fetch(`${API_BASE_URL}/hackathons/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<HackathonItem>(res);
};

export const apiDeleteHackathon = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/hackathons/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ id: string }>(res);
};

export const apiRegisterForHackathon = async (id: string, data: any) => {
  const res = await fetch(`${API_BASE_URL}/hackathons/${id}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return handleResponse<HackathonTeamRecord>(res);
};

// ----------------- ARTICLES API -----------------
export const apiGetArticles = async (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category && category !== 'All Topics' && category !== 'All') {
    params.append('category', category);
  }
  if (search) params.append('search', search);

  const res = await fetch(`${API_BASE_URL}/articles?${params.toString()}`);
  return handleResponse<ArticleItem[]>(res);
};

export const apiGetArticleBySlug = async (slugOrId: string) => {
  const res = await fetch(`${API_BASE_URL}/articles/${slugOrId}`);
  return handleResponse<ArticleItem>(res);
};

export const apiCreateArticle = async (articleData: Partial<ArticleItem>) => {
  const res = await fetch(`${API_BASE_URL}/articles`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(articleData),
  });
  return handleResponse<ArticleItem>(res);
};

export const apiUpdateArticle = async (id: string, articleData: Partial<ArticleItem>) => {
  const res = await fetch(`${API_BASE_URL}/articles/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(articleData),
  });
  return handleResponse<ArticleItem>(res);
};

export const apiDeleteArticle = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/articles/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ id: string }>(res);
};

export const apiPreviewArticleUrl = async (url: string) => {
  const res = await fetch(`${API_BASE_URL}/articles/preview-url?url=${encodeURIComponent(url)}`);
  return handleResponse<any>(res);
};

// ----------------- GALLERY API -----------------
export const apiGetGallery = async (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category && category !== 'All' && category !== 'All moments') {
    params.append('category', category);
  }
  if (search) params.append('search', search);

  const res = await fetch(`${API_BASE_URL}/gallery?${params.toString()}`);
  return handleResponse<GalleryItem[]>(res);
};

export const apiCreateGalleryItem = async (data: Partial<GalleryItem>) => {
  const res = await fetch(`${API_BASE_URL}/gallery`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<GalleryItem>(res);
};

export const apiUpdateGalleryItem = async (id: string, data: Partial<GalleryItem>) => {
  const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<GalleryItem>(res);
};

export const apiDeleteGalleryItem = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/gallery/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ id: string }>(res);
};

// ----------------- REGISTRATIONS API (Admin) -----------------
export const apiGetAllRegistrations = async (filter?: {
  type?: string;
  status?: string;
  faculty?: string;
  search?: string;
  hackathonId?: string;
  eventId?: string;
}) => {
  const params = new URLSearchParams();
  if (filter?.type) params.append('type', filter.type);
  if (filter?.status && filter.status !== 'All') params.append('status', filter.status);
  if (filter?.faculty && filter.faculty !== 'All') params.append('faculty', filter.faculty);
  if (filter?.search) params.append('search', filter.search);
  if (filter?.hackathonId) params.append('hackathonId', filter.hackathonId);
  if (filter?.eventId) params.append('eventId', filter.eventId);

  const res = await fetch(`${API_BASE_URL}/registrations?${params.toString()}`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<{
    total: number;
    eventRegistrations: RegistrationRecord[];
    hackathonRegistrations: HackathonTeamRecord[];
  }>(res);
};

export const apiUpdateRegistrationStatus = async (
  id: string,
  status: string,
  azureSandboxStatus?: string
) => {
  const res = await fetch(`${API_BASE_URL}/registrations/${id}/status`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ status, azureSandboxStatus }),
  });
  return handleResponse<any>(res);
};

export const apiDeleteRegistration = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/registrations/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<any>(res);
};

export const apiExportRegistrationsCsvUrl = (query?: {
  type?: string;
  hackathonId?: string;
  eventId?: string;
}) => {
  const params = new URLSearchParams();
  if (query?.type) params.append('type', query.type);
  if (query?.hackathonId) params.append('hackathonId', query.hackathonId);
  if (query?.eventId) params.append('eventId', query.eventId);
  const q = params.toString();
  return `${API_BASE_URL}/registrations/export/csv${q ? `?${q}` : ''}`;
};

export const apiDownloadRegistrationsCsv = async (query?: {
  type?: string;
  hackathonId?: string;
  eventId?: string;
}) => {
  const url = apiExportRegistrationsCsvUrl(query);
  const token = localStorage.getItem('ms_club_admin_token');
  const res = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!res.ok) {
    const errData = await res.json().catch(() => null);
    throw new Error(errData?.message || 'Failed to download CSV export');
  }
  const blob = await res.blob();
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = objectUrl;
  const cdHeader = res.headers.get('content-disposition') || '';
  const match = /filename="?([^"]+)"?/i.exec(cdHeader);
  link.download = match?.[1] || 'msclub-registrations-master.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(objectUrl);
};

// ----------------- ADMIN DASHBOARD TELEMETRY -----------------
export const apiGetAdminOverview = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/overview`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<any>(res);
};

export const apiGetFormSchemas = async () => {
  const res = await fetch(`${API_BASE_URL}/admin/forms`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<any[]>(res);
};

export const apiSaveFormSchema = async (formData: any) => {
  const res = await fetch(`${API_BASE_URL}/admin/forms`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(formData),
  });
  return handleResponse<any>(res);
};

// ----------------- MESSAGES API -----------------
export const apiSubmitContactMessage = async (msg: Partial<ContactMessage>) => {
  const res = await fetch(`${API_BASE_URL}/messages`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(msg),
  });
  return handleResponse<ContactMessage>(res);
};

export const apiGetContactMessages = async (status?: string) => {
  const params = new URLSearchParams();
  if (status && status !== 'All') params.append('status', status);

  const res = await fetch(`${API_BASE_URL}/messages?${params.toString()}`, {
    headers: getAuthHeaders(),
  });
  return handleResponse<ContactMessage[]>(res);
};

export const apiUpdateContactMessageStatus = async (
  id: string,
  status: string,
  assignedLead?: string
) => {
  const res = await fetch(`${API_BASE_URL}/messages/${id}/status`, {
    method: 'PATCH',
    headers: getAuthHeaders(),
    body: JSON.stringify({ status, assignedLead }),
  });
  return handleResponse<ContactMessage>(res);
};

// ----------------- TEAM MEMBERS API -----------------
export const apiGetTeamMembers = async (category?: string, search?: string) => {
  const params = new URLSearchParams();
  if (category && category !== 'All') params.append('category', category);
  if (search) params.append('search', search);

  const res = await fetch(`${API_BASE_URL}/team?${params.toString()}`);
  return handleResponse<TeamMember[]>(res);
};

export const apiCreateTeamMember = async (data: Partial<TeamMember>) => {
  const res = await fetch(`${API_BASE_URL}/team`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<TeamMember>(res);
};

export const apiUpdateTeamMember = async (id: string, data: Partial<TeamMember>) => {
  const res = await fetch(`${API_BASE_URL}/team/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });
  return handleResponse<TeamMember>(res);
};

export const apiDeleteTeamMember = async (id: string) => {
  const res = await fetch(`${API_BASE_URL}/team/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse<{ id: string }>(res);
};

// ----------------- SETTINGS API -----------------
export const apiGetSettings = async () => {
  const res = await fetch(`${API_BASE_URL}/settings`);
  return handleResponse<any>(res);
};

export const apiUpdateSettings = async (settingsData: any) => {
  const res = await fetch(`${API_BASE_URL}/settings`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(settingsData),
  });
  return handleResponse<any>(res);
};
