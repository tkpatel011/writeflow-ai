import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Search, Download, Upload, Trash2, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useHistory, useToast } from '../hooks';
import { exportHistory, importHistory, getStorageSize, downloadAsFile } from '../services/storageService';
import type { ToolType } from '../types';
import { PageHeader, EmptyState, Button, PillSelector } from '../components/common';

export default function HistoryPage() {
  const { entries, searchQuery, setSearchQuery, toolFilter, setToolFilter, deleteEntry, clearAll, refresh } = useHistory();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const storageStats = getStorageSize();

  const handleExport = () => {
    const data = exportHistory();
    downloadAsFile(data, 'writeflow-history.json', 'application/json');
    showToast('History exported successfully');
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importHistory(content);
      if (success) {
        refresh();
        showToast('History imported successfully');
      } else {
        showToast('Invalid history file format', 'error');
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all history? This cannot be undone.')) {
      clearAll();
      showToast('All history cleared');
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  const navigateToTool = (tool: string) => {
    if (tool === 'email') navigate('/email-writer');
    else if (tool === 'grammar') navigate('/grammar-corrector');
    else if (tool === 'blog') navigate('/blog-writer');
  };

  const formatTimeAgo = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const filterOptions = [
    { id: 'all', label: 'All' },
    { id: 'email', label: 'Email' },
    { id: 'grammar', label: 'Grammar' },
    { id: 'blog', label: 'Blog' }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader 
        title="Generation History" 
        subtitle="Browse and manage your past AI generations"
        icon={Clock}
      />

      {/* Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex-1 w-full max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted w-5 h-5" />
          <input
            type="text"
            placeholder="Search history..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-surface border border-border rounded-xl focus:border-primary focus:ring-2 focus:ring-primary/20 text-text outline-none transition-all"
          />
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
          <PillSelector
            options={filterOptions}
            selectedId={toolFilter || 'all'}
            onSelect={id => setToolFilter(id === 'all' ? undefined : id as ToolType)}
          />
        </div>
      </div>

      {/* Actions & Storage */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-surface p-4 rounded-xl border border-border">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleExport} icon={<Download className="w-4 h-4" />}>
            Export JSON
          </Button>
          <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()} icon={<Upload className="w-4 h-4" />}>
            Import
          </Button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImport}
            accept=".json"
            className="hidden"
          />
          {entries.length > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearAll} className="text-danger hover:bg-danger-light ml-auto">
              Clear All
            </Button>
          )}
        </div>

        <div className="w-full sm:w-48 text-right">
          <div className="text-xs text-text-secondary mb-1">{storageStats.used} MB of {storageStats.max} MB used</div>
          <div className="h-1.5 w-full bg-border rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${storageStats.percentage > 80 ? 'bg-danger' : 'bg-primary'}`}
              style={{ width: `${Math.min(100, storageStats.percentage)}%` }}
            />
          </div>
        </div>
      </div>

      {/* History List */}
      {entries.length === 0 ? (
        <EmptyState 
          icon={Clock}
          title={searchQuery ? "No results found" : "No history yet"}
          description={searchQuery ? "Try adjusting your search terms or filters." : "Your generated content will automatically be saved here."}
        />
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {entries.map(entry => {
              const isExpanded = expandedId === entry.id;
              
              const badgeColors = {
                email: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                grammar: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
                blog: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
              };
              
              const badgeColor = badgeColors[entry.tool as keyof typeof badgeColors] || badgeColors.email;

              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-surface rounded-2xl border border-border overflow-hidden shadow-sm"
                >
                  <div 
                    className="p-5 flex items-center justify-between cursor-pointer hover:bg-background transition-colors"
                    onClick={() => toggleExpand(entry.id)}
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${badgeColor}`}>
                        {entry.tool.charAt(0).toUpperCase() + entry.tool.slice(1)}
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-text font-semibold truncate">{entry.label}</h4>
                        <p className="text-text-secondary text-sm truncate">{entry.inputSummary}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pl-4">
                      <span className="text-text-muted text-xs whitespace-nowrap hidden sm:block">
                        {formatTimeAgo(entry.timestamp)}
                      </span>
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-text-muted" /> : <ChevronDown className="w-5 h-5 text-text-muted" />}
                    </div>
                  </div>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="p-5 border-t border-border bg-background/50">
                          <div className="bg-surface border border-border rounded-xl p-4 mb-4 max-h-96 overflow-y-auto whitespace-pre-wrap text-sm text-text">
                            {entry.output}
                          </div>
                          
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="danger"
                              size="sm"
                              onClick={() => {
                                if(window.confirm('Delete this entry?')) deleteEntry(entry.id);
                              }}
                              icon={<Trash2 className="w-4 h-4" />}
                            >
                              Delete
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => navigateToTool(entry.tool)}
                              icon={<ExternalLink className="w-4 h-4" />}
                            >
                              Open Again
                            </Button>
                            <Button
                              variant="secondary"
                              size="sm"
                              onClick={() => downloadAsFile(entry.output, `writeflow-${entry.tool}.txt`)}
                              icon={<Download className="w-4 h-4" />}
                            >
                              Download
                            </Button>
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => {
                                navigator.clipboard.writeText(entry.output);
                                showToast('Copied to clipboard');
                              }}
                            >
                              Copy
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
