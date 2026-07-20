import type { EmailType, GrammarMode, BlogMode, WritingTone, OptionItem } from '../types';

// ===== Email Type Options =====
export const EMAIL_TYPES: (OptionItem & { id: EmailType; defaultTone: string })[] = [
  { id: 'professional', label: 'Professional Email', description: 'Standard workplace communication', defaultTone: 'Professional', icon: 'Briefcase' },
  { id: 'formal', label: 'Formal Email', description: 'Official and formal correspondence', defaultTone: 'Formal', icon: 'GraduationCap' },
  { id: 'casual', label: 'Casual Email', description: 'Friendly and conversational', defaultTone: 'Casual', icon: 'Coffee' },
  { id: 'leave-application', label: 'Leave Application', description: 'Request time off from work', defaultTone: 'Formal', icon: 'CalendarOff' },
  { id: 'job-application', label: 'Job Application', description: 'Apply for a new position', defaultTone: 'Professional', icon: 'UserCheck' },
  { id: 'thank-you', label: 'Thank You Email', description: 'Express gratitude and appreciation', defaultTone: 'Warm', icon: 'Heart' },
  { id: 'complaint', label: 'Complaint Email', description: 'Address issues professionally', defaultTone: 'Assertive', icon: 'AlertTriangle' },
  { id: 'business', label: 'Business Email', description: 'B2B proposals and outreach', defaultTone: 'Professional', icon: 'Building2' },
];

// ===== Grammar Mode Options =====
export const GRAMMAR_MODES: (OptionItem & { id: GrammarMode })[] = [
  { id: 'correct-grammar', label: 'Correct Grammar', description: 'Fix spelling, punctuation & grammar' },
  { id: 'rewrite-professionally', label: 'Rewrite Professionally', description: 'Formal business language' },
  { id: 'rewrite-casually', label: 'Rewrite Casually', description: 'Friendly, relaxed tone' },
  { id: 'rewrite-politely', label: 'Rewrite Politely', description: 'Soft and diplomatic tone' },
  { id: 'rewrite-confidently', label: 'Rewrite Confidently', description: 'Assertive and decisive' },
  { id: 'rewrite-naturally', label: 'Rewrite Naturally', description: 'Sound more human & organic' },
  { id: 'shorten-text', label: 'Shorten Text', description: 'Condense while keeping meaning' },
  { id: 'expand-text', label: 'Expand Text', description: 'Add detail and depth' },
  { id: 'humanize-ai', label: 'Humanize AI Content', description: 'Make AI text sound human' },
];

// ===== Blog Mode Options =====
export const BLOG_MODES: (OptionItem & { id: BlogMode })[] = [
  { id: 'complete-blog', label: 'Complete Blog', description: 'Full article from start to finish', icon: 'FileText' },
  { id: 'seo-optimized', label: 'SEO Optimized', description: 'Rank higher on search engines', icon: 'TrendingUp' },
  { id: 'generate-title', label: 'Generate Title', description: 'Compelling blog title ideas', icon: 'Type' },
  { id: 'meta-description', label: 'Meta Description', description: 'SEO-friendly meta tags', icon: 'Tag' },
  { id: 'blog-outline', label: 'Blog Outline', description: 'Structured heading framework', icon: 'List' },
  { id: 'full-article', label: 'Full Article', description: 'Complete article body', icon: 'AlignLeft' },
  { id: 'conclusion', label: 'Conclusion', description: 'Strong closing section', icon: 'CheckCircle' },
  { id: 'multiple-tones', label: 'Multiple Tones', description: 'Same topic, different styles', icon: 'Palette' },
];

// ===== Writing Tones =====
export const WRITING_TONES: { id: WritingTone; label: string }[] = [
  { id: 'informative', label: 'Informative' },
  { id: 'conversational', label: 'Conversational' },
  { id: 'persuasive', label: 'Persuasive' },
  { id: 'academic', label: 'Academic' },
  { id: 'witty', label: 'Witty' },
];

// ===== Word Count Options =====
export const WORD_COUNT_OPTIONS = [
  { value: 500, label: 'Short (~500 words)' },
  { value: 1000, label: 'Medium (~1,000 words)' },
  { value: 1500, label: 'Long (~1,500 words)' },
  { value: 2000, label: 'Extra Long (~2,000 words)' },
];

// ===== Navigation =====
export const NAV_LINKS = [
  { path: '/', label: 'Home', icon: 'Home' },
  { path: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { path: '/email-writer', label: 'Email Writer', icon: 'Mail' },
  { path: '/grammar-corrector', label: 'Grammar', icon: 'PenLine' },
  { path: '/blog-writer', label: 'Blog Writer', icon: 'FileText' },
  { path: '/history', label: 'History', icon: 'Clock' },
];

// ===== Local Storage Keys =====
export const STORAGE_KEYS = {
  HISTORY: 'writeflow_history',
  THEME: 'writeflow_theme',
  EMAIL_FORM: 'writeflow_email_draft',
  GRAMMAR_FORM: 'writeflow_grammar_draft',
  BLOG_FORM: 'writeflow_blog_draft',
} as const;
