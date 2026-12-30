import React, {useState} from 'react';
import {ProjectVisualKey} from '../types/portfolio';
import {JAS_LOGO_PATH} from '../data/defaultContent';

interface ProjectVisualProps {
  visualKey: ProjectVisualKey;
  title: string;
  imageUrl?: string;
  compact?: boolean;
}

export function ProjectVisual({
  visualKey,
  title,
  imageUrl,
  compact = false,
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#0B1221] ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        <img
          src={imageUrl}
          alt={`${title} visual preview`}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-editorial-grid ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
      }`}
    >
      {visualKey === 'youthear' && (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F0F7FF] via-[#FAF9F6] to-[#ECFDF5] dark:from-[#0C182E] dark:via-[#0B1221] dark:to-[#0A1F24] p-5">
          <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#94A3B8]">
            <span className="font-medium text-[#0B1221] dark:text-[#E2E8F0]">
              YouthEar · Interface Concept
            </span>
            <span className="font-mono">EN / Twi</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2">
            <div className="col-span-7 rounded-xl border border-[#DBEAFE] dark:border-[#1E3A5F] bg-white/95 dark:bg-[#0F1B33] p-3.5">
              <p className="text-[10px] font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Daily Check-In · Anonymous Mode
              </p>
              <p className="mt-1 font-display text-sm font-semibold text-[#0B1221] dark:text-white">
                How does today feel?
              </p>
              <div className="mt-3 grid grid-cols-3 gap-1.5 text-[10px] text-[#334155] dark:text-[#CBD5E1]">
                <div className="rounded-md bg-[#F1F5F9] dark:bg-[#1E293B] px-2 py-1.5 text-center">
                  Calm
                </div>
                <div className="rounded-md bg-[#DBEAFE] dark:bg-[#1D4ED8]/30 text-[#1D4ED8] dark:text-[#93C5FD] px-2 py-1.5 text-center font-medium">
                  Reflective
                </div>
                <div className="rounded-md bg-[#F1F5F9] dark:bg-[#1E293B] px-2 py-1.5 text-center">
                  Overwhelmed
                </div>
              </div>
            </div>

            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-[#D1FAE5] dark:border-[#134E4A] bg-white/90 dark:bg-[#0D1F23] p-3">
              <div>
                <p className="text-[10px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                  Listener Discovery
                </p>
                <p className="mt-1 text-[11px] leading-snug text-[#475569] dark:text-[#94A3B8]">
                  Safety-guided peer &amp; youth support pathways.
                </p>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#E2E8F0] dark:bg-[#1E293B] overflow-hidden">
                <div className="h-full w-2/3 bg-[#0F766E] dark:bg-[#2DD4BF]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
            <span>Emotional literacy · Mood tracking</span>
            <span className="font-mono">MVP Mockup</span>
          </div>
        </div>
      )}

      {visualKey === 'connectiyen' && (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F7F6F2] via-[#FFFFFF] to-[#EFF6FF] dark:from-[#0B1221] dark:via-[#0D1729] dark:to-[#0C1D24] p-5">
          <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#94A3B8]">
            <span className="font-medium text-[#0B1221] dark:text-[#E2E8F0]">
              ConnectiYen · Mobile + USSD Concept
            </span>
            <span className="font-mono">AgriTech</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2">
            {/* USSD Feature Phone Screen */}
            <div className="col-span-5 rounded-xl bg-[#0B1221] border border-[#1E293B] p-3 text-[#E2E8F0] font-mono">
              <p className="text-[9.5px] text-[#60A5FA]">USSD Menu</p>
              <div className="mt-1.5 space-y-1 text-[10px] leading-tight text-[#CBD5E1]">
                <p>1. List Harvest</p>
                <p>2. Find Buyers</p>
                <p>3. Weather Alert</p>
                <p>4. Agri Services</p>
              </div>
            </div>

            {/* Marketplace Architecture Card */}
            <div className="col-span-7 rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-white dark:bg-[#111B2E] p-3.5 flex flex-col justify-between">
              <div>
                <p className="text-[10px] font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                  Direct Market Connection
                </p>
                <p className="mt-1 font-display text-xs font-semibold text-[#0B1221] dark:text-white">
                  Farmers ↔ Verified Buyers ↔ Services
                </p>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-[#E5E3DB] dark:border-[#1E293B] pt-2 text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                <span>Payment rails</span>
                <span>Regional weather</span>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
            <span>Transparent trade · Inclusive access</span>
            <span className="font-mono">MVP Planning</span>
          </div>
        </div>
      )}

      {visualKey === 'jas-shield' && (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#070D1A] via-[#0D172B] to-[#0B1F3A] p-5 text-[#E2E8F0]">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span className="font-medium text-white">
              Jas SHIELD · Android Safety Concept
            </span>
            <span className="font-mono text-[#60A5FA]">Kotlin · Compose</span>
          </div>

          <div className="grid grid-cols-12 gap-3 my-auto py-2">
            <div className="col-span-6 rounded-xl border border-[#1E3A5F] bg-[#0B1221]/90 p-3.5">
              <p className="text-[10px] text-[#93C5FD]">Protection Mode</p>
              <p className="mt-1 font-display text-sm font-semibold text-white">
                Personal / Family
              </p>
              <div className="mt-2.5 space-y-1 text-[10px] text-[#94A3B8]">
                <p>Guardian PIN restrictions</p>
                <p>Activity visibility log</p>
              </div>
            </div>

            <div className="col-span-6 rounded-xl border border-[#1E293B] bg-[#0F1B33]/85 p-3.5 flex flex-col justify-between">
              <p className="text-[10px] text-[#2DD4BF]">Privacy Architecture</p>
              <p className="mt-1 font-display text-xs font-semibold text-white">
                Local Encrypted Storage
              </p>
              <p className="mt-2 text-[10px] text-[#94A3B8]">
                On-device control without intrusive cloud tracking.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#94A3B8]">
            <span>Android-native digital boundaries</span>
            <span className="font-mono">In Development</span>
          </div>
        </div>
      )}

      {visualKey === 'pay-2-read' && (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#FAF9F6] via-[#FFFFFF] to-[#F1F5F9] dark:from-[#0B1221] dark:via-[#0F172A] dark:to-[#111C33] p-5">
          <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#94A3B8]">
            <span className="font-medium text-[#0B1221] dark:text-[#E2E8F0]">
              Pay 2 Read · Digital Library Concept
            </span>
            <span className="font-mono">EdTech</span>
          </div>

          <div className="my-auto py-2 space-y-2.5">
            <div className="grid grid-cols-3 gap-2.5">
              {['Computing Foundations', 'Literature Reader', 'STEM Workbook'].map(
                (book, idx) => (
                  <div
                    key={book}
                    className="rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] p-2.5"
                  >
                    <div
                      className={`h-1.5 w-8 rounded-full mb-2 ${
                        idx === 0
                          ? 'bg-[#1D4ED8]'
                          : idx === 1
                            ? 'bg-[#0F766E]'
                            : 'bg-[#475569]'
                      }`}
                    />
                    <p className="text-[10.5px] font-medium text-[#0B1221] dark:text-[#F1F5F9] leading-snug">
                      {book}
                    </p>
                  </div>
                ),
              )}
            </div>
            <div className="rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] bg-[#F7F6F2] dark:bg-[#0B1221] px-3 py-2 flex items-center justify-between text-[10.5px]">
              <span className="text-[#475569] dark:text-[#94A3B8]">
                Student Reading Progress Tracker
              </span>
              <span className="font-mono text-[#1D4ED8] dark:text-[#60A5FA]">
                School Support
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
            <span>Curated digital access · Engagement</span>
            <span className="font-mono">Concept Stage</span>
          </div>
        </div>
      )}

      {visualKey === 'micro-drama' && (
        <div className="flex h-full w-full flex-col justify-between bg-[#060C1A] p-5 text-[#E2E8F0]">
          <div className="flex items-center justify-between text-[11px] text-[#94A3B8]">
            <span className="flex items-center gap-2 font-medium text-white">
              <img
                src={JAS_LOGO_PATH}
                alt="JAS Studio mark"
                referrerPolicy="no-referrer"
                className="h-5 w-5 rounded object-cover"
              />
              <span>JAS Micro-Drama Studio</span>
            </span>
            <span className="font-mono text-[#60A5FA]">16:9 Storyboard</span>
          </div>

          <div className="grid grid-cols-3 gap-2.5 my-auto py-2">
            {[
              {frame: 'Shot 01', note: 'Establish & Character Hook'},
              {frame: 'Shot 02', note: 'Conflict Beat & Continuity'},
              {frame: 'Shot 03', note: 'Resolution & Brand Resonance'},
            ].map((shot) => (
              <div
                key={shot.frame}
                className="rounded-lg border border-[#1E293B] bg-[#0D162B] p-2.5 flex flex-col justify-between aspect-[16/11]"
              >
                <span className="font-mono text-[9.5px] text-[#60A5FA]">
                  {shot.frame}
                </span>
                <p className="text-[10px] leading-snug text-[#CBD5E1]">
                  {shot.note}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#94A3B8]">
            <span>Screenwriting · Storyboarding · AI-Assisted Video</span>
            <span className="font-mono">Active Initiative</span>
          </div>
        </div>
      )}

      {visualKey === 'computing-education' && (
        <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#F7F6F2] via-[#FFFFFF] to-[#EFF6FF] dark:from-[#0B1221] dark:via-[#0E172A] dark:to-[#0C192E] p-5">
          <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#94A3B8]">
            <span className="font-medium text-[#0B1221] dark:text-[#E2E8F0]">
              Computing Education · Instructional Map
            </span>
            <span className="font-mono">Classroom Practice</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 my-auto py-2">
            {[
              {step: 'Module A', label: 'Digital Literacy & Safety'},
              {step: 'Module B', label: 'Computational Thinking'},
              {step: 'Module C', label: 'Project-Based Labs'},
              {step: 'Module D', label: 'Student Creations'},
            ].map((mod) => (
              <div
                key={mod.step}
                className="rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] p-2.5"
              >
                <p className="font-mono text-[9.5px] text-[#1D4ED8] dark:text-[#60A5FA]">
                  {mod.step}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-[#0B1221] dark:text-[#F1F5F9]">
                  {mod.label}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
            <span>Curriculum · Lesson Plans · Facilitation</span>
            <span className="font-mono">Ongoing Practice</span>
          </div>
        </div>
      )}

      {visualKey === 'concept-schematic' && (
        <div className="flex h-full w-full flex-col justify-between bg-[#F7F6F2] dark:bg-[#0B1221] p-5">
          <div className="flex items-center justify-between text-[11px] text-[#475569] dark:text-[#94A3B8]">
            <span className="font-medium text-[#0B1221] dark:text-[#E2E8F0]">
              {title}
            </span>
            <span className="font-mono">Concept Blueprint</span>
          </div>
          <div className="my-auto text-center">
            <p className="font-display text-sm font-semibold text-[#0B1221] dark:text-[#F1F5F9]">
              Exploratory Initiative Schematic
            </p>
            <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Upload concept visuals or update status in Content Manager.
            </p>
          </div>
          <div className="text-[10.5px] text-[#64748B] dark:text-[#94A3B8]">
            Discover · Research · Scope
          </div>
        </div>
      )}
    </div>
  );
}
