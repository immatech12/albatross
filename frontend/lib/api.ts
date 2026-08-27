// ALBATROSS API Client
// All communication with the Laravel backend REST API

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api/v1';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
    next: { revalidate: 60 }, // ISR: revalidate every 60 seconds
    ...options,
  });

  if (!res.ok) {
    throw new Error(`API error ${res.status}: ${path}`);
  }

  return res.json();
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ApiMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface Continent {
  id: number;
  name: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  hero_image: string | null;
  hero_image_alt: string | null;
  latitude: number | null;
  longitude: number | null;
  is_featured: boolean;
  countries_count: number;
  stories_count?: number;
  videos_count?: number;
  meta_title?: string;
  meta_description?: string;
}

export interface Country {
  id: number;
  name: string;
  slug: string;
  short_description: string | null;
  description?: string | null;
  hero_image: string | null;
  hero_image_alt: string | null;
  continent: { name: string; slug: string };
  capital: string | null;
  currency: string | null;
  currency_code: string | null;
  languages: string[];
  is_featured: boolean;
  latitude: number | null;
  longitude: number | null;
  places_count: number;
  stories_count: number;
  videos_count: number;
  history?: string | null;
  culture?: string | null;
  food?: string | null;
  climate?: string | null;
  best_time_to_visit?: string | null;
  travel_info?: string | null;
  population?: number | null;
  area_km2?: number | null;
  meta_title?: string;
  meta_description?: string;
}

export interface Place {
  id: number;
  name: string;
  slug: string;
  short_description: string | null;
  description?: string | null;
  hero_image: string | null;
  hero_image_alt: string | null;
  country: { name: string; slug: string };
  continent: { name: string; slug: string };
  is_featured: boolean;
  latitude: number | null;
  longitude: number | null;
  stories_count: number;
  why_visit?: string | null;
  what_to_see?: string | null;
  best_time_to_visit?: string | null;
  food?: string | null;
  travel_info?: string | null;
  meta_title?: string;
  meta_description?: string;
}

export interface Story {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content?: string | null;
  hero_image: string | null;
  hero_image_alt: string | null;
  hero_image_credit: string | null;
  category: { name: string; slug: string } | null;
  country: { name: string; slug: string } | null;
  place: { name: string; slug: string } | null;
  continent?: { name: string; slug: string } | null;
  author: { name: string } | null;
  tags?: { name: string; slug: string }[];
  is_featured: boolean;
  read_time_minutes: number | null;
  view_count: number;
  published_at: string;
  meta_title?: string;
  meta_description?: string;
}

export interface Video {
  id: number;
  title: string;
  slug: string;
  youtube_video_id: string;
  youtube_embed_url: string;
  thumbnail_url: string;
  creator: string | null;
  duration_seconds: number | null;
  description?: string | null;
  country: { name: string; slug: string } | null;
  place: { name: string; slug: string } | null;
  continent?: { name: string; slug: string } | null;
  category: { name: string; slug: string } | null;
  is_featured: boolean;
  view_count: number;
  published_at: string;
}

export interface SearchResult {
  type: 'country' | 'place' | 'story' | 'video';
  id: number;
  title: string;
  excerpt: string | null;
  slug: string;
  hero_image?: string | null;
  thumbnail?: string | null;
  country?: string;
  category?: string;
}

export interface Advertisement {
  id: number;
  title: string;
  image_url: string;
  destination_url: string;
  placement: string;
}

// ─── API Functions ─────────────────────────────────────────────────────────────

export const api = {
  // Continents
  getContinents: () =>
    apiFetch<{ data: Continent[] }>('/continents'),

  getContinent: (slug: string) =>
    apiFetch<{ data: Continent }>(`/continents/${slug}`),

  getContinentCountries: (slug: string) =>
    apiFetch<{ data: Country[] }>(`/continents/${slug}/countries`),

  // Countries
  getCountries: (params?: { featured?: boolean; continent?: string }) => {
    const q = new URLSearchParams();
    if (params?.featured) q.set('featured', 'true');
    if (params?.continent) q.set('continent', params.continent);
    return apiFetch<{ data: Country[] }>(`/countries?${q}`);
  },

  getCountry: (slug: string) =>
    apiFetch<{ data: Country }>(`/countries/${slug}`),

  getCountryPlaces: (slug: string) =>
    apiFetch<{ data: Place[] }>(`/countries/${slug}/places`),

  getCountryStories: (slug: string, page = 1) =>
    apiFetch<{ data: Story[]; meta: ApiMeta }>(`/countries/${slug}/stories?page=${page}`),

  getCountryVideos: (slug: string, page = 1) =>
    apiFetch<{ data: Video[]; meta: ApiMeta }>(`/countries/${slug}/videos?page=${page}`),

  // Places
  getPlaces: (params?: { featured?: boolean; country?: string }) => {
    const q = new URLSearchParams();
    if (params?.featured) q.set('featured', 'true');
    if (params?.country) q.set('country', params.country);
    return apiFetch<{ data: Place[] }>(`/places?${q}`);
  },

  getPlace: (slug: string) =>
    apiFetch<{ data: Place }>(`/places/${slug}`),

  getPlaceStories: (slug: string, page = 1) =>
    apiFetch<{ data: Story[]; meta: ApiMeta }>(`/places/${slug}/stories?page=${page}`),

  // Stories
  getStories: (params?: { category?: string; country?: string; continent?: string; featured?: boolean; page?: number; per_page?: number }) => {
    const q = new URLSearchParams();
    if (params?.category) q.set('category', params.category);
    if (params?.country) q.set('country', params.country);
    if (params?.continent) q.set('continent', params.continent);
    if (params?.featured) q.set('featured', 'true');
    if (params?.page) q.set('page', String(params.page));
    if (params?.per_page) q.set('per_page', String(params.per_page));
    return apiFetch<{ data: Story[]; meta: ApiMeta }>(`/stories?${q}`);
  },

  getStory: (slug: string) =>
    apiFetch<{ data: Story }>(`/stories/${slug}`),

  // Videos
  getVideos: (params?: { category?: string; country?: string; featured?: boolean; page?: number; per_page?: number }) => {
    const q = new URLSearchParams();
    if (params?.category) q.set('category', params.category);
    if (params?.country) q.set('country', params.country);
    if (params?.featured) q.set('featured', 'true');
    if (params?.page) q.set('page', String(params.page));
    if (params?.per_page) q.set('per_page', String(params.per_page));
    return apiFetch<{ data: Video[]; meta: ApiMeta }>(`/videos?${q}`);
  },

  getVideo: (slug: string) =>
    apiFetch<{ data: Video }>(`/videos/${slug}`),

  // Search
  search: (q: string) =>
    apiFetch<{ data: SearchResult[]; query: string; total: number }>(`/search?q=${encodeURIComponent(q)}`),

  // Ads
  getAd: (placement: string) =>
    apiFetch<{ data: Advertisement | null }>(`/ads/${placement}`),

  trackImpression: (id: number, pageUrl: string) =>
    fetch(`${API_BASE}/ads/${id}/impression`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page_url: pageUrl }),
    }),

  trackClick: (id: number, pageUrl: string) =>
    fetch(`${API_BASE}/ads/${id}/click`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ page_url: pageUrl }),
    }),
};
