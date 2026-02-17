import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useResumeStore } from '@/store/resumeStore';
import { useUserStore } from '@/store/userStore';
import { toast } from 'sonner';
import Sidebar from '@/components/layout/Sidebar';

export default function TemplatesPage() {
  const navigate = useNavigate();
  const { templates, createResume } = useResumeStore();
  const { user } = useUserStore();

  const handleUseTemplate = (templateId: string, isPremium: boolean) => {
    if (isPremium && user?.plan !== 'pro') {
      toast.error('Upgrade to Pro to use this template');
      navigate('/pricing');
      return;
    }

    const resume = createResume('My New Resume', templateId);
    toast.success('Resume created!');
    navigate(`/app/editor/${resume.id}`);
  };

  return (
    <div className="min-h-screen bg-[#0B0D10] flex">
      <Sidebar />

      <main className="flex-1 ml-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-[#0B0D10]/90 backdrop-blur-md border-b border-white/5">
          <div className="px-8 py-4 flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate('/app')}
              className="text-[#A7ACBF] hover:text-white hover:bg-white/5"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-white">Templates</h1>
              <p className="text-[#A7ACBF] text-sm">Choose from our collection of professional templates</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {templates.map((template, index) => (
              <motion.div
                key={template.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div
                  className={`relative aspect-[3/4] rounded-2xl overflow-hidden border-2 transition-all ${template.premium && user?.plan !== 'pro'
                      ? 'border-white/10 opacity-75'
                      : 'border-white/10 hover:border-indigo-500/50'
                    }`}
                >
                  {/* Template Preview */}
                  <div className="absolute inset-0 bg-gray-900">
                    <img
                      src={
                        template.id === 'minimal' ? 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=500&q=80' :
                          template.id === 'modern' ? 'https://images.unsplash.com/photo-1626197031507-c17099753214?w=500&q=80' :
                            template.id === 'editorial' ? 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=500&q=80' :
                              template.id === 'technical' ? 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500&q=80' :
                                template.id === 'bold' ? 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=500&q=80' :
                                  'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&q=80'
                      }
                      alt={template.name}
                      className="w-full h-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors" />

                  {/* Premium Badge */}
                  {template.premium && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-amber-500 text-white flex items-center gap-1">
                        <Star className="w-3 h-3" /> Pro
                      </Badge>
                    </div>
                  )}

                  {/* Template Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/90 to-transparent">
                    <h3 className="text-xl font-semibold text-white">{template.name}</h3>
                    <p className="text-sm text-white/70 mt-1">{template.description}</p>
                  </div>

                  {/* Use Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      className="bg-white text-black hover:bg-white/90 rounded-full px-6"
                      onClick={() => handleUseTemplate(template.id, template.premium)}
                    >
                      {template.premium && user?.plan !== 'pro' ? (
                        'Upgrade to Use'
                      ) : (
                        <>
                          <Check className="w-4 h-4 mr-2" />
                          Use Template
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
