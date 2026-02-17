import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useResumeStore } from '@/store/resumeStore';
import { ResumePreview } from '@/components/resume/ResumePreview';
import { Link } from 'react-router-dom';

export default function PublicResumePage() {
  const { resumeId } = useParams<{ username: string; resumeId: string }>();
  const { resumes } = useResumeStore();
  
  // Find the resume (in a real app, this would fetch from an API)
  const resume = resumes.find((r) => r.id === resumeId);

  if (!resume) {
    return (
      <div className="min-h-screen bg-[#0B0D10] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Resume not found</h1>
          <p className="text-[#A7ACBF] mb-6">The resume you&apos;re looking for doesn&apos;t exist.</p>
          <Link to="/">
            <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
              Go home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0c0f]">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-30 bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-white font-semibold">ResumeAI</span>
            </Link>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                className="border-white/10 text-white hover:bg-white/5"
                onClick={() => window.print()}
              >
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              <Link to="/signup">
                <Button className="bg-indigo-500 hover:bg-indigo-600 text-white">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Create your own
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Resume Preview */}
      <main className="py-8 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
            <ResumePreview resume={resume} />
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center">
        <p className="text-[#A7ACBF] text-sm">
          Created with{' '}
          <Link to="/" className="text-indigo-400 hover:text-indigo-300">
            ResumeAI
          </Link>
        </p>
      </footer>
    </div>
  );
}
