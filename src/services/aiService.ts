import * as api from '../api/api';
import type { EmailFormData, GrammarFormData, BlogFormData } from '../types';

export async function generateEmail(data: EmailFormData): Promise<string> {
  const result = await api.generateEmail(data);
  if (!result.success || !result.data) {
    throw new Error(result.error || 'Failed to generate email content');
  }
  return result.data;
}

export async function processGrammar(data: GrammarFormData): Promise<string> {
  const result = await api.rewrite(data);
  if (!result.success || !result.data) {
    throw new Error(result.error || 'Failed to process grammar correction');
  }
  return result.data;
}

export async function generateBlog(data: BlogFormData): Promise<string> {
  const result = await api.generateBlog(data);
  if (!result.success || !result.data) {
    throw new Error(result.error || 'Failed to generate blog content');
  }
  return result.data;
}
