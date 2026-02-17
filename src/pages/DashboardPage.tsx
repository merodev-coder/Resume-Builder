import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, FileText, MoreVertical, Edit2, Trash2, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useResumeStore } from '@/store/resumeStore';
import { useUserStore } from '@/store/userStore';
import type { Resume } from '@/types';
import { toast } from 'sonner';
import Sidebar from '@/components/layout/Sidebar';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { resumes, createResume, deleteResume, templates } = useResumeStore();
  const { user } = useUserStore();
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newResumeName, setNewResumeName] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('minimal');
  const [resumeToDelete, setResumeToDelete] = useState<Resume | null>(null);



  const handleCreateResume = () => {
    if (!newResumeName.trim()) {
      toast.error('Please enter a resume name');
      return;
    }

    const resume = createResume(newResumeName, selectedTemplate);
    toast.success('Resume created!');
    setIsCreateDialogOpen(false);
    setNewResumeName('');
    navigate(`/app/editor/${resume.id}`);
  };

  const handleDeleteResume = () => {
    if (resumeToDelete) {
      deleteResume(resumeToDelete.id);
      toast.success('Resume deleted');
      setResumeToDelete(null);
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(date));
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] flex">
      <Sidebar />

      <main className="flex-1 ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/5">
          <div className="px-8 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">
                Welcome back, {user?.name}
              </h1>
              <p className="text-[#A7ACBF] text-sm">
                {resumes.length === 0
                  ? 'Create your first resume to get started'
                  : `You have ${resumes.length} resume${resumes.length > 1 ? 's' : ''}`
                }
              </p>
            </div>
            <Button
              className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-full"
              onClick={() => {
                setNewResumeName(`My Resume ${resumes.length + 1}`);
                setIsCreateDialogOpen(true);
              }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Resume
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {resumes.length === 0 ? (
            // Empty state
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-24"
            >
              <div className="w-24 h-24 bg-indigo-500/10 rounded-2xl flex items-center justify-center mb-6">
                <FileText className="w-12 h-12 text-indigo-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Create your first resume
              </h2>
              <p className="text-[#A7ACBF] max-w-md text-center mb-8">
                Start building a professional resume with AI-powered suggestions
                and ATS optimization.
              </p>
              <Button
                className="bg-indigo-500 hover:bg-indigo-600 text-white rounded-full px-8 py-5"
                onClick={() => {
                  setNewResumeName(`My Resume ${resumes.length + 1}`);
                  setIsCreateDialogOpen(true);
                }}
              >
                <Plus className="w-5 h-5 mr-2" />
                Create Resume
              </Button>
            </motion.div>
          ) : (
            // Resume grid
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence>
                {resumes.map((resume, index) => (
                  <motion.div
                    key={resume.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-[#11141B] border-white/5 hover:border-indigo-500/30 transition-all group cursor-pointer"
                      onClick={() => navigate(`/app/editor/${resume.id}`)}
                    >
                      <CardContent className="p-0">
                        {/* Preview */}
                        <div className="aspect-[3/4] bg-gradient-to-br from-indigo-600/20 to-purple-700/20 rounded-t-lg relative overflow-hidden">
                          <div className="absolute inset-0 flex items-center justify-center">
                            <FileText className="w-16 h-16 text-indigo-400/50" />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-[#11141B] to-transparent" />

                          {/* Template badge */}
                          <div className="absolute top-4 left-4">
                            <span className="text-xs uppercase tracking-wider text-[#A7ACBF] bg-black/40 px-2 py-1 rounded">
                              {templates.find(t => t.id === resume.templateId)?.name || 'Custom'}
                            </span>
                          </div>

                          {/* Actions */}
                          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="bg-black/40 hover:bg-black/60 text-white">
                                  <MoreVertical className="w-4 h-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-[#1a1d26] border-white/10">
                                <DropdownMenuItem
                                  className="text-white hover:bg-white/10 cursor-pointer"
                                  onClick={() => navigate(`/app/editor/${resume.id}`)}
                                >
                                  <Edit2 className="w-4 h-4 mr-2" />
                                  Edit
                                </DropdownMenuItem>
                                <DropdownMenuItem
                                  className="text-red-400 hover:bg-red-500/10 cursor-pointer"
                                  onClick={() => setResumeToDelete(resume)}
                                >
                                  <Trash2 className="w-4 h-4 mr-2" />
                                  Delete
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        </div>

                        {/* Info */}
                        <div className="p-5">
                          <h3 className="font-semibold text-white truncate">{resume.name}</h3>
                          <div className="mt-2 flex items-center gap-2 text-sm text-[#A7ACBF]">
                            <Clock className="w-4 h-4" />
                            <span>Updated {formatDate(resume.updatedAt)}</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}

                {/* Add new card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: resumes.length * 0.1 }}
                >
                  <Card
                    className="bg-transparent border-dashed border-white/20 hover:border-indigo-500/50 transition-all cursor-pointer h-full"
                    onClick={() => {
                      setNewResumeName(`My Resume ${resumes.length + 1}`);
                      setIsCreateDialogOpen(true);
                    }}
                  >
                    <CardContent className="p-0 h-full">
                      <div className="aspect-[3/4] flex flex-col items-center justify-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center">
                          <Plus className="w-8 h-8 text-indigo-400" />
                        </div>
                        <span className="text-[#A7ACBF]">Create new resume</span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>
            </div>
          )}
        </div>
      </main>

      {/* Create Resume Dialog */}
      <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
        <DialogContent className="bg-[#11141B] border-white/10 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-xl flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400" />
              Create New Resume
            </DialogTitle>
            <DialogDescription className="text-[#A7ACBF]">
              Choose a name and template to get started
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Resume name</Label>
              <Input
                id="name"
                value={newResumeName}
                onChange={(e) => setNewResumeName(e.target.value)}
                placeholder="e.g., Software Engineer Resume"
                className="bg-[#0B0D10] border-white/10 text-white focus:border-indigo-500"
              />
            </div>

            <div className="space-y-2">
              <Label>Choose a template</Label>
              <div className="grid grid-cols-3 gap-3">
                {templates.slice(0, 3).map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template.id)}
                    className={`relative aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${selectedTemplate === template.id
                      ? 'border-indigo-500'
                      : 'border-white/10 hover:border-white/30'
                      }`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${template.id === 'minimal' ? 'from-gray-600 to-gray-800' :
                      template.id === 'modern' ? 'from-indigo-600 to-purple-700' :
                        'from-blue-600 to-cyan-700'
                      }`} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-white text-xs font-medium">{template.name}</span>
                    </div>
                    {selectedTemplate === template.id && (
                      <div className="absolute top-2 right-2 w-4 h-4 bg-indigo-500 rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsCreateDialogOpen(false)}
              className="border-white/10 text-white hover:bg-white/5"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCreateResume}
              className="bg-indigo-500 hover:bg-indigo-600 text-white"
            >
              Create Resume
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!resumeToDelete} onOpenChange={() => setResumeToDelete(null)}>
        <DialogContent className="bg-[#11141B] border-white/10 text-white">
          <DialogHeader>
            <DialogTitle>Delete Resume</DialogTitle>
            <DialogDescription className="text-[#A7ACBF]">
              Are you sure you want to delete &ldquo;{resumeToDelete?.name}&rdquo;? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setResumeToDelete(null)}
              className="border-white/10 text-white hover:bg-white/5"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteResume}
              className="bg-red-500 hover:bg-red-600 text-white"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
