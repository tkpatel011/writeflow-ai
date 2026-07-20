import { Copy, Download, RefreshCw, Trash2, Check } from 'lucide-react';
import { useCopyClipboard } from '../../hooks';
import Button from './Button';

interface ResultCardProps {
  title?: string;
  content: string | null;
  loading?: boolean;
  onCopy?: () => void;
  onDownload?: () => void;
  onRegenerate?: () => void;
  onClear?: () => void;
  wordCount?: number;
  charCount?: number;
  readingTime?: number;
}

export default function ResultCard({
  title = 'Result',
  content,
  loading,
  onCopy,
  onDownload,
  onRegenerate,
  onClear,
  wordCount = 0,
  charCount = 0,
  readingTime = 1,
}: ResultCardProps) {
  const { copy, copied } = useCopyClipboard();

  const handleCopy = () => {
    if (content) {
      copy(content);
      if (onCopy) onCopy();
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-border flex flex-col shadow-sm h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-background/50">
        <h3 className="font-semibold text-text">{title}</h3>
        <div className="flex items-center gap-1">
          <Button
            variant="icon"
            size="sm"
            onClick={handleCopy}
            disabled={!content || loading}
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
          </Button>
          {onDownload && (
            <Button
              variant="icon"
              size="sm"
              onClick={onDownload}
              disabled={!content || loading}
              title="Download as file"
            >
              <Download className="w-4 h-4" />
            </Button>
          )}
          {onRegenerate && (
            <Button
              variant="icon"
              size="sm"
              onClick={onRegenerate}
              disabled={loading}
              title="Regenerate"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </Button>
          )}
          {onClear && (
            <Button
              variant="icon"
              size="sm"
              onClick={onClear}
              disabled={!content && !loading}
              title="Clear result"
              className="hover:text-danger hover:bg-danger-light"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-5 overflow-y-auto max-h-[500px] min-h-[200px]">
        {loading ? (
          <div className="space-y-4">
            <div className="h-4 skeleton w-3/4"></div>
            <div className="h-4 skeleton w-full"></div>
            <div className="h-4 skeleton w-5/6"></div>
            <div className="h-4 skeleton w-full"></div>
            <div className="h-4 skeleton w-2/3"></div>
          </div>
        ) : content ? (
          <div className="whitespace-pre-wrap text-text leading-relaxed font-sans text-sm md:text-base">
            {content}
          </div>
        ) : (
          <div className="h-full flex items-center justify-center text-text-muted italic">
            Your generated content will appear here...
          </div>
        )}
      </div>

      {/* Footer Stats */}
      {content && !loading && (
        <div className="bg-background/80 border-t border-border px-5 py-3 text-xs text-text-secondary flex justify-between items-center">
          <div className="flex gap-4">
            <span>Words: <strong className="text-text font-medium">{wordCount}</strong></span>
            <span>Chars: <strong className="text-text font-medium">{charCount}</strong></span>
          </div>
          <span>~{readingTime} min read</span>
        </div>
      )}
    </div>
  );
}
