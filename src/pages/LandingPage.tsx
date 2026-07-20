import { motion } from 'framer-motion';
import { Mail, PenLine, FileText, MousePointerClick, Keyboard, Sparkles, Shield, Zap, Brain, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function LandingPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-purple-950/40 dark:to-slate-900">
        <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 dark:bg-primary/20 rounded-full blur-3xl opacity-50 mix-blend-multiply dark:mix-blend-lighten animate-pulse-glow" />
        <div className="absolute bottom-10 right-20 w-80 h-80 bg-accent/20 dark:bg-accent/20 rounded-full blur-3xl opacity-50 mix-blend-multiply dark:mix-blend-lighten animate-pulse-glow" style={{ animationDelay: '1s' }} />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl mx-auto">
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-text tracking-tight mb-6">
              Write <span className="text-primary">Better</span>, <span className="text-accent">Faster</span>, <span className="text-primary">Smarter</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl text-text-secondary mb-10 leading-relaxed">
              AI-powered writing assistant for emails, grammar correction, and blog content. No signup required. 100% free.
            </motion.p>
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard" className="inline-flex justify-center items-center px-8 py-4 rounded-xl bg-primary text-white font-semibold text-lg hover:bg-primary-hover hover:scale-105 transition-all shadow-lg shadow-primary/30">
                Get Started Free →
              </Link>
              <a href="#tools" className="inline-flex justify-center items-center px-8 py-4 rounded-xl border-2 border-primary text-primary font-semibold text-lg hover:bg-primary/5 transition-all">
                Explore Tools
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Tools Section */}
      <section id="tools" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-text mb-4">Powerful AI Writing Tools</h2>
            <p className="text-lg text-text-secondary">Everything you need to write compelling content effortlessly.</p>
          </div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Tool 1 */}
            <motion.div variants={fadeIn} className="bg-surface rounded-2xl p-8 border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-text mb-3">Email Writer</h3>
              <p className="text-text-secondary mb-6 flex-1">Generate professional emails in seconds. From job applications to business proposals.</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-semibold px-3 py-1 bg-background rounded-full border border-border">8 email types</span>
                <Link to="/email-writer" className="text-primary font-medium hover:underline flex items-center">
                  Try it <span className="ml-1">→</span>
                </Link>
              </div>
            </motion.div>

            {/* Tool 2 */}
            <motion.div variants={fadeIn} className="bg-surface rounded-2xl p-8 border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
              <div className="w-14 h-14 bg-accent/10 text-accent rounded-xl flex items-center justify-center mb-6">
                <PenLine className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-text mb-3">Grammar Corrector</h3>
              <p className="text-text-secondary mb-6 flex-1">Fix grammar and rewrite in any tone. Make your text sound more professional, casual, or human.</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-semibold px-3 py-1 bg-background rounded-full border border-border">9 modes</span>
                <Link to="/grammar-corrector" className="text-primary font-medium hover:underline flex items-center">
                  Try it <span className="ml-1">→</span>
                </Link>
              </div>
            </motion.div>

            {/* Tool 3 */}
            <motion.div variants={fadeIn} className="bg-surface rounded-2xl p-8 border border-border hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-text mb-3">Blog Writer</h3>
              <p className="text-text-secondary mb-6 flex-1">Create SEO-optimized blog content. Generate outlines, titles, meta descriptions, and full articles.</p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-xs font-semibold px-3 py-1 bg-background rounded-full border border-border">8 modes</span>
                <Link to="/blog-writer" className="text-primary font-medium hover:underline flex items-center">
                  Try it <span className="ml-1">→</span>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-text mb-4">How It Works</h2>
            <p className="text-lg text-text-secondary">Three simple steps to better writing.</p>
          </div>

          <div className="relative">
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 border-t-2 border-dashed border-border z-0"></div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-background rounded-full border-4 border-surface shadow-md flex items-center justify-center mb-6 relative">
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">1</span>
                  <MousePointerClick className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-xl font-bold text-text mb-2">Choose Your Tool</h4>
                <p className="text-text-secondary">Select the right AI tool for your specific writing task.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-background rounded-full border-4 border-surface shadow-md flex items-center justify-center mb-6 relative">
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">2</span>
                  <Keyboard className="w-10 h-10 text-accent" />
                </div>
                <h4 className="text-xl font-bold text-text mb-2">Enter Details</h4>
                <p className="text-text-secondary">Provide a brief prompt, keywords, or the text you want to improve.</p>
              </div>

              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-background rounded-full border-4 border-surface shadow-md flex items-center justify-center mb-6 relative">
                  <span className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">3</span>
                  <Sparkles className="w-10 h-10 text-success" />
                </div>
                <h4 className="text-xl font-bold text-text mb-2">Get AI Results</h4>
                <p className="text-text-secondary">Instantly receive high-quality, perfectly formatted content.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-surface border border-border shadow-sm">
              <Shield className="w-6 h-6 text-primary" />
              <span className="font-semibold text-text">No Login Required</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-surface border border-border shadow-sm">
              <Zap className="w-6 h-6 text-warning" />
              <span className="font-semibold text-text">100% Free</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-surface border border-border shadow-sm">
              <Brain className="w-6 h-6 text-accent" />
              <span className="font-semibold text-text">AI Powered</span>
            </div>
            <div className="flex items-center gap-3 px-6 py-4 rounded-full bg-surface border border-border shadow-sm">
              <Lock className="w-6 h-6 text-success" />
              <span className="font-semibold text-text">Privacy First (Local Storage)</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/10 via-accent/10 to-purple-500/10 border-t border-border">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-text mb-6">Ready to Write Better?</h2>
          <p className="text-xl text-text-secondary mb-10">Start using WriteFlow AI now — no signup needed, totally free.</p>
          <Link to="/dashboard" className="inline-flex justify-center items-center px-10 py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary-hover transition-all shadow-xl shadow-primary/30">
            Open Dashboard →
          </Link>
        </div>
      </section>
    </div>
  );
}
