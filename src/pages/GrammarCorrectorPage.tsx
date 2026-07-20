import { useState } from 'react';
import { PenLine } from 'lucide-react';
import { useHistory, useToast, useWordCount } from '../hooks';
import { processGrammar } from '../services/aiService';
import { downloadAsFile } from '../services/storageService';
import { GRAMMAR_MODES } from '../constants';
import type { GrammarFormData, GrammarMode, GenerationState } from '../types';
import { PageHeader, TextArea, Button, ResultCard, PillSelector } from '../components/common';

export default function GrammarCorrectorPage() {
  const [form, setForm] = useState<GrammarFormData>({ mode: 'correct-grammar', inputText: '' });
  const [state, setState] = useState<GenerationState>({ loading: false, error: null, result: null });
  const { addEntry } = useHistory();
  const { showToast } = useToast();
  
  const { words, characters, readingTime } = useWordCount(state.result || '');

  const handleProcess = async () => {
    if (form.inputText.trim().length < 10) {
      showToast('Please enter at least 10 characters', 'error');
      return;
    }

    setState({ loading: true, error: null, result: null });
    
    try {
      const result = await processGrammar(form);
      setState({ loading: false, error: null, result });
      
      const modeLabel = GRAMMAR_MODES.find(m => m.id === form.mode)?.label || form.mode;
      addEntry({
        tool: 'grammar',
        type: form.mode,
        label: `Grammar: ${modeLabel}`,
        inputSummary: form.inputText.substring(0, 50) + '...',
        output: result
      });
      
      showToast('Text processed successfully!');
    } catch (err: any) {
      const errorMessage = err?.message || 'Failed to process text';
      setState({ loading: false, error: errorMessage, result: null });
      showToast(errorMessage, 'error');
    }
  };

  const handleClear = () => {
    setForm({ ...form, inputText: '' });
    setState({ loading: false, error: null, result: null });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader 
        title="Grammar Corrector & Rewriter" 
        subtitle="Fix grammar, rewrite in any tone, humanize AI content"
        icon={PenLine}
      />

      <div className="mb-8 overflow-x-auto pb-2">
        <label className="text-sm font-medium text-text mb-3 block">Select Mode</label>
        <PillSelector 
          options={GRAMMAR_MODES} 
          selectedId={form.mode} 
          onSelect={(id) => setForm({...form, mode: id as GrammarMode})} 
          className="flex-nowrap md:flex-wrap"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Panel - Input */}
        <div className="bg-surface rounded-2xl border border-border p-6 shadow-sm flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-text">Input Text</h3>
            <span className="text-xs text-text-secondary">{form.inputText.length} chars</span>
          </div>
          
          <TextArea
            label=""
            placeholder="Paste or type your text here... (minimum 10 characters)"
            rows={15}
            value={form.inputText}
            onChange={e => setForm({...form, inputText: e.target.value})}
            className="flex-1 mb-6"
            showCounter={false}
          />

          <div className="flex flex-col gap-3 mt-auto">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handleProcess} 
              loading={state.loading}
              className="w-full"
            >
              ✨ Process Text
            </Button>
            <Button 
              variant="ghost" 
              onClick={handleClear}
              disabled={state.loading}
              className="w-full"
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Right Panel - Result */}
        <div className="h-[600px]">
          <ResultCard
            title="Result"
            content={state.result}
            loading={state.loading}
            wordCount={words}
            charCount={characters}
            readingTime={readingTime}
            onDownload={() => downloadAsFile(state.result!, 'corrected_text.txt')}
            onRegenerate={handleProcess}
            onClear={() => setState({...state, result: null})}
          />
        </div>
      </div>
    </div>
  );
}
