// ===== Tool Types =====
export type ToolType = 'email' | 'grammar' | 'blog';

// ===== Email Types =====
export type EmailType =
  | 'professional'
  | 'formal'
  | 'casual'
  | 'leave-application'
  | 'job-application'
  | 'thank-you'
  | 'complaint'
  | 'business';

export interface EmailFormData {
  emailType: EmailType;
  recipientName: string;
  recipientRole: string;
  subject: string;
  keyPoints: string;
  tone: string;
  senderName: string;
  senderRole: string;
}

// ===== Grammar Types =====
export type GrammarMode =
  | 'correct-grammar'
  | 'rewrite-professionally'
  | 'rewrite-casually'
  | 'rewrite-politely'
  | 'rewrite-confidently'
  | 'rewrite-naturally'
  | 'shorten-text'
  | 'expand-text'
  | 'humanize-ai';

export interface GrammarFormData {
  mode: GrammarMode;
  inputText: string;
}

// ===== Blog Types =====
export type BlogMode =
  | 'complete-blog'
  | 'seo-optimized'
  | 'generate-title'
  | 'meta-description'
  | 'blog-outline'
  | 'full-article'
  | 'conclusion'
  | 'multiple-tones';

export type WritingTone =
  | 'informative'
  | 'conversational'
  | 'persuasive'
  | 'academic'
  | 'witty';

export interface BlogFormData {
  mode: BlogMode;
  topic: string;
  keywords: string;
  tone: WritingTone;
  wordCount: number;
  targetAudience: string;
  existingContent: string;
  seoOptimized: boolean;
}

// ===== History Types =====
export interface HistoryEntry {
  id: string;
  tool: ToolType;
  type: string;
  label: string;
  inputSummary: string;
  output: string;
  timestamp: number;
}

// ===== Generation State =====
export interface GenerationState {
  loading: boolean;
  error: string | null;
  result: string | null;
}

// ===== Option Types =====
export interface OptionItem {
  id: string;
  label: string;
  description?: string;
  icon?: string;
}
