import { motion } from 'framer-motion';
import { Mail, PenLine, FileText, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useHistory } from '../hooks';
import { EmptyState } from '../components/common';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function DashboardPage() {
  const { allEntries, stats } = useHistory();
  const recentEntries = allEntries.slice(0, 5);

  const formatRelativeTime = (timestamp: number) => {
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const daysDifference = Math.round((timestamp - Date.now()) / (1000 * 60 * 60 * 24));
    
    if (daysDifference === 0) {
      const hoursDifference = Math.round((timestamp - Date.now()) / (1000 * 60 * 60));
      if (hoursDifference === 0) {
        const minDiff = Math.round((timestamp - Date.now()) / (1000 * 60));
        return rtf.format(minDiff, 'minute');
      }
      return rtf.format(hoursDifference, 'hour');
    }
    return rtf.format(daysDifference, 'day');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Welcome */}
        <motion.div variants={item} className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-2">Welcome to WriteFlow AI 👋</h1>
          <p className="text-lg text-text-secondary">Your AI-powered writing workspace</p>
        </motion.div>

        {/* Stats Row */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-center gap-6">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-4 rounded-xl text-blue-600 dark:text-blue-400">
              <Mail className="w-8 h-8" />
            </div>
            <div>
              <div className="text-3xl font-bold text-text">{stats.emails}</div>
              <div className="text-text-secondary font-medium">Emails Generated</div>
            </div>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-center gap-6">
            <div className="bg-indigo-100 dark:bg-indigo-900/30 p-4 rounded-xl text-indigo-600 dark:text-indigo-400">
              <PenLine className="w-8 h-8" />
            </div>
            <div>
              <div className="text-3xl font-bold text-text">{stats.grammar}</div>
              <div className="text-text-secondary font-medium">Texts Corrected</div>
            </div>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-6 shadow-sm flex items-center gap-6">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-4 rounded-xl text-purple-600 dark:text-purple-400">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <div className="text-3xl font-bold text-text">{stats.blogs}</div>
              <div className="text-text-secondary font-medium">Blogs Written</div>
            </div>
          </div>
        </motion.div>

        {/* Tools */}
        <motion.div variants={item} className="mb-12">
          <h2 className="text-2xl font-bold text-text mb-6">Quick Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Email Writer */}
            <Link to="/email-writer" className="group block h-full">
              <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
                <div className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-3 rounded-xl">
                      <Mail className="w-6 h-6" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold text-text mb-2">Email Writer</h3>
                  <p className="text-text-secondary mb-4 flex-1">Generate professional, formal, or casual emails tailored to your needs.</p>
                  <span className="text-primary font-medium text-sm">Open Tool →</span>
                </div>
              </div>
            </Link>

            {/* Grammar Corrector */}
            <Link to="/grammar-corrector" className="group block h-full">
              <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>
                <div className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 p-3 rounded-xl">
                      <PenLine className="w-6 h-6" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold text-text mb-2">Grammar Corrector</h3>
                  <p className="text-text-secondary mb-4 flex-1">Fix errors, rewrite for tone, or expand/shorten your existing text.</p>
                  <span className="text-primary font-medium text-sm">Open Tool →</span>
                </div>
              </div>
            </Link>

            {/* Blog Writer */}
            <Link to="/blog-writer" className="group block h-full">
              <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all h-full flex flex-col relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-purple-500"></div>
                <div className="p-6 flex flex-col h-full">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-3 rounded-xl">
                      <FileText className="w-6 h-6" />
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                  <h3 className="text-xl font-bold text-text mb-2">Blog Writer</h3>
                  <p className="text-text-secondary mb-4 flex-1">Create SEO-optimized articles, outlines, and titles in seconds.</p>
                  <span className="text-primary font-medium text-sm">Open Tool →</span>
                </div>
              </div>
            </Link>
            
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={item}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-text flex items-center gap-2">
              <Clock className="w-6 h-6 text-text-muted" /> Recent Activity
            </h2>
            {recentEntries.length > 0 && (
              <Link to="/history" className="text-primary hover:underline text-sm font-medium">
                View All History →
              </Link>
            )}
          </div>

          {recentEntries.length === 0 ? (
            <EmptyState 
              icon={Clock} 
              title="No recent activity" 
              description="You haven't generated any content yet. Try using one of the tools above to get started!"
            />
          ) : (
            <div className="bg-surface border border-border rounded-2xl overflow-hidden shadow-sm">
              <ul className="divide-y divide-border">
                {recentEntries.map((entry) => (
                  <li key={entry.id} className="p-4 hover:bg-background transition-colors flex items-center gap-4">
                    <div className={`
                      shrink-0 px-3 py-1 rounded-full text-xs font-semibold
                      ${entry.tool === 'email' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' : ''}
                      ${entry.tool === 'grammar' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' : ''}
                      ${entry.tool === 'blog' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400' : ''}
                    `}>
                      {entry.tool.charAt(0).toUpperCase() + entry.tool.slice(1)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-text font-medium truncate">{entry.label}</p>
                      <p className="text-text-secondary text-sm truncate">{entry.inputSummary}</p>
                    </div>
                    <div className="text-text-muted text-xs whitespace-nowrap hidden sm:block">
                      {formatRelativeTime(entry.timestamp)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
