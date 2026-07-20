import { useState } from 'react';
import { FileText } from 'lucide-react';
import { useHistory, useToast, useWordCount } from '../hooks';
import { generateBlog } from '../services/aiService';
import { downloadAsFile } from '../services/storageService';
import { BLOG_MODES, WRITING_TONES, WORD_COUNT_OPTIONS } from '../constants';
import type { BlogFormData, BlogMode, GenerationState } from '../types';
import { PageHeader, Input, TextArea, Select, Toggle, Button, ResultCard } from '../components/common';

const DEFAULT_FORM: BlogFormData = {
  mode: 'complete-blog',
  topic: '',
  keywords: '',
  tone: 'informative',
  wordCount: 1000,
  targetAudience: '',
  existingContent: '',
  seoOptimized: true
};

export default function BlogWriterPage() {
  const [form, setForm] = useState<BlogFormData>(DEFAULT_FORM);
  const [state, setState] = useState<GenerationState>({ loading: false, error: null, result: null });
  const { addEntry } = useHistory();
  const { showToast } = useToast();
  
  const { words, characters, readingTime } = useWordCount(state.result || '');

  const handleGenerate = async () => {
    if (!form.topic.trim()) {
      showToast('Blog topic is required', 'error');
      return;
    }

    if (form.mode === 'conclusion' && !form.existingContent.trim()) {
      showToast('Existing content is required for a conclusion', 'error');
      return;
    }

    setState({ loading: true, error: null, result: null });
    
    try {
      const result = await generateBlog(form);
      setState({ loading: false, error: null, result });
      
      addEntry({
        tool: 'blog',
        type: form.mode,
        label: `Blog: ${form.topic}`,
        inputSummary: form.keywords || form.topic,
        output: result
      });
      
      showToast('Blog content generated successfully!');
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to generate blog';
      setState({ loading: false, error: errorMessage, result: null });
      showToast(errorMessage, 'error');
    }
  };

  const handleClear = () => {
    setForm(DEFAULT_FORM);
    setState({ loading: false, error: null, result: null });
  };

  const wordCountOptionsStr = WORD_COUNT_OPTIONS.map(opt => ({
    value: opt.value.toString(),
    label: opt.label
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader 
        title="Blog Writer" 
        subtitle="Create SEO-optimized blog content with AI"
        icon={FileText}
      />

      {/* Mode Selector */}
      <div className="mb-8">
        <label className="text-sm font-medium text-text mb-3 block">Select Output Type</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BLOG_MODES.map(mode => {
            const isSelected = form.mode === mode.id;
            return (
              <div 
                key={mode.id}
                onClick={() => setForm({...form, mode: mode.id as BlogMode})}
                className={`p-4 rounded-xl border cursor-pointer transition-all text-center flex flex-col items-center justify-center h-full ${
                  isSelected 
                    ? 'bg-primary border-primary text-white shadow-md' 
                    : 'bg-surface border-border hover:border-primary/50'
                }`}
              >
                <div className="font-semibold text-sm mb-1">{mode.label}</div>
                <div className={`text-xs ${isSelected ? 'text-primary-light' : 'text-text-secondary'}`}>
                  {mode.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {/* Left Panel - Form */}
        <div className="lg:col-span-2 bg-surface rounded-2xl border border-border p-6 shadow-sm flex flex-col gap-5 h-fit">
          <Input
            label="Blog Topic *"
            placeholder="e.g. The Future of AI in Healthcare"
            value={form.topic}
            onChange={e => setForm({...form, topic: e.target.value})}
          />

          <Input
            label="Target Keywords"
            placeholder="e.g. AI, healthcare, technology"
            value={form.keywords}
            onChange={e => setForm({...form, keywords: e.target.value})}
          />

          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Writing Tone"
              options={WRITING_TONES.map(t => ({ value: t.id, label: t.label }))}
              value={form.tone}
              onChange={e => setForm({...form, tone: e.target.value as any})}
            />
            <Select
              label="Target Word Count"
              options={wordCountOptionsStr}
              value={form.wordCount.toString()}
              onChange={e => setForm({...form, wordCount: parseInt(e.target.value, 10)})}
            />
          </div>

          <Input
            label="Target Audience"
            placeholder="e.g. Startup founders, Students"
            value={form.targetAudience}
            onChange={e => setForm({...form, targetAudience: e.target.value})}
          />

          {form.mode === 'conclusion' && (
            <TextArea
              label="Existing Content"
              placeholder="Paste your existing blog post here so we can write a relevant conclusion..."
              rows={4}
              value={form.existingContent}
              onChange={e => setForm({...form, existingContent: e.target.value})}
            />
          )}

          <div className="py-2">
            <Toggle
              label="SEO Optimized"
              description="Include meta descriptions and optimize heading structure"
              checked={form.seoOptimized}
              onChange={checked => setForm({...form, seoOptimized: checked})}
            />
          </div>

          <div className="pt-4 flex flex-col gap-3 mt-auto">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handleGenerate} 
              loading={state.loading}
              className="w-full"
            >
              ✨ Generate Blog
            </Button>
            <Button 
              variant="ghost" 
              onClick={handleClear}
              disabled={state.loading}
              className="w-full"
            >
              Clear Form
            </Button>
          </div>
        </div>

        {/* Right Panel - Result */}
        <div className="lg:col-span-3 h-[700px]">
          <ResultCard
            title="Generated Content"
            content={state.result}
            loading={state.loading}
            wordCount={words}
            charCount={characters}
            readingTime={readingTime}
            onDownload={() => downloadAsFile(state.result!, 'blog-post.md', 'text/markdown')}
            onRegenerate={handleGenerate}
            onClear={() => setState({...state, result: null})}
          />
        </div>
      </div>
    </div>
  );
}
