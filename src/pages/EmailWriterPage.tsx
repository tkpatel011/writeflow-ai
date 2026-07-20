import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useHistory, useToast, useWordCount } from '../hooks';
import { generateEmail } from '../services/aiService';
import { downloadAsFile } from '../services/storageService';
import { EMAIL_TYPES } from '../constants';
import type { EmailFormData, EmailType, GenerationState } from '../types';
import { PageHeader, Input, TextArea, Select, Button, ResultCard, PillSelector } from '../components/common';

const DEFAULT_FORM: EmailFormData = {
  emailType: 'professional',
  recipientName: '',
  recipientRole: '',
  subject: '',
  keyPoints: '',
  tone: 'Professional',
  senderName: '',
  senderRole: ''
};

export default function EmailWriterPage() {
  const [form, setForm] = useState<EmailFormData>(DEFAULT_FORM);
  const [state, setState] = useState<GenerationState>({ loading: false, error: null, result: null });
  const { addEntry } = useHistory();
  const { showToast } = useToast();
  
  const { words, characters, readingTime } = useWordCount(state.result || '');

  const handleTypeSelect = (id: string) => {
    const type = EMAIL_TYPES.find(t => t.id === id);
    if (type) {
      setForm(prev => ({
        ...prev,
        emailType: id as EmailType,
        tone: type.defaultTone
      }));
    }
  };

  const handleGenerate = async () => {
    if (!form.subject.trim()) {
      showToast('Subject is required', 'error');
      return;
    }
    if (!form.keyPoints.trim()) {
      showToast('Key points are required', 'error');
      return;
    }

    setState({ loading: true, error: null, result: null });
    
    try {
      const result = await generateEmail(form);
      setState({ loading: false, error: null, result });
      
      addEntry({
        tool: 'email',
        type: form.emailType,
        label: `Email: ${form.subject}`,
        inputSummary: form.keyPoints.substring(0, 50) + '...',
        output: result
      });
      
      showToast('Email generated successfully!');
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to generate email';
      setState({ loading: false, error: errorMessage, result: null });
      showToast(errorMessage, 'error');
    }
  };

  const handleClear = () => {
    setForm(DEFAULT_FORM);
    setState({ loading: false, error: null, result: null });
  };

  const toneOptions = [
    { value: 'Professional', label: 'Professional' },
    { value: 'Formal', label: 'Formal' },
    { value: 'Casual', label: 'Casual' },
    { value: 'Warm', label: 'Warm' },
    { value: 'Assertive', label: 'Assertive' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader 
        title="Email Writer" 
        subtitle="Generate professional emails instantly"
        icon={Mail}
      />

      <div className="mb-8">
        <label className="text-sm font-medium text-text mb-2 block">Select Email Type</label>
        <PillSelector 
          options={EMAIL_TYPES} 
          selectedId={form.emailType} 
          onSelect={handleTypeSelect} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Form */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="Recipient Name"
              placeholder="e.g. John Doe"
              value={form.recipientName}
              onChange={e => setForm({...form, recipientName: e.target.value})}
            />
            <Input
              label="Recipient Role (Optional)"
              placeholder="e.g. Hiring Manager"
              value={form.recipientRole}
              onChange={e => setForm({...form, recipientRole: e.target.value})}
            />
          </div>

          <Input
            label="Subject / Topic *"
            placeholder="What is this email about?"
            value={form.subject}
            onChange={e => setForm({...form, subject: e.target.value})}
          />

          <TextArea
            label="Key Points to Include *"
            placeholder="List the main points you want to cover..."
            rows={5}
            value={form.keyPoints}
            onChange={e => setForm({...form, keyPoints: e.target.value})}
          />

          <Select
            label="Tone"
            options={toneOptions}
            value={form.tone}
            onChange={e => setForm({...form, tone: e.target.value})}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Input
              label="Your Name"
              placeholder="e.g. Alex"
              value={form.senderName}
              onChange={e => setForm({...form, senderName: e.target.value})}
            />
            <Input
              label="Your Role (Optional)"
              placeholder="e.g. Developer"
              value={form.senderRole}
              onChange={e => setForm({...form, senderRole: e.target.value})}
            />
          </div>

          <div className="pt-2 flex flex-col gap-3 mt-auto">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handleGenerate} 
              loading={state.loading}
              className="w-full"
            >
              ✨ Generate Email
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
        <div>
          <ResultCard
            title="Generated Email"
            content={state.result}
            loading={state.loading}
            wordCount={words}
            charCount={characters}
            readingTime={readingTime}
            onDownload={() => downloadAsFile(state.result!, 'email.txt')}
            onRegenerate={handleGenerate}
            onClear={() => setState({...state, result: null})}
          />
        </div>
      </div>
    </div>
  );
}
