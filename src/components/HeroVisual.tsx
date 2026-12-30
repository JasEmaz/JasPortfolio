import React, {useRef, useState} from 'react';
import {motion} from 'motion/react';
import {Upload, User} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {JAS_LOGO_PATH} from '../data/defaultContent';

const DISCIPLINE_NODES = [
  {label: 'Technology', x: 74, y: 42},
  {label: 'Education', x: 306, y: 42},
  {label: 'Research', x: 58, y: 158},
  {label: 'Entrepreneurship', x: 322, y: 158},
  {label: 'Creative Studio', x: 190, y: 198},
];

export function HeroVisual() {
  const {data, updateData} = usePortfolio();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const handlePortraitUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImgError(false);
        updateData((prev) => ({
          ...prev,
          profile: {
            ...prev.profile,
            portraitUrl: reader.result as string,
            portraitCaption: `${prev.profile.fullName} (${prev.profile.brandName})`,
          },
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const hasPortrait = Boolean(data.profile.portraitUrl) && !imgError;

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-[#091020]/90 backdrop-blur-sm overflow-hidden">
      {/* Top Frame: Professional Portrait Placeholder / Uploaded Portrait */}
      <div className="relative flex-1 min-h-[290px] bg-[#070D1A] overflow-hidden">
        {hasPortrait ? (
          <img
            src={data.profile.portraitUrl}
            alt={`${data.profile.fullName} (${data.profile.brandName}) portrait`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#070D1A]/90 via-[#0F1B33]/85 to-[#0B1221]/90">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 72% 24%, rgba(59, 130, 246, 0.35), transparent 55%)',
              }}
            />

            <div className="relative z-10 flex flex-col items-center max-w-xs">
              <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-2xl border border-[#1E3A5F] bg-[#070D1A]/80 text-[#93C5FD]">
                <User className="h-10 w-10 stroke-[1.5]" />
              </div>

              <p className="font-display text-lg font-semibold text-white tracking-tight">
                {data.profile.fullName}
              </p>
              <p className="mt-1 text-xs text-[#94A3B8]">
                Professional portrait placeholder · Ready for studio photography
              </p>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#334155] bg-[#0F172A]/90 px-3.5 py-2 text-xs font-medium text-[#E2E8F0] hover:border-[#60A5FA] hover:text-white transition-colors"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Preview Portrait Photo</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePortraitUpload}
                className="sr-only"
                aria-label="Upload portrait photo preview"
              />
            </div>
          </div>
        )}

        {/* Measured Bottom Caption Bar */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050A14]/90 via-[#050A14]/55 to-transparent px-5 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={JAS_LOGO_PATH}
              alt="JAS emblem"
              referrerPolicy="no-referrer"
              className="h-7 w-7 rounded-md object-cover border border-white/15 shrink-0"
            />
            <span className="truncate text-xs text-[#CBD5E1]">
              {data.profile.portraitCaption}
            </span>
          </div>
          {hasPortrait && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-xs font-medium text-[#93C5FD] hover:text-white whitespace-nowrap shrink-0"
            >
              Change
            </button>
          )}
        </div>
      </div>

      {/* Bottom Panel: Subtle Animated Interconnected Ideas Diagram */}
      <div className="border-t border-white/10 bg-[#070D1A]/95 px-5 py-5">
        <div className="flex items-center justify-between text-xs text-[#94A3B8] mb-2">
          <span className="font-medium text-[#E2E8F0]">
            Multidisciplinary Systems Map
          </span>
          <span>Think · Build · Innovate · Impact</span>
        </div>

        <svg
          viewBox="0 0 380 220"
          role="img"
          aria-label="Diagram connecting Technology, Education, Entrepreneurship, Research, and Creative Studio through JAS"
          className="w-full h-auto"
        >
          {/* Connection Lines */}
          {DISCIPLINE_NODES.map((node, idx) => (
            <g key={node.label}>
              <motion.line
                x1="190"
                y1="106"
                x2={node.x}
                y2={node.y}
                stroke="currentColor"
                className="text-[#1E293B]"
                strokeWidth="1.25"
                initial={{opacity: 0.35}}
                animate={{opacity: [0.35, 0.85, 0.35]}}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  delay: idx * 0.7,
                  ease: 'easeInOut',
                }}
              />
            </g>
          ))}

          {/* Cross-discipline perimeter links */}
          <path
            d="M74 42 L306 42 L322 158 L190 198 L58 158 Z"
            fill="none"
            stroke="currentColor"
            className="text-[#1E293B]/90"
            strokeDasharray="3 4"
            strokeWidth="1"
          />

          {/* Center JAS Hub */}
          <motion.circle
            cx="190"
            cy="106"
            r="31"
            className="fill-[#3B82F6]/15"
            animate={{scale: [1, 1.07, 1]}}
            transition={{duration: 5, repeat: Infinity, ease: 'easeInOut'}}
            style={{transformOrigin: '190px 106px'}}
          />
          <circle cx="190" cy="106" r="22" className="fill-[#2563EB]" />
          <text
            x="190"
            y="110"
            textAnchor="middle"
            className="fill-white font-display text-[12px] font-bold tracking-wider"
          >
            JAS
          </text>

          {/* Outer Nodes */}
          {DISCIPLINE_NODES.map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="5" className="fill-[#60A5FA]" />
              <text
                x={node.x}
                y={node.y < 100 ? node.y - 12 : node.y + 18}
                textAnchor="middle"
                className="fill-[#CBD5E1] text-[10.5px] font-medium"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
