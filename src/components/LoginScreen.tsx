import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { PRESET_ENTERPRISES } from '../data/initialData';
import { UserProfile, Enterprise } from '../types/bcos';
import { BizzyLogo } from './BizzyLogo';
import {
  Building2,
  ShieldCheck,
  KeyRound,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  Mail,
  User,
  Sparkles,
  Lock,
  CheckCircle2,
} from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const { login, findUserByEmail, activateUserCredentials, enterprises } = useBCOS();
  
  // Step 1: Email, Step 2: Authentication (Activation vs Sign In)
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Identified account info
  const [matchedUser, setMatchedUser] = useState<UserProfile | null>(null);
  const [matchedEnterprise, setMatchedEnterprise] = useState<Enterprise | null>(null);
  const [isFirstTimeActivation, setIsFirstTimeActivation] = useState(false);

  const resolveEnterpriseForUser = (user: UserProfile): Enterprise | null => {
    if (!user.enterpriseId) return null;
    return (
      enterprises.find((e) => e.id === user.enterpriseId) ||
      PRESET_ENTERPRISES.find((e) => e.id === user.enterpriseId) ||
      null
    );
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const foundUser = findUserByEmail(email);

    if (!foundUser) {
      setError(`No registered user record found for "${email}". Please enter an onboarded email address.`);
      return;
    }

    const foundEnt = resolveEnterpriseForUser(foundUser);
    setMatchedUser(foundUser);
    setMatchedEnterprise(foundEnt);

    // Check if user needs first-time setup
    if (!foundUser.isPasswordSet) {
      setIsFirstTimeActivation(true);
      setFullName(foundUser.name || '');
      setPassword('');
      setConfirmPassword('');
    } else {
      setIsFirstTimeActivation(false);
      setPassword('');
    }

    setStep(2);
  };

  const handleActivationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please specify your Full Name.');
      return;
    }

    if (password.length < 4) {
      setError('Password must be at least 4 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match. Please verify your entry.');
      return;
    }

    const success = activateUserCredentials(email, fullName, password);
    if (!success) {
      setError('Failed to activate account credentials. Please try again.');
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const success = login(email, password);
    if (!success) {
      setError('Incorrect password. Only your set account password will sign you in.');
    }
  };

  const handleBackToEmail = () => {
    setStep(1);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#3C3833] flex items-center justify-center p-4 selection:bg-[#4A5D4E] selection:text-white font-sans">
      <div className="w-full max-w-md space-y-6">
        {/* Logo & Platform Title */}
        <div className="text-center space-y-2 flex flex-col items-center">
          <BizzyLogo variant="full" size="lg" />
        </div>

        {/* Main Authentication Card */}
        <div className="bg-white border border-[#E8E2DD] rounded-2xl p-6 shadow-sm space-y-5">
          {/* STEP 1: Email Lookup */}
          {step === 1 && (
            <>
              <div className="border-b border-[#E8E2DD] pb-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#4A5D4E] uppercase tracking-wider flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-[#4A5D4E]" />
                    Step 1: Account Identifier
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F5F2F0] text-[#706860] border border-[#E8E2DD]">
                    Secure SSO
                  </span>
                </div>
                <p className="text-xs text-[#8C847C] mt-1">
                  Enter your registered work email address to log in or activate your account.
                </p>
              </div>

              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleEmailSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-[#706860] font-bold mb-1.5">Work / Enterprise Email</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#8C847C]" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. dennis@denlight.com"
                      className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-3.5 py-2.5 text-[#2C2A26] font-mono focus:outline-none focus:border-[#4A5D4E]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-xs"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </>
          )}

          {/* STEP 2: First-Time Activation OR Password Sign In */}
          {step === 2 && matchedUser && (
            <>
              {/* Enterprise Destination Header */}
              <div className="bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-xl bg-white text-[#4A5D4E] border border-[#E8E2DD] shadow-sm">
                      {isFirstTimeActivation ? <Sparkles className="w-5 h-5 text-amber-600" /> : <Building2 className="w-5 h-5" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-[#2C2A26]">
                        {isFirstTimeActivation
                          ? 'First-Time Account Activation'
                          : matchedEnterprise
                          ? matchedEnterprise.name
                          : 'Enterprise Workspace'}
                      </h3>
                      <p className="text-[11px] text-[#8C847C]">
                        {isFirstTimeActivation
                          ? 'Set password & specify full name to activate'
                          : matchedEnterprise
                          ? `${matchedEnterprise.industry} • ${matchedEnterprise.category.toUpperCase()}`
                          : 'Authorized Access Control'}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleBackToEmail}
                    className="text-[11px] font-bold text-[#4A5D4E] hover:underline flex items-center gap-1"
                  >
                    <ArrowLeft className="w-3 h-3" />
                    Change
                  </button>
                </div>

                {/* User Identity Pill */}
                <div className="pt-2 border-t border-[#E8E2DD] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-[#4A5D4E] text-white flex items-center justify-center font-bold text-[10px]">
                      {matchedUser.name ? matchedUser.name.charAt(0) : email.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="font-bold text-[#2C2A26]">
                        {matchedUser.name || 'Onboarded Employee'}
                      </span>
                      <span className="text-[#8C847C] font-mono text-[11px] ml-1.5">
                        ({email})
                      </span>
                    </div>
                  </div>

                  <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-white text-[#4A5D4E] border border-[#E8E2DD]">
                    {matchedUser.role === 'platform_superadmin'
                      ? 'ADMIN'
                      : matchedUser.role.replace('enterprise_', '').toUpperCase()}
                  </span>
                </div>
              </div>

              {error && (
                <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-700 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {/* FIRST TIME ACTIVATION FORM */}
              {isFirstTimeActivation ? (
                <form onSubmit={handleActivationSubmit} className="space-y-4 text-xs">
                  <div className="bg-amber-50/70 border border-amber-200 text-amber-900 p-3 rounded-xl text-xs space-y-1">
                    <div className="font-bold flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-amber-600" />
                      Welcome! Account Activation Required
                    </div>
                    <p className="text-[11px] text-amber-800">
                      Your email is registered in the system. Please specify your Full Name (Username) and set a secure password for future sign-ins.
                    </p>
                  </div>

                  {/* Specify Full Name (Username) */}
                  <div>
                    <label className="block text-[#706860] font-bold mb-1.5">
                      Full Name / Username <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 absolute left-3.5 top-3 text-[#8C847C]" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name..."
                        className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-3.5 py-2.5 text-[#2C2A26] focus:outline-none focus:border-[#4A5D4E]"
                      />
                    </div>
                  </div>

                  {/* Create Password */}
                  <div>
                    <label className="block text-[#706860] font-bold mb-1.5">
                      Create Account Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-[#8C847C]" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="•••••••• (Min 4 characters)"
                        className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-3.5 py-2.5 text-[#2C2A26] font-mono focus:outline-none focus:border-[#4A5D4E]"
                      />
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-[#706860] font-bold mb-1.5">
                      Confirm Password <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#8C847C]" />
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password to confirm"
                        className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-3.5 py-2.5 text-[#2C2A26] font-mono focus:outline-none focus:border-[#4A5D4E]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save Credentials & Sign In</span>
                  </button>
                </form>
              ) : (
                /* SUBSEQUENT PASSWORD SIGN IN FORM */
                <form onSubmit={handlePasswordSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block text-[#706860] font-bold mb-1.5">
                      Account Password for {matchedUser.name}
                    </label>
                    <div className="relative">
                      <KeyRound className="w-4 h-4 absolute left-3.5 top-3 text-[#8C847C]" />
                      <input
                        type="password"
                        required
                        autoFocus
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-[#F5F2F0] border border-[#E8E2DD] rounded-xl pl-10 pr-3.5 py-2.5 text-[#2C2A26] font-mono focus:outline-none focus:border-[#4A5D4E]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#4A5D4E] hover:bg-[#3D4E41] text-[#FDFCFB] font-bold py-3 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2 text-xs"
                  >
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}

              <div className="flex items-center justify-between text-[11px] text-[#8C847C] font-mono pt-1">
                <span>Enterprise Code: {matchedEnterprise?.code || 'WORK-SYS'}</span>
                <span>Security Level: Tier 1 SSO</span>
              </div>
            </>
          )}
        </div>

        {/* Footer info */}
        <p className="text-[11px] text-[#8C847C] text-center font-mono">
          Bizzy Commerce OS • Enterprise Tenant Resolution Engine
        </p>
      </div>
    </div>
  );
};
