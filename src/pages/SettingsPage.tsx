import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Moon, Sun, CreditCard, Crown, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useUserStore } from '@/store/userStore';
import { toast } from 'sonner';
import Sidebar from '@/components/layout/Sidebar';

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, logout, updateProfile, setTheme, upgradePlan } = useUserStore();
  const [name, setName] = useState(user?.name || '');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveProfile = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    updateProfile({ name });
    toast.success('Profile updated');
    setIsSaving(false);
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleUpgrade = () => {
    upgradePlan();
    toast.success('Upgraded to Pro!');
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
              <h1 className="text-2xl font-bold text-white">Settings</h1>
              <p className="text-[#A7ACBF] text-sm">Manage your account and preferences</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-8 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Profile Section */}
            <Card className="bg-[#11141B] border-white/5">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <User className="w-5 h-5 text-indigo-400" />
                  Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-[#A7ACBF]">Full Name</Label>
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-[#0B0D10] border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#A7ACBF]">Email</Label>
                  <Input
                    value={user?.email}
                    disabled
                    className="bg-[#0B0D10] border-white/10 text-white/60"
                  />
                </div>
                <Button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white"
                >
                  {isSaving ? 'Saving...' : 'Save Changes'}
                </Button>
              </CardContent>
            </Card>

            {/* Appearance Section */}
            <Card className="bg-[#11141B] border-white/5">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Moon className="w-5 h-5 text-indigo-400" />
                  Appearance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white font-medium">Dark Mode</p>
                    <p className="text-[#A7ACBF] text-sm">Toggle between light and dark themes</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-[#A7ACBF]" />
                    <Switch
                      checked={user?.theme === 'dark'}
                      onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                      className="data-[state=checked]:bg-indigo-500"
                    />
                    <Moon className="w-4 h-4 text-[#A7ACBF]" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Plan Section */}
            <Card className="bg-[#11141B] border-white/5">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-indigo-400" />
                  Plan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-white font-medium capitalize">{user?.plan} Plan</p>
                      {user?.plan === 'pro' && (
                        <span className="bg-amber-500/20 text-amber-400 text-xs px-2 py-0.5 rounded-full flex items-center gap-1">
                          <Crown className="w-3 h-3" /> Pro
                        </span>
                      )}
                    </div>
                    <p className="text-[#A7ACBF] text-sm">
                      {user?.plan === 'pro' 
                        ? 'You have access to all features'
                        : 'Upgrade to unlock all features'
                      }
                    </p>
                  </div>
                  {user?.plan !== 'pro' && (
                    <Button
                      onClick={handleUpgrade}
                      className="bg-indigo-500 hover:bg-indigo-600 text-white"
                    >
                      Upgrade
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Separator className="bg-white/5" />

            {/* Logout Section */}
            <div>
              <Button
                variant="outline"
                className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-300"
                onClick={handleLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
