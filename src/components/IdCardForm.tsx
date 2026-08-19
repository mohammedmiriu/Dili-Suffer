import React, { useState, useRef } from 'react';
import { DlicomIdData, DEFAULT_ROLES } from '../types/idcard';
import { 
  User, 
  Twitter, 
  Users, 
  MessageSquare, 
  Shield, 
  Calendar, 
  Sparkles, 
  Dices, 
  ArrowRight,
  CheckCircle2,
  Check,
  Upload,
  Image as ImageIcon,
  X,
  Camera
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface IdCardFormProps {
  initialData: DlicomIdData;
  onSubmit: (data: DlicomIdData) => void;
}

export const IdCardForm: React.FC<IdCardFormProps> = ({ initialData, onSubmit }) => {
  const [formData, setFormData] = useState<DlicomIdData>(initialData);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const sampleNames = ['Alex Vance', 'CyberNova', 'DlicomPioneer', 'Kaelen Star', 'Seraphina', 'Echo Runner'];
  const sampleX = ['@alex_web3', '@cyber_nova', '@dlicom_voyager', '@kael_crypto', '@seraph_tech'];
  const sampleFollowers = ['2.4K', '15.8K', '500', '48.2K', '1.2M', '8,400'];

  // Handle field change
  const handleChange = (field: keyof DlicomIdData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  // Handle Image File Upload (Convert to Base64)
  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, pfpImage: 'Please upload a valid image file (PNG, JPG, WebP)' }));
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setFormData((prev) => ({
        ...prev,
        pfpImage: result,
      }));
      setErrors((prev) => ({ ...prev, pfpImage: '' }));
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processImageFile(e.target.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemovePfp = () => {
    setFormData((prev) => ({ ...prev, pfpImage: '' }));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Quick Randomize Fill
  const handleRandomize = () => {
    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const randomX = sampleX[Math.floor(Math.random() * sampleX.length)];
    const randomFollowers = sampleFollowers[Math.floor(Math.random() * sampleFollowers.length)];
    const randomRole = DEFAULT_ROLES[Math.floor(Math.random() * DEFAULT_ROLES.length)];
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const randomUsername = `${randomName.toLowerCase().replace(/\s+/g, '_')}#${randomNum}`;

    setFormData({
      discordName: randomName,
      xHandle: randomX,
      followers: randomFollowers,
      discordUsername: randomUsername,
      discordRole: randomRole,
      dateJoined: new Date().toISOString().split('T')[0],
      pfpImage: formData.pfpImage || '',
      cardId: `DLI-${randomNum}-CYB`,
      cardTheme: 'half-blue',
    });
  };

  // Form submit validation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: { [key: string]: string } = {};
    if (!formData.discordName.trim()) newErrors.discordName = 'Please enter your Discord name';
    if (!formData.xHandle.trim()) newErrors.xHandle = 'Please enter your X handle';
    if (!formData.followers.trim()) newErrors.followers = 'Please enter your followers count';
    if (!formData.discordUsername.trim()) newErrors.discordUsername = 'Please enter your Discord username';
    if (!formData.discordRole.trim()) newErrors.discordRole = 'Please select or enter your Discord role';
    if (!formData.dateJoined.trim()) newErrors.dateJoined = 'Please enter date you joined';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Trigger celebratory confetti effect on card generation!
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#00d2ff', '#38bdf8', '#2563eb', '#ffffff'],
    });

    // Ensure citizen cardId exists
    const finalData = {
      ...formData,
      cardId: formData.cardId || `DLI-${Math.floor(1000 + Math.random() * 9000)}-CYB`,
    };

    onSubmit(finalData);
  };

  return (
    <div className="w-full max-w-2xl bg-slate-900/85 backdrop-blur-xl border border-sky-500/30 rounded-3xl p-6 sm:p-8 shadow-[0_15px_50px_rgba(2,132,199,0.25)] relative overflow-hidden">
      {/* Glow decorative corner accent */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-sky-500/20 via-cyan-400/10 to-transparent rounded-bl-full pointer-events-none" />

      {/* Form Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-sky-500/20 relative z-10">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight flex items-center gap-2.5">
            <Sparkles className="w-6 h-6 text-sky-400" />
            Enter Your Identity Details
          </h2>
          <p className="text-xs sm:text-sm text-sky-300/80 mt-1">
            Fill in your details and upload your PFP below to generate your verified Dlicom ID Card pass.
          </p>
        </div>

        <button
          type="button"
          onClick={handleRandomize}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 text-xs font-semibold border border-sky-500/30 transition-all cursor-pointer active:scale-95"
        >
          <Dices className="w-3.5 h-3.5" />
          Auto-Fill Sample
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
        
        {/* --- PFP (PROFILE PICTURE) UPLOAD SECTION --- */}
        <div>
          <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              Enter your PFP / Upload Picture
            </span>
            <span className="text-[10px] text-cyan-300 font-semibold uppercase tracking-wider">
              {formData.pfpImage ? 'Picture Ready' : 'Optional / Recommended'}
            </span>
          </label>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative rounded-2xl border-2 transition-all p-4 flex flex-col sm:flex-row items-center gap-4 ${
              isDragging
                ? 'border-cyan-400 bg-cyan-500/20'
                : formData.pfpImage
                ? 'border-sky-400/50 bg-slate-950/80'
                : 'border-dashed border-sky-500/30 hover:border-sky-400/60 bg-slate-950/60 hover:bg-slate-950/80'
            }`}
          >
            {/* PFP Preview Box */}
            <div className="relative group/pfp shrink-0">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-900 via-sky-900 to-slate-950 border-2 border-sky-400/60 shadow-[0_0_20px_rgba(0,210,255,0.3)] flex items-center justify-center">
                {formData.pfpImage ? (
                  <img
                    src={formData.pfpImage}
                    alt="Uploaded PFP Preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-sky-400/60">
                    <ImageIcon className="w-8 h-8" />
                    <span className="text-[9px] font-bold mt-1 uppercase">No PFP</span>
                  </div>
                )}
              </div>

              {formData.pfpImage && (
                <button
                  type="button"
                  onClick={handleRemovePfp}
                  className="absolute -top-2 -right-2 p-1 rounded-full bg-rose-600 hover:bg-rose-500 text-white shadow-lg cursor-pointer transition-all active:scale-90"
                  title="Remove Picture"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* Upload Controls & Description */}
            <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left gap-2">
              <div>
                <p className="text-sm font-bold text-white">
                  {formData.pfpImage ? 'Custom Profile Picture Uploaded' : 'Upload your Profile Picture (PFP)'}
                </p>
                <p className="text-xs text-sky-300/80 mt-0.5">
                  Drag and drop your image here, or click to browse from device.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500/30 to-blue-600/30 hover:from-sky-500/40 hover:to-blue-600/40 text-cyan-200 text-xs font-bold border border-cyan-400/40 transition-all cursor-pointer active:scale-95 shadow-sm"
                >
                  <Upload className="w-3.5 h-3.5" />
                  {formData.pfpImage ? 'Change Picture' : 'Upload Picture'}
                </button>

                {formData.pfpImage && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                    <Check className="w-3 h-3" /> Included in Card
                  </span>
                )}
              </div>
            </div>
          </div>
          {errors.pfpImage && (
            <p className="text-rose-400 text-xs mt-1 font-medium">{errors.pfpImage}</p>
          )}
        </div>

        {/* 1. Discord Display Name */}
        <div>
          <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-sky-400" />
            Enter your discord name <span className="text-cyan-400">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.discordName}
              onChange={(e) => handleChange('discordName', e.target.value)}
              placeholder="e.g. Alex Carter"
              className="w-full bg-slate-950/80 text-white placeholder-slate-500 px-4 py-3 rounded-xl border border-sky-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all font-medium text-sm"
            />
          </div>
          {errors.discordName && (
            <p className="text-rose-400 text-xs mt-1 font-medium">{errors.discordName}</p>
          )}
        </div>

        {/* 2. Discord User Name */}
        <div>
          <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
            Enter your discord user name <span className="text-cyan-400">*</span>
          </label>
          <div className="relative">
            <input
              type="text"
              value={formData.discordUsername}
              onChange={(e) => handleChange('discordUsername', e.target.value)}
              placeholder="e.g. alex_dlicom or alex#1234"
              className="w-full bg-slate-950/80 text-white placeholder-slate-500 px-4 py-3 rounded-xl border border-sky-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all font-mono text-sm"
            />
          </div>
          {errors.discordUsername && (
            <p className="text-rose-400 text-xs mt-1 font-medium">{errors.discordUsername}</p>
          )}
        </div>

        {/* 3 & 4. X Handle & Followers (2 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* 3. X Handle */}
          <div>
            <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Twitter className="w-3.5 h-3.5 text-sky-400" />
              Enter your X handle <span className="text-cyan-400">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={formData.xHandle}
                onChange={(e) => handleChange('xHandle', e.target.value)}
                placeholder="e.g. @alex_dlicom"
                className="w-full bg-slate-950/80 text-white placeholder-slate-500 px-4 py-3 rounded-xl border border-sky-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all font-medium text-sm"
              />
            </div>
            {errors.xHandle && (
              <p className="text-rose-400 text-xs mt-1 font-medium">{errors.xHandle}</p>
            )}
          </div>

          {/* 4. Followers Count */}
          <div>
            <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-sky-400" />
              Enter your followers <span className="text-cyan-400">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={formData.followers}
                onChange={(e) => handleChange('followers', e.target.value)}
                placeholder="e.g. 15.4K or 2,500"
                className="w-full bg-slate-950/80 text-white placeholder-slate-500 px-4 py-3 rounded-xl border border-sky-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all font-medium text-sm"
              />
            </div>
            {errors.followers && (
              <p className="text-rose-400 text-xs mt-1 font-medium">{errors.followers}</p>
            )}
          </div>
        </div>

        {/* 5. Discord Role - 3 Options: Dliever, Decoded, dco */}
        <div>
          <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-sky-400" />
              Enter your discord role <span className="text-cyan-400">*</span>
            </span>
            <span className="text-[10px] text-cyan-300 font-semibold uppercase tracking-wider">
              Select one of 3 roles:
            </span>
          </label>

          {/* 3 Role Selection Cards */}
          <div className="grid grid-cols-3 gap-3 mb-2.5">
            {DEFAULT_ROLES.map((role) => {
              const isSelected = formData.discordRole.toLowerCase() === role.toLowerCase();
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleChange('discordRole', role)}
                  className={`relative p-3.5 rounded-2xl border-2 text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    isSelected
                      ? 'bg-gradient-to-b from-sky-500/30 to-blue-600/30 border-cyan-400 shadow-[0_0_20px_rgba(0,210,255,0.45)] text-white scale-[1.02]'
                      : 'bg-slate-950/70 border-sky-500/20 hover:border-sky-400/50 hover:bg-sky-500/10 text-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1">
                    <span className="font-mono font-black text-sm sm:text-base tracking-wide">
                      {role}
                    </span>
                    {isSelected && <Check className="w-4 h-4 text-cyan-300" />}
                  </div>
                  <span className="text-[10px] font-semibold text-sky-300/80 uppercase">
                    {role === 'Dliever' ? 'Top Tier' : role === 'Decoded' ? 'Verified' : 'Core OG'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Input field for custom role or displaying the active selected role */}
          <div className="relative">
            <input
              type="text"
              value={formData.discordRole}
              onChange={(e) => handleChange('discordRole', e.target.value)}
              placeholder="Select from above (Dliever / Decoded / dco) or enter custom"
              className="w-full bg-slate-950/80 text-white placeholder-slate-500 px-4 py-2.5 rounded-xl border border-sky-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all font-medium text-xs sm:text-sm"
            />
          </div>
          {errors.discordRole && (
            <p className="text-rose-400 text-xs mt-1 font-medium">{errors.discordRole}</p>
          )}
        </div>

        {/* 6. Date Joined */}
        <div>
          <label className="block text-xs font-bold text-sky-200 uppercase tracking-wider mb-1.5 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-sky-400" />
              Enter date you joined <span className="text-cyan-400">*</span>
            </span>
            <span className="text-[10px] text-sky-400/70 font-normal">Choose date or presets</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <input
              type="date"
              value={formData.dateJoined}
              onChange={(e) => handleChange('dateJoined', e.target.value)}
              className="sm:col-span-2 bg-slate-950/80 text-white px-4 py-3 rounded-xl border border-sky-500/30 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30 outline-none transition-all font-medium text-sm [color-scheme:dark]"
            />
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => handleChange('dateJoined', new Date().toISOString().split('T')[0])}
                className="flex-1 text-[11px] font-semibold py-2 px-2 rounded-xl bg-slate-950/60 text-sky-300 hover:bg-sky-500/20 border border-sky-500/30 transition-all cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => handleChange('dateJoined', '2024-01-01')}
                className="flex-1 text-[11px] font-semibold py-2 px-2 rounded-xl bg-slate-950/60 text-sky-300 hover:bg-sky-500/20 border border-sky-500/30 transition-all cursor-pointer"
              >
                OG 2024
              </button>
            </div>
          </div>
          {errors.dateJoined && (
            <p className="text-rose-400 text-xs mt-1 font-medium">{errors.dateJoined}</p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-3">
          <button
            type="submit"
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-600 hover:from-sky-300 hover:via-cyan-300 hover:to-blue-500 text-slate-950 font-black text-base tracking-wide uppercase flex items-center justify-center gap-2 shadow-[0_0_35px_rgba(0,210,255,0.6)] hover:shadow-[0_0_45px_rgba(0,210,255,0.8)] active:scale-[0.99] transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5" />
            Submit & Generate Dlicom ID Card
            <ArrowRight className="w-5 h-5 ml-1" />
          </button>
        </div>
      </form>
    </div>
  );
};
