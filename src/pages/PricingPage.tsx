import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUserStore } from '@/store/userStore';
import { toast } from 'sonner';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function PricingPage() {
  const navigate = useNavigate();
  const { isAuthenticated, user, upgradePlan } = useUserStore();

  const handleUpgrade = () => {
    if (!isAuthenticated) {
      navigate('/signup');
      return;
    }
    
    upgradePlan();
    toast.success('Upgraded to Pro!');
    navigate('/app');
  };

  const plans = [
    {
      name: 'Free',
      price: '$0',
      period: '/month',
      description: 'Perfect for getting started',
      features: [
        '1 resume',
        'Basic templates',
        'PDF export',
        'Email support',
      ],
      cta: 'Get started free',
      highlighted: false,
    },
    {
      name: 'Pro',
      price: '$12',
      period: '/month',
      description: 'For serious job seekers',
      features: [
        'Unlimited resumes',
        'All templates',
        'AI suggestions',
        'ATS scoring',
        'Priority support',
        'Export to multiple formats',
      ],
      cta: 'Upgrade to Pro',
      highlighted: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#0B0D10]">
      <Navbar />
      
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-[clamp(34px,3vw,48px)] font-bold text-white">
              Simple pricing
            </h1>
            <p className="mt-4 text-lg text-[#A7ACBF] max-w-2xl mx-auto">
              Choose the plan that works best for you. Upgrade anytime as your career grows.
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl ${
                  plan.highlighted
                    ? 'bg-[#11141B] border-2 border-indigo-500'
                    : 'bg-[#11141B] border border-white/5'
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-white">{plan.name}</h3>
                  <p className="text-[#A7ACBF] text-sm mt-1">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <span className="text-5xl font-bold text-white">{plan.price}</span>
                  <span className="text-[#A7ACBF]">{plan.period}</span>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-[#A7ACBF]">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                        plan.highlighted ? 'bg-indigo-500/20' : 'bg-white/10'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.highlighted ? 'text-indigo-400' : 'text-white/60'}`} />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full py-5 rounded-full ${
                    plan.highlighted
                      ? 'bg-indigo-500 hover:bg-indigo-600 text-white'
                      : 'border-white/20 text-white hover:bg-white/5'
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                  onClick={plan.highlighted ? handleUpgrade : () => navigate('/signup')}
                >
                  {user?.plan === 'pro' && plan.highlighted ? (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Current Plan
                    </>
                  ) : (
                    <>
                      {plan.cta}
                      {plan.highlighted && <ArrowRight className="ml-2 w-4 h-4" />}
                    </>
                  )}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-24"
          >
            <h2 className="text-2xl font-bold text-white text-center mb-12">
              Everything you need to land your dream job
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Zap,
                  title: 'AI-Powered',
                  description: 'Get intelligent suggestions for your resume content and formatting.',
                },
                {
                  icon: Shield,
                  title: 'ATS Optimized',
                  description: 'Our templates are designed to pass applicant tracking systems.',
                },
                {
                  icon: Sparkles,
                  title: 'Professional Designs',
                  description: 'Choose from a variety of recruiter-approved templates.',
                },
              ].map((feature, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-indigo-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-[#A7ACBF]">{feature.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* FAQ */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-24 max-w-3xl mx-auto"
          >
            <h2 className="text-2xl font-bold text-white text-center mb-8">
              Frequently asked questions
            </h2>
            
            <div className="space-y-4">
              {[
                {
                  q: 'Can I cancel my subscription anytime?',
                  a: 'Yes, you can cancel your Pro subscription at any time. You\'ll continue to have access until the end of your billing period.',
                },
                {
                  q: 'What happens to my resumes if I downgrade?',
                  a: 'Your resumes will be saved, but you\'ll only be able to edit one resume on the Free plan.',
                },
                {
                  q: 'Do you offer refunds?',
                  a: 'We offer a 14-day money-back guarantee if you\'re not satisfied with Pro.',
                },
              ].map((faq, index) => (
                <div key={index} className="p-6 bg-[#11141B] rounded-xl border border-white/5">
                  <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-[#A7ACBF]">{faq.a}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
