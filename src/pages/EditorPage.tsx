import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Save, 
  Download, 
  LayoutGrid, 
  Sparkles,
  Plus,
  Trash2,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { useResumeStore } from '@/store/resumeStore';
import { toast } from 'sonner';
import { ResumePreview } from '@/components/resume/ResumePreview';
import type { Experience, Education, Project } from '@/types';

export default function EditorPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { 
    resumes, 
    currentResume, 
    setCurrentResume, 
    updatePersonalInfo,
    addExperience,
    updateExperience,
    deleteExperience,
    addEducation,
    updateEducation,
    deleteEducation,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    deleteProject,
    changeTemplate,
    templates
  } = useResumeStore();

  const [isTemplateDialogOpen, setIsTemplateDialogOpen] = useState(false);
  const [isAiImproving, setIsAiImproving] = useState(false);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    const resume = resumes.find((r) => r.id === id);
    if (resume) {
      setCurrentResume(resume);
    } else {
      navigate('/app');
    }
  }, [id, resumes, setCurrentResume, navigate]);

  if (!currentResume) {
    return null;
  }

  const handleAiImprove = async (field: string) => {
    setIsAiImproving(true);
    // Simulate AI improvement
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const improvements: Record<string, string> = {
      summary: 'Results-driven professional with 5+ years of experience in developing innovative solutions. Proven track record of delivering high-impact projects that increased efficiency by 40% and reduced costs by 25%.',
    };
    
    if (field === 'summary') {
      updatePersonalInfo(currentResume.id, { summary: improvements.summary });
      toast.success('Summary improved with AI');
    }
    
    setIsAiImproving(false);
  };

  const handleAddExperience = () => {
    const newExp: Omit<Experience, 'id'> = {
      jobTitle: '',
      company: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    addExperience(currentResume.id, newExp);
  };

  const handleAddEducation = () => {
    const newEdu: Omit<Education, 'id'> = {
      school: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      current: false,
    };
    addEducation(currentResume.id, newEdu);
  };

  const handleAddProject = () => {
    const newProj: Omit<Project, 'id'> = {
      name: '',
      description: '',
      technologies: [],
    };
    addProject(currentResume.id, newProj);
  };

  const handleAddSkill = () => {
    if (newSkill.trim()) {
      addSkill(currentResume.id, newSkill.trim());
      setNewSkill('');
    }
  };

  const handleExportPDF = () => {
    toast.success('Resume exported as PDF');
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/5">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/app')}
              className="text-[#A7ACBF] hover:text-white hover:bg-white/5"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <Input
                value={currentResume.name}
                onChange={() => {
                  // Update resume name - TODO: implement
                }}
                className="bg-transparent border-none text-white font-semibold text-lg focus-visible:ring-0 px-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              className="border-white/10 text-white hover:bg-white/5"
              onClick={() => setIsTemplateDialogOpen(true)}
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              Template
            </Button>
            <Button
              variant="outline"
              className="border-white/10 text-white hover:bg-white/5"
              onClick={() => toast.success('Resume saved')}
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
            <Button
              className="bg-indigo-500 hover:bg-indigo-600 text-white"
              onClick={handleExportPDF}
            >
              <Download className="w-4 h-4 mr-2" />
              Export PDF
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Editor Form */}
        <div className="w-1/2 overflow-y-auto scrollbar-thin border-r border-white/5">
          <div className="p-6 max-w-2xl">
            <Accordion type="single" collapsible defaultValue="personal" className="space-y-4">
              {/* Personal Info */}
              <AccordionItem value="personal" className="border-white/5 rounded-xl bg-[#11141B] overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5">
                  <span className="text-white font-medium">Personal Information</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[#A7ACBF]">Full Name</Label>
                        <Input
                          value={currentResume.personalInfo.name}
                          onChange={(e) => updatePersonalInfo(currentResume.id, { name: e.target.value })}
                          placeholder="John Doe"
                          className="bg-[#0B0D10] border-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[#A7ACBF]">Job Title</Label>
                        <Input
                          value={currentResume.personalInfo.title}
                          onChange={(e) => updatePersonalInfo(currentResume.id, { title: e.target.value })}
                          placeholder="Software Engineer"
                          className="bg-[#0B0D10] border-white/10 text-white"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label className="text-[#A7ACBF]">Email</Label>
                        <Input
                          type="email"
                          value={currentResume.personalInfo.email}
                          onChange={(e) => updatePersonalInfo(currentResume.id, { email: e.target.value })}
                          placeholder="john@example.com"
                          className="bg-[#0B0D10] border-white/10 text-white"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-[#A7ACBF]">Phone</Label>
                        <Input
                          value={currentResume.personalInfo.phone}
                          onChange={(e) => updatePersonalInfo(currentResume.id, { phone: e.target.value })}
                          placeholder="+1 234 567 890"
                          className="bg-[#0B0D10] border-white/10 text-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-[#A7ACBF]">Location</Label>
                      <Input
                        value={currentResume.personalInfo.location}
                        onChange={(e) => updatePersonalInfo(currentResume.id, { location: e.target.value })}
                        placeholder="San Francisco, CA"
                        className="bg-[#0B0D10] border-white/10 text-white"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label className="text-[#A7ACBF]">Professional Summary</Label>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10"
                          onClick={() => handleAiImprove('summary')}
                          disabled={isAiImproving}
                        >
                          {isAiImproving ? (
                            <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                          ) : (
                            <Sparkles className="w-4 h-4 mr-1" />
                          )}
                          Improve with AI
                        </Button>
                      </div>
                      <Textarea
                        value={currentResume.personalInfo.summary}
                        onChange={(e) => updatePersonalInfo(currentResume.id, { summary: e.target.value })}
                        placeholder="Write a brief summary of your professional background..."
                        rows={4}
                        className="bg-[#0B0D10] border-white/10 text-white resize-none"
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Experience */}
              <AccordionItem value="experience" className="border-white/5 rounded-xl bg-[#11141B] overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5">
                  <span className="text-white font-medium">Experience</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    {currentResume.experience.map((exp, index) => (
                      <motion.div
                        key={exp.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-[#0B0D10] rounded-lg border border-white/5"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-indigo-400">Experience {index + 1}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 w-8 p-0"
                            onClick={() => deleteExperience(currentResume.id, exp.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              value={exp.jobTitle}
                              onChange={(e) => updateExperience(currentResume.id, exp.id, { jobTitle: e.target.value })}
                              placeholder="Job Title"
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                            <Input
                              value={exp.company}
                              onChange={(e) => updateExperience(currentResume.id, exp.id, { company: e.target.value })}
                              placeholder="Company"
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              type="month"
                              value={exp.startDate}
                              onChange={(e) => updateExperience(currentResume.id, exp.id, { startDate: e.target.value })}
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                            <Input
                              type="month"
                              value={exp.endDate}
                              onChange={(e) => updateExperience(currentResume.id, exp.id, { endDate: e.target.value })}
                              disabled={exp.current}
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                          </div>
                          <Textarea
                            value={exp.description}
                            onChange={(e) => updateExperience(currentResume.id, exp.id, { description: e.target.value })}
                            placeholder="Describe your responsibilities and achievements..."
                            rows={3}
                            className="bg-[#11141B] border-white/10 text-white resize-none"
                          />
                        </div>
                      </motion.div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed border-white/20 text-[#A7ACBF] hover:text-white hover:border-white/40"
                      onClick={handleAddExperience}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Experience
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Education */}
              <AccordionItem value="education" className="border-white/5 rounded-xl bg-[#11141B] overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5">
                  <span className="text-white font-medium">Education</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    {currentResume.education.map((edu, index) => (
                      <motion.div
                        key={edu.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-[#0B0D10] rounded-lg border border-white/5"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-indigo-400">Education {index + 1}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 w-8 p-0"
                            onClick={() => deleteEducation(currentResume.id, edu.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <Input
                            value={edu.school}
                            onChange={(e) => updateEducation(currentResume.id, edu.id, { school: e.target.value })}
                            placeholder="School/University"
                            className="bg-[#11141B] border-white/10 text-white"
                          />
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              value={edu.degree}
                              onChange={(e) => updateEducation(currentResume.id, edu.id, { degree: e.target.value })}
                              placeholder="Degree"
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                            <Input
                              value={edu.field}
                              onChange={(e) => updateEducation(currentResume.id, edu.id, { field: e.target.value })}
                              placeholder="Field of Study"
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              type="month"
                              value={edu.startDate}
                              onChange={(e) => updateEducation(currentResume.id, edu.id, { startDate: e.target.value })}
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                            <Input
                              type="month"
                              value={edu.endDate}
                              onChange={(e) => updateEducation(currentResume.id, edu.id, { endDate: e.target.value })}
                              className="bg-[#11141B] border-white/10 text-white"
                            />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed border-white/20 text-[#A7ACBF] hover:text-white hover:border-white/40"
                      onClick={handleAddEducation}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Education
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Skills */}
              <AccordionItem value="skills" className="border-white/5 rounded-xl bg-[#11141B] overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5">
                  <span className="text-white font-medium">Skills</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {currentResume.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500/20 cursor-pointer"
                          onClick={() => removeSkill(currentResume.id, skill)}
                        >
                          {skill}
                          <span className="ml-1 text-indigo-400/60">×</span>
                        </Badge>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Input
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddSkill();
                          }
                        }}
                        placeholder="Add a skill (e.g., React, Python)"
                        className="bg-[#0B0D10] border-white/10 text-white"
                      />
                      <Button
                        onClick={handleAddSkill}
                        className="bg-indigo-500 hover:bg-indigo-600 text-white"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Projects */}
              <AccordionItem value="projects" className="border-white/5 rounded-xl bg-[#11141B] overflow-hidden">
                <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-white/5">
                  <span className="text-white font-medium">Projects</span>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="space-y-4">
                    {currentResume.projects.map((proj, index) => (
                      <motion.div
                        key={proj.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 bg-[#0B0D10] rounded-lg border border-white/5"
                      >
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm text-indigo-400">Project {index + 1}</span>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 h-8 w-8 p-0"
                            onClick={() => deleteProject(currentResume.id, proj.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <Input
                            value={proj.name}
                            onChange={(e) => updateProject(currentResume.id, proj.id, { name: e.target.value })}
                            placeholder="Project Name"
                            className="bg-[#11141B] border-white/10 text-white"
                          />
                          <Input
                            value={proj.link || ''}
                            onChange={(e) => updateProject(currentResume.id, proj.id, { link: e.target.value })}
                            placeholder="Project Link (optional)"
                            className="bg-[#11141B] border-white/10 text-white"
                          />
                          <Textarea
                            value={proj.description}
                            onChange={(e) => updateProject(currentResume.id, proj.id, { description: e.target.value })}
                            placeholder="Describe your project..."
                            rows={3}
                            className="bg-[#11141B] border-white/10 text-white resize-none"
                          />
                        </div>
                      </motion.div>
                    ))}
                    <Button
                      variant="outline"
                      className="w-full border-dashed border-white/20 text-[#A7ACBF] hover:text-white hover:border-white/40"
                      onClick={handleAddProject}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Project
                    </Button>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Right Panel - Live Preview */}
        <div className="w-1/2 bg-[#0a0c0f] overflow-y-auto scrollbar-thin">
          <div className="p-8 min-h-full flex items-center justify-center">
            <ResumePreview resume={currentResume} />
          </div>
        </div>
      </div>

      {/* Template Dialog */}
      <Dialog open={isTemplateDialogOpen} onOpenChange={setIsTemplateDialogOpen}>
        <DialogContent className="bg-[#11141B] border-white/10 text-white max-w-3xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Choose a Template</DialogTitle>
            <DialogDescription className="text-[#A7ACBF]">
              Select a template that best fits your style and industry
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-2 gap-4 py-4">
            {templates.map((template) => (
              <button
                key={template.id}
                onClick={() => {
                  changeTemplate(currentResume.id, template.id);
                  setIsTemplateDialogOpen(false);
                  toast.success(`Template changed to ${template.name}`);
                }}
                className={`relative aspect-[3/4] rounded-xl overflow-hidden border-2 transition-all ${
                  currentResume.templateId === template.id
                    ? 'border-indigo-500'
                    : 'border-white/10 hover:border-white/30'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  template.id === 'minimal' ? 'from-gray-600 to-gray-800' :
                  template.id === 'modern' ? 'from-indigo-600 to-purple-700' :
                  template.id === 'editorial' ? 'from-amber-600 to-orange-700' :
                  template.id === 'technical' ? 'from-emerald-600 to-teal-700' :
                  template.id === 'bold' ? 'from-rose-600 to-pink-700' :
                  'from-blue-600 to-cyan-700'
                }`} />
                <div className="absolute inset-0 bg-black/30" />
                
                {template.premium && (
                  <div className="absolute top-3 right-3">
                    <Badge className="bg-amber-500 text-white">Pro</Badge>
                  </div>
                )}
                
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                  <h3 className="font-semibold text-white">{template.name}</h3>
                  <p className="text-sm text-white/70">{template.description}</p>
                </div>

                {currentResume.templateId === template.id && (
                  <div className="absolute top-3 left-3 w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                )}
              </button>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
