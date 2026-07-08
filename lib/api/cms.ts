import { API_BASE, REVALIDATE, PAGINATION } from '@/lib/config';
import { apiFetch } from './client';
import type {
  ContentSummaryDTO,
  ContentDTO,
  CategoryDTO,
  TagDTO,
  CommentDTO,
  MessageDTO,
  ContentTypeDTO,
  PageResult,
} from '@/lib/types/cms';

const BASE = '/api/public/cms';

export async function getContentTypes(): Promise<ContentTypeDTO[]> {
  return apiFetch<ContentTypeDTO[]>(`${BASE}/content-types`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getContentList(params: {
  contentTypeId?: number;
  categoryId?: number;
  tagId?: number;
  page?: number;
  size?: number;
}): Promise<PageResult<ContentSummaryDTO>> {
  const searchParams = new URLSearchParams();
  if (params.contentTypeId) searchParams.set('contentTypeId', String(params.contentTypeId));
  if (params.categoryId) searchParams.set('categoryId', String(params.categoryId));
  if (params.tagId) searchParams.set('tagId', String(params.tagId));
  searchParams.set('page', String(params.page || 1));
  searchParams.set('size', String(params.size || PAGINATION.defaultSize));

  return apiFetch<PageResult<ContentSummaryDTO>>(
    `${BASE}/contents?${searchParams.toString()}`,
    { revalidate: REVALIDATE.list },
  );
}

export async function getContentBySlug(slug: string): Promise<ContentDTO> {
  return apiFetch<ContentDTO>(`${BASE}/contents/${slug}`, {
    revalidate: REVALIDATE.content,
  });
}

export async function getContentById(id: number): Promise<ContentDTO> {
  return apiFetch<ContentDTO>(`${BASE}/contents/detail/${id}`, {
    revalidate: REVALIDATE.content,
  });
}

export async function getCategories(contentTypeId: number): Promise<CategoryDTO[]> {
  return apiFetch<CategoryDTO[]>(`${BASE}/categories/${contentTypeId}`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getTags(): Promise<TagDTO[]> {
  return apiFetch<TagDTO[]>(`${BASE}/tags`, {
    revalidate: REVALIDATE.site,
  });
}

export async function getComments(contentId: number, page = 1, size = 20): Promise<CommentDTO[]> {
  return apiFetch<CommentDTO[]>(
    `${BASE}/comments/${contentId}?page=${page}&size=${size}`,
    { revalidate: REVALIDATE.list },
  );
}

export async function submitComment(data: {
  contentId: number;
  parentId?: number;
  name: string;
  email?: string;
  content: string;
}): Promise<CommentDTO> {
  return apiFetch<CommentDTO>(`${BASE}/comments`, {
    method: 'POST',
    body: JSON.stringify(data),
    revalidate: 0,
  });
}

export async function submitMessage(data: {
  name: string;
  contact?: string;
  content: string;
}): Promise<MessageDTO> {
  return apiFetch<MessageDTO>(`${BASE}/messages`, {
    method: 'POST',
    body: JSON.stringify(data),
    revalidate: 0,
  });
}
