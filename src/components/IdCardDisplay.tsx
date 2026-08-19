import React, { useRef, useState } from 'react';
import { DlicomIdData } from '../types/idcard';
import { DlicomLogo } from './DlicomLogo';
import { 
  Download, 
  Edit3, 
  RotateCw, 
  Check, 
  Copy, 
  ShieldCheck, 
  Calendar, 
  Users, 
  Twitter, 
  MessageSquare,
  QrCode,
  Award,
  User
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface IdCardDisplayProps {
  data: DlicomIdData;
  onEdit: () => void;
}

export const IdCardDisplay: React.FC<IdCardDisplayProps> = ({ data, onEdit }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const cardRef = useRef<HTMLDivElement>(null);

  // 3D holographic tilt physics
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -10;
    const rY = ((x - centerX) / centerX) * 10;

    setRotateX(rX);
    setRotateY(rY);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.4,
    });
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#00d2ff', '#38bdf8', '#2563eb', '#ffffff', '#00f5ff'],
    });
  };

  // Helper to load image for canvas
  const loadImage = (src: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = src;
    });
  };

  // Export card to High-Res PNG via HTML5 Canvas
  const handleDownload = async () => {
    setIsDownloading(true);
    triggerConfetti();

    try {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      // HD Card Dimensions (1200x750)
      const width = 1200;
      const height = 750;
      canvas.width = width;
      canvas.height = height;

      // 1. Background: Dual-Tone Split "Half Blue and Light Blue"
      // Deep blue base half (Left)
      const baseGrad = ctx.createLinearGradient(0, 0, width, height);
      baseGrad.addColorStop(0, '#040d1a');
      baseGrad.addColorStop(0.45, '#0a2342');
      baseGrad.addColorStop(1, '#0284c7');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, width, height);

      // Half-split diagonal electric light blue section (Right)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(width * 0.48, 0);
      ctx.lineTo(width, 0);
      ctx.lineTo(width, height);
      ctx.lineTo(width * 0.28, height);
      ctx.closePath();
      const rightGrad = ctx.createLinearGradient(width * 0.35, 0, width, height);
      rightGrad.addColorStop(0, '#0284c7');
      rightGrad.addColorStop(0.5, '#00b4d8');
      rightGrad.addColorStop(1, '#00f5ff');
      ctx.fillStyle = rightGrad;
      ctx.globalAlpha = 0.88;
      ctx.fill();
      ctx.restore();

      // Glowing diagonal border divider
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(width * 0.48, 0);
      ctx.lineTo(width * 0.28, height);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 5;
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 25;
      ctx.stroke();
      ctx.restore();

      // Outer & Inner Glowing Frames
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 6;
      ctx.strokeRect(20, 20, width - 40, height - 40);

      ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(32, 32, width - 64, height - 64);

      // --- 2. Glorious Dlicom Logo (Top-Left) ---
      const logoBoxX = 55;
      const logoBoxY = 55;
      const logoBoxSize = 95;

      // Draw Logo Container with Speedlines and Blue Bloom
      const logoGrad = ctx.createLinearGradient(logoBoxX, logoBoxY, logoBoxX, logoBoxY + logoBoxSize);
      logoGrad.addColorStop(0, '#020612');
      logoGrad.addColorStop(0.6, '#071b3e');
      logoGrad.addColorStop(1, '#00b4d8');
      ctx.fillStyle = logoGrad;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(logoBoxX, logoBoxY, logoBoxSize, logoBoxSize, 20) : ctx.rect(logoBoxX, logoBoxY, logoBoxSize, logoBoxSize);
      ctx.fill();
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3.5;
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 18;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // Draw Exact Glorious Dlicom Emblem on Canvas
      ctx.save();
      ctx.translate(logoBoxX + 12, logoBoxY + 12);
      ctx.scale(0.18, 0.18);

      // Diagonal connector bar
      ctx.strokeStyle = '#00b4d8';
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(120, 228);
      ctx.lineTo(280, 172);
      ctx.stroke();

      // Upper White Wing
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(116, 226);
      ctx.bezierCurveTo(106, 178, 142, 108, 206, 108);
      ctx.lineTo(338, 108);
      ctx.bezierCurveTo(348, 108, 354, 116, 346, 124);
      ctx.lineTo(236, 170);
      ctx.lineTo(200, 170);
      ctx.bezierCurveTo(180, 185, 172, 195, 154, 210);
      ctx.closePath();
      ctx.fill();

      // Lower White Wing
      ctx.beginPath();
      ctx.moveTo(284, 174);
      ctx.bezierCurveTo(294, 222, 258, 292, 194, 292);
      ctx.lineTo(62, 292);
      ctx.bezierCurveTo(52, 292, 46, 284, 54, 276);
      ctx.lineTo(164, 230);
      ctx.lineTo(200, 230);
      ctx.bezierCurveTo(220, 215, 228, 205, 246, 190);
      ctx.closePath();
      ctx.fill();

      // Center Tilted Blue Diamond with hollow center
      ctx.save();
      ctx.translate(200, 200);
      ctx.rotate((45 * Math.PI) / 180);
      ctx.translate(-200, -200);
      ctx.strokeStyle = '#00b4d8';
      ctx.lineWidth = 18;
      ctx.strokeRect(160, 160, 80, 80);
      ctx.fillStyle = '#061633';
      ctx.fillRect(172, 172, 56, 56);
      ctx.restore();

      ctx.restore();

      // Logo Header Text
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 38px monospace';
      ctx.shadowColor = '#00d2ff';
      ctx.shadowBlur = 20;
      ctx.fillText('DLICOM', logoBoxX + 115, logoBoxY + 48);
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#38bdf8';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('OFFICIAL IDENTITY CARD', logoBoxX + 117, logoBoxY + 78);

      // Top Right: Unique Serial ID
      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 14px monospace';
      ctx.fillText('CITIZEN ID', width - 290, 75);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 24px monospace';
      ctx.fillText(`#${data.cardId || 'DLI-8924-CYB'}`, width - 290, 108);

      // --- 3. Prominent User Details on Left ---
      let curY = 195;

      // DISCORD DISPLAY NAME
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('DISCORD DISPLAY NAME', 60, curY);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px sans-serif';
      ctx.fillText(data.discordName || 'Citizen', 60, curY + 36);
      curY += 80;

      // DISCORD USERNAME
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('DISCORD USER NAME', 60, curY);
      ctx.fillStyle = '#00f5ff';
      ctx.font = 'bold 24px monospace';
      const formattedDiscordUser = data.discordUsername.startsWith('@') ? data.discordUsername : `@${data.discordUsername}`;
      ctx.fillText(formattedDiscordUser || '@username', 60, curY + 30);
      curY += 75;

      // DISCORD ROLE (Dliever / Decoded / dco)
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 14px sans-serif';
      ctx.fillText('DISCORD ROLE', 60, curY);
      ctx.fillStyle = 'rgba(2, 132, 199, 0.6)';
      ctx.fillRect(60, curY + 8, 380, 42);
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.strokeRect(60, curY + 8, 380, 42);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px monospace';
      ctx.fillText(`🛡️ ${data.discordRole.toUpperCase()}`, 75, curY + 36);
      curY += 85;

      // X Handle & Followers (Side by side)
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('X (TWITTER) HANDLE', 60, curY);
      ctx.fillText('FOLLOWERS', 270, curY);

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px monospace';
      const formattedX = data.xHandle.startsWith('@') ? data.xHandle : `@${data.xHandle}`;
      ctx.fillText(formattedX, 60, curY + 28);
      ctx.fillText(data.followers || '0', 270, curY + 28);
      curY += 75;

      // DATE JOINED
      ctx.fillStyle = '#7dd3fc';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('DATE JOINED', 60, curY);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px monospace';
      ctx.fillText(`📅 ${data.dateJoined || '2024-01-01'}`, 60, curY + 28);

      // --- 4. Right Side: User PFP (Profile Picture) Showcase ---
      const pfpX = width - 260;
      const pfpY = 380;
      const pfpRadius = 145;

      // Outer PFP Frame & Glow
      ctx.save();
      ctx.beginPath();
      ctx.arc(pfpX, pfpY, pfpRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#051124';
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = '#ffffff';
      ctx.shadowColor = '#00f5ff';
      ctx.shadowBlur = 30;
      ctx.stroke();
      ctx.restore();

      // If user uploaded a custom PFP image, draw it clipped into the circle
      if (data.pfpImage) {
        try {
          const userImg = await loadImage(data.pfpImage);
          ctx.save();
          ctx.beginPath();
          ctx.arc(pfpX, pfpY, pfpRadius - 4, 0, Math.PI * 2);
          ctx.clip();
          ctx.drawImage(
            userImg,
            pfpX - pfpRadius,
            pfpY - pfpRadius,
            pfpRadius * 2,
            pfpRadius * 2
          );
          ctx.restore();
        } catch (imgErr) {
          console.warn('Could not draw custom PFP on canvas', imgErr);
        }
      } else {
        // Fallback Citizen Avatar
        ctx.save();
        ctx.beginPath();
        ctx.arc(pfpX, pfpY, pfpRadius - 4, 0, Math.PI * 2);
        ctx.fillStyle = '#0a2342';
        ctx.fill();

        ctx.fillStyle = '#38bdf8';
        ctx.font = '900 80px monospace';
        ctx.textAlign = 'center';
        const initial = (data.discordName || 'D').charAt(0).toUpperCase();
        ctx.fillText(initial, pfpX, pfpY + 30);
        ctx.restore();
      }

      // PFP Title Label
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 24px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('VERIFIED PFP', pfpX, pfpY + 195);
      ctx.fillStyle = '#022b5c';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('★ OFFICIAL CITIZEN AVATAR ★', pfpX, pfpY + 222);
      ctx.textAlign = 'left';

      // --- 5. Footer Security Stamp ---
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.font = '13px monospace';
      ctx.fillText('DLICOM NETWORK IDENTITY PROTOCOL • ENCRYPTED CITIZEN ASSET', 60, height - 42);

      // Download file
      const link = document.createElement('a');
      link.download = `DLICOM_ID_${data.discordUsername.replace(/[^a-zA-Z0-9]/g, '_')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (err) {
      console.error('Download failed', err);
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyLink = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('name', data.discordName);
      url.searchParams.set('x', data.xHandle);
      url.searchParams.set('followers', data.followers);
      url.searchParams.set('username', data.discordUsername);
      url.searchParams.set('role', data.discordRole);
      url.searchParams.set('joined', data.dateJoined);
      url.searchParams.set('id', data.cardId);

      navigator.clipboard.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const handleShareX = () => {
    const text = `Just minted my official @Dlicom Identity Pass! 💳✨\n\nDiscord: ${data.discordUsername}\nRole: ${data.discordRole}\nCitizen ID: #${data.cardId}\n\nJoin the Dlicom movement:`;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(window.location.href)}`;
    window.open(shareUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="w-full flex flex-col items-center gap-8 py-4 animate-fadeIn">
      {/* Top Banner / Verification Status */}
      <div className="flex flex-wrap items-center justify-between w-full max-w-2xl px-4 py-3 rounded-2xl bg-slate-900/90 border border-sky-500/40 backdrop-blur-xl shadow-[0_0_30px_rgba(56,189,248,0.2)]">
        <div className="flex items-center gap-3">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_12px_#34d399]" />
          <span className="text-sm font-bold text-sky-200 tracking-wide">
            Verified Dlicom Citizen ID Issued
          </span>
        </div>
        <button
          onClick={() => setIsFlipped(!isFlipped)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 text-xs font-bold border border-sky-400/40 transition-all cursor-pointer shadow-sm active:scale-95"
        >
          <RotateCw className={`w-3.5 h-3.5 ${isFlipped ? 'rotate-180' : ''} transition-transform duration-500`} />
          {isFlipped ? 'Show Front' : 'Flip to Back'}
        </button>
      </div>

      {/* 3D Holographic ID Card Container */}
      <div
        className="w-full max-w-2xl px-2 sm:px-0 select-none perspective-[1000px]"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={cardRef}
          style={{
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${isFlipped ? 'rotateY(180deg)' : ''}`,
            transformStyle: 'preserve-3d',
            transition: isFlipped ? 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)' : 'transform 0.1s ease-out',
          }}
          className="relative w-full aspect-[1.58/1] min-h-[380px] sm:min-h-[420px] rounded-3xl p-1 shadow-[0_20px_70px_rgba(2,132,199,0.4)] transition-shadow duration-300 group"
        >
          {/* Holographic Sheen Filter */}
          <div
            className="absolute inset-0 rounded-3xl pointer-events-none z-30 transition-opacity duration-300"
            style={{
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.45) 0%, rgba(56, 189, 248, 0.25) 35%, transparent 70%)`,
              opacity: glarePos.opacity,
            }}
          />

          {/* FRONT OF THE ID CARD */}
          <div
            style={{ backfaceVisibility: 'hidden' }}
            className={`absolute inset-0 w-full h-full rounded-3xl overflow-hidden border-2 border-sky-300/50 shadow-2xl flex flex-col justify-between p-5 sm:p-7 ${
              isFlipped ? 'pointer-events-none' : ''
            }`}
          >
            {/* Split Half Blue & Light Blue Background Canvas */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              {/* Deep Royal/Midnight Blue Base Half (Left) */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#040d1a] via-[#092244] to-[#0a2f5c]" />

              {/* Diagonal Half-Split Electric Light Blue Section (Right) */}
              <div
                className="absolute inset-y-0 right-0 w-[55%] bg-gradient-to-bl from-[#00f5ff] via-[#00b4d8] to-[#0277bd] opacity-90"
                style={{
                  clipPath: 'polygon(36% 0%, 100% 0%, 100% 100%, 2% 100%)',
                }}
              />

              {/* High-tech diagonal border divider with intense neon glow */}
              <div
                className="absolute inset-y-0 right-0 w-[55%]"
                style={{
                  clipPath: 'polygon(36% 0%, 37.5% 0%, 3.5% 100%, 2% 100%)',
                  background: 'linear-gradient(180deg, #ffffff 0%, #38bdf8 50%, #00f5ff 100%)',
                  filter: 'drop-shadow(0 0 12px #00f5ff)',
                }}
              />

              {/* Subtle Circuit Board Watermark */}
              <svg className="absolute inset-0 w-full h-full opacity-15">
                <pattern id="circuits-front" width="90" height="90" patternUnits="userSpaceOnUse">
                  <path d="M 10 10 L 40 10 L 50 20 L 80 20 M 30 50 L 30 70 L 70 70" fill="none" stroke="#ffffff" strokeWidth="1.5" />
                  <circle cx="80" cy="20" r="3.5" fill="#ffffff" />
                  <circle cx="70" cy="70" r="3.5" fill="#ffffff" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#circuits-front)" />
              </svg>
            </div>

            {/* CARD TOP HEADER: GLORIOUS DLICOM LOGO & PASSPORT TITLE */}
            <div className="relative z-10 flex items-center justify-between pb-3 border-b border-sky-400/30">
              {/* High Visibility Glorious Dlicom Logo */}
              <div className="flex items-center gap-3.5">
                <div className="p-1 rounded-2xl bg-slate-950/95 border-2 border-sky-400/80 shadow-[0_0_25px_rgba(0,210,255,0.8)] shrink-0">
                  <DlicomLogo size={56} showGlow withContainer />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black font-mono text-white text-xl sm:text-2xl tracking-widest uppercase drop-shadow-[0_0_15px_rgba(0,210,255,0.95)]">
                      DLICOM
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-cyan-400 text-slate-950 shadow-[0_0_10px_#00f5ff]">
                      VERIFIED PASS
                    </span>
                  </div>
                  <p className="text-[11px] text-sky-200 font-semibold tracking-wider uppercase">
                    Official Community Identity Card
                  </p>
                </div>
              </div>

              {/* Smart Chip & Citizen ID */}
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-7 rounded bg-gradient-to-tr from-amber-200 via-amber-300 to-yellow-100 border border-amber-400 shadow-inner flex items-center justify-center p-0.5">
                    <div className="w-full h-full border border-amber-600/40 rounded-sm grid grid-cols-2 gap-0.5 p-0.5">
                      <div className="bg-amber-400/40 rounded-sm" />
                      <div className="bg-amber-400/40 rounded-sm" />
                      <div className="bg-amber-400/40 rounded-sm" />
                      <div className="bg-amber-400/40 rounded-sm" />
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] font-mono text-sky-200 font-bold block uppercase opacity-90">
                      CITIZEN NO.
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-black text-white tracking-wider drop-shadow-sm">
                      #{data.cardId || 'DLI-8924-CYB'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD BODY: PROMINENT USER DETAILS + USER PFP AVATAR */}
            <div className="relative z-10 grid grid-cols-12 gap-3 items-center py-2">
              {/* Left Column: Full Credentials (Cols 1-8) */}
              <div className="col-span-7 sm:col-span-8 flex flex-col gap-2">
                {/* 1. Discord Display Name */}
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-sky-300/90 block">
                    Discord Display Name
                  </span>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight drop-shadow-md truncate">
                      {data.discordName || 'Citizen'}
                    </h2>
                    <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0" />
                  </div>
                </div>

                {/* 2. PROMINENT DISCORD USERNAME */}
                <div className="bg-slate-950/75 border border-sky-400/40 rounded-xl px-3 py-1.5 flex items-center gap-2">
                  <div className="p-1 rounded-lg bg-sky-500/20 text-cyan-300 shrink-0">
                    <MessageSquare className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[9px] uppercase font-bold text-sky-400 block tracking-wider leading-none">
                      Discord Username
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-cyan-200 tracking-wide">
                      {data.discordUsername.startsWith('@') ? data.discordUsername : `@${data.discordUsername}`}
                    </span>
                  </div>
                </div>

                {/* 3. PROMINENT DISCORD ROLE (Dliever / Decoded / dco) */}
                <div className="bg-gradient-to-r from-blue-900/90 to-sky-900/90 border border-sky-400/50 rounded-xl px-3 py-1.5 flex items-center gap-2 shadow-[0_0_15px_rgba(2,132,199,0.3)]">
                  <div className="p-1 rounded-lg bg-cyan-400 text-slate-950 font-bold shrink-0">
                    <Award className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate">
                    <span className="text-[9px] uppercase font-bold text-sky-300 block tracking-wider leading-none">
                      Discord Role
                    </span>
                    <span className="text-xs sm:text-sm font-mono font-bold text-white tracking-wide uppercase">
                      {data.discordRole || 'Dliever'}
                    </span>
                  </div>
                </div>

                {/* 4 & 5. X Handle & Followers (2 Columns) */}
                <div className="grid grid-cols-2 gap-2 text-xs pt-0.5">
                  <div className="bg-slate-950/60 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-sky-500/30">
                    <div className="flex items-center gap-1 text-[9px] text-sky-300 font-bold uppercase">
                      <Twitter className="w-3 h-3 text-sky-400" />
                      X Handle
                    </div>
                    <div className="font-bold text-white font-mono text-xs truncate">
                      {data.xHandle.startsWith('@') ? data.xHandle : `@${data.xHandle}`}
                    </div>
                  </div>

                  <div className="bg-slate-950/60 backdrop-blur-sm px-2.5 py-1 rounded-lg border border-sky-500/30">
                    <div className="flex items-center gap-1 text-[9px] text-sky-300 font-bold uppercase">
                      <Users className="w-3 h-3 text-sky-400" />
                      Followers
                    </div>
                    <div className="font-bold text-white font-mono text-xs">
                      {data.followers || '0'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: User Uploaded PFP Picture (Cols 9-12) */}
              <div className="col-span-5 sm:col-span-4 flex flex-col items-center justify-center relative">
                <div className="relative group/pfp">
                  <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl bg-gradient-to-tr from-[#040d1a] via-[#092244] to-[#0284c7] border-2 border-white/90 p-1 shadow-[0_0_40px_rgba(0,210,255,0.75)] flex items-center justify-center overflow-hidden">
                    {data.pfpImage ? (
                      <img
                        src={data.pfpImage}
                        alt={`${data.discordName}'s Profile`}
                        className="w-full h-full object-cover rounded-2xl"
                      />
                    ) : (
                      <div className="w-full h-full rounded-2xl bg-gradient-to-br from-blue-950 to-slate-950 flex flex-col items-center justify-center text-cyan-300">
                        <User className="w-14 h-14 opacity-80" />
                        <span className="text-[10px] font-mono font-bold mt-1 text-sky-300 uppercase">
                          CITIZEN
                        </span>
                      </div>
                    )}
                  </div>

                  {/* PFP Badge Label */}
                  <div className="absolute -bottom-2.5 inset-x-0 flex justify-center">
                    <span className="px-2.5 py-0.5 bg-slate-950 text-[9px] font-mono font-black uppercase tracking-widest text-cyan-300 rounded-full border border-cyan-400/80 shadow-lg">
                      {data.pfpImage ? 'Verified PFP' : 'Citizen Pass'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* CARD FOOTER: Date Joined + Security Barcode */}
            <div className="relative z-10 flex items-end justify-between pt-2.5 border-t border-sky-400/30">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-sky-300" />
                <span className="text-[11px] text-sky-100 font-medium">
                  Date Joined: <strong className="text-white font-mono font-bold">{data.dateJoined || '2024'}</strong>
                </span>
              </div>

              {/* Encrypted Mini Barcode Graphic */}
              <div className="flex items-center gap-1.5 opacity-90">
                <div className="h-5 flex items-center gap-[2px]">
                  {[4, 1, 5, 2, 6, 3, 5, 8, 9, 3, 2, 7, 9, 3, 2, 3, 8, 4, 6, 5, 3].map((h, idx) => (
                    <div
                      key={idx}
                      className="bg-white rounded-full"
                      style={{
                        width: idx % 3 === 0 ? '2.5px' : '1.5px',
                        height: `${9 + (h % 10)}px`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-[9px] font-mono font-bold text-white hidden sm:inline">
                  SECURE PASS
                </span>
              </div>
            </div>
          </div>

          {/* BACK OF THE ID CARD */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className={`absolute inset-0 w-full h-full rounded-3xl overflow-hidden border-2 border-sky-400/50 shadow-2xl flex flex-col justify-between p-6 sm:p-7 bg-gradient-to-br from-[#040d1a] via-[#0b1b36] to-[#022b5c] ${
              !isFlipped ? 'pointer-events-none' : ''
            }`}
          >
            {/* Magnetic Stripe on Back */}
            <div className="absolute top-8 inset-x-0 h-10 bg-slate-950 border-y border-sky-900/60 flex items-center px-6">
              <span className="text-[9px] font-mono text-sky-400 font-bold tracking-widest uppercase">
                DLICOM SECURE PROTOCOL • ENCRYPTED CITIZEN TOKEN 256-BIT
              </span>
            </div>

            {/* Back Header */}
            <div className="relative z-10 pt-12 flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                  COMMUNITY CITIZEN CONTRACT
                </h3>
                <p className="text-[10px] text-sky-300/80 leading-relaxed max-w-sm mt-1">
                  This identity pass verifies that the registered Discord & X account holder belongs to the official Dlicom ecosystem with granted tier privileges.
                </p>
              </div>

              <div className="p-2 rounded-xl bg-white text-slate-950 flex flex-col items-center shadow-lg">
                <QrCode className="w-12 h-12" />
                <span className="text-[8px] font-mono font-bold mt-0.5">DLICOM.IO</span>
              </div>
            </div>

            {/* Signature Area */}
            <div className="relative z-10 grid grid-cols-2 gap-4 items-center bg-slate-900/70 p-3 rounded-2xl border border-sky-500/30">
              <div>
                <span className="text-[9px] font-mono text-sky-400 font-bold block uppercase">
                  MEMBER SIGNATURE
                </span>
                <span className="text-base font-serif italic text-sky-100 font-bold">
                  {data.discordName || 'Citizen Pass'}
                </span>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-sky-400 font-bold block uppercase">
                  ISSUED AUTHORITY
                </span>
                <span className="text-xs font-mono font-black text-cyan-300">
                  DLICOM GENESIS CORE
                </span>
              </div>
            </div>

            {/* Back Footer */}
            <div className="relative z-10 flex items-center justify-between text-[10px] text-sky-400/90 font-mono">
              <span>CARD HASH: #{data.cardId}-AUTH</span>
              <span>WWW.DLICOM.IO</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full max-w-2xl px-2">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-400 to-blue-600 hover:from-sky-300 hover:to-blue-500 text-slate-950 font-black text-sm shadow-[0_0_30px_rgba(56,189,248,0.6)] active:scale-95 transition-all cursor-pointer"
        >
          <Download className="w-4 h-4" />
          {isDownloading ? 'Exporting HD Card...' : 'Download ID Card (PNG)'}
        </button>

        <button
          onClick={handleShareX}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm border border-sky-500/40 hover:border-sky-400 shadow-lg active:scale-95 transition-all cursor-pointer"
        >
          <Twitter className="w-4 h-4 text-sky-400" />
          Share on X
        </button>

        <button
          onClick={handleCopyLink}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-sky-200 font-semibold text-sm border border-sky-500/30 hover:border-sky-400 shadow-lg active:scale-95 transition-all cursor-pointer"
        >
          {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-sky-400" />}
          {copiedLink ? 'Link Copied!' : 'Copy Share Link'}
        </button>

        <button
          onClick={onEdit}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-sky-950/70 hover:bg-sky-900/90 text-sky-300 font-semibold text-sm border border-sky-500/40 hover:border-sky-300 active:scale-95 transition-all cursor-pointer"
        >
          <Edit3 className="w-4 h-4" />
          Edit Details
        </button>
      </div>
    </div>
  );
};
