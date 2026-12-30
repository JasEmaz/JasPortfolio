import React, {useEffect, useRef, useState} from 'react';
import {motion} from 'motion/react';
import {
  ArrowRight,
  Pause,
  PictureInPicture2,
  Play,
  Volume1,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {HeroVisual} from '../components/HeroVisual';
import {ProjectVisual} from '../components/ProjectVisual';
import {ExpertiseCard, PhilosophyCard} from '../components/ExpertiseVisuals';

const HERO_VIDEO_PATH = '/assets/aistudio/hero_888edd9c.mp4';

export function HomePage() {
  const {data, navigate} = usePortfolio();
  const featuredProjects = data.projects.filter((p) => p.featured).slice(0, 6);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0.75);
  const [isPiP, setIsPiP] = useState(false);
  const [pipSupported, setPipSupported] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const supported =
      typeof document !== 'undefined' &&
      Boolean(document.pictureInPictureEnabled) &&
      Boolean(video && typeof video.requestPictureInPicture === 'function');
    setPipSupported(supported);

    if (!video) return;
    video.volume = volume;

    const onEnterPiP = () => setIsPiP(true);
    const onLeavePiP = () => setIsPiP(false);
    const onPlay = () => setIsPaused(false);
    const onPause = () => setIsPaused(true);

    video.addEventListener('enterpictureinpicture', onEnterPiP);
    video.addEventListener('leavepictureinpicture', onLeavePiP);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);

    return () => {
      video.removeEventListener('enterpictureinpicture', onEnterPiP);
      video.removeEventListener('leavepictureinpicture', onLeavePiP);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && volume === 0) {
      video.volume = 0.6;
      setVolume(0.6);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    const video = videoRef.current;
    if (!video) return;
    video.volume = nextVol;
    if (nextVol === 0) {
      video.muted = true;
      setIsMuted(true);
    } else if (video.muted) {
      video.muted = false;
      setIsMuted(false);
    }
  };

  const togglePiP = async () => {
    const video = videoRef.current;
    if (!video || !pipSupported) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        await video.requestPictureInPicture();
      }
    } catch {
      // Picture-in-Picture may be restricted by browser policy or sandbox iframe
    }
  };

  const effectiveVolume = isMuted ? 0 : volume;
  const volumePercent = Math.round(effectiveVolume * 100);

  return (
    <div>
      {/* HERO SECTION WITH CINEMATIC VIDEO BACKGROUND */}
      <section className="relative overflow-hidden bg-[#060C1A] text-white">
        {/* Background Video Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        >
          <video
            ref={videoRef}
            src={HERO_VIDEO_PATH}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            className="h-full w-full object-cover object-center opacity-90 brightness-115 contrast-105 scale-[1.02]"
          />
          {/* Balanced Directional Scrim: keeps video bright & vivid while preserving AA text contrast on left */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#060C1A]/78 via-[#060C1A]/42 to-[#060C1A]/18" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060C1A]/65 via-transparent to-[#060C1A]/22" />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 lg:px-8 lg:pt-16 lg:pb-28">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Editorial Typography & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <motion.p
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="text-sm font-medium text-[#BFDBFE] drop-shadow-xs"
                >
                  {data.profile.heroLabel}
                </motion.p>

                <motion.h1
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
                  className="mt-5 font-display text-4xl font-bold tracking-tight text-white drop-shadow-xs sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]"
                >
                  {data.profile.heroHeadline}
                </motion.h1>

                <motion.p
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
                  className="mt-6 max-w-2xl text-base leading-relaxed text-[#E2E8F0] drop-shadow-xs sm:text-lg"
                >
                  {data.profile.heroDescription}
                </motion.p>

                <motion.div
                  initial={{opacity: 0, y: 14}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
                  className="mt-9 flex flex-wrap items-center gap-4"
                >
                  <button
                    type="button"
                    onClick={() => navigate('/contact')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <span>Let&apos;s Work Together</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate('/projects')}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-[#060C1A]/45 backdrop-blur-xs px-6 py-3 text-sm font-medium text-white hover:bg-[#060C1A]/65 transition-colors whitespace-nowrap"
                  >
                    <span>Explore My Work</span>
                  </button>
                </motion.div>
              </div>

              {/* Quiet Positioning Bar */}
              <div className="mt-12 pt-8 border-t border-white/20 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-medium text-[#CBD5E1]">
                    Brand Philosophy
                  </p>
                  <p className="mt-1.5 font-display text-base font-semibold text-white">
                    {data.profile.tagline}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#CBD5E1]">
                    Positioning
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#E2E8F0]">
                    {data.profile.positioning}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Portrait Frame + Animated Multidisciplinary Systems Map */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex-1">
                <HeroVisual />
              </div>

              {/* Subtle Accessible Background Video Playback Controls (Play/Pause, Mute + Custom Volume Slider, PiP) */}
              <div
                role="group"
                aria-label="Hero background video controls"
                className="flex flex-wrap items-center justify-end gap-2"
              >
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-pressed={isPaused}
                  aria-label={
                    isPaused ? 'Play background video' : 'Pause background video'
                  }
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-white/25 bg-[#060C1A]/70 backdrop-blur-md px-3 text-xs font-medium text-white hover:bg-[#060C1A]/90 hover:border-white/45 transition-colors whitespace-nowrap"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5" />
                      <span>Play</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" />
                      <span>Pause</span>
                    </>
                  )}
                </button>

                {/* Mute/Unmute + Custom Volume Slider */}
                <div className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/25 bg-[#060C1A]/70 backdrop-blur-md px-3 text-white">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-pressed={!isMuted}
                    aria-label={
                      isMuted ? 'Unmute background video' : 'Mute background video'
                    }
                    className="inline-flex items-center justify-center text-[#E2E8F0] hover:text-white transition-colors"
                  >
                    {isMuted || effectiveVolume === 0 ? (
                      <VolumeX className="h-3.5 w-3.5" />
                    ) : effectiveVolume < 0.5 ? (
                      <Volume1 className="h-3.5 w-3.5" />
                    ) : (
                      <Volume2 className="h-3.5 w-3.5" />
                    )}
                  </button>

                  <div className="relative flex w-20 items-center">
                    <div className="pointer-events-none h-1 w-full rounded-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#60A5FA] transition-[width] duration-75"
                        style={{width: `${volumePercent}%`}}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={effectiveVolume}
                      onChange={handleVolumeChange}
                      aria-label="Hero background video volume"
                      aria-valuetext={`${volumePercent}%`}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white shadow-xs ring-2 ring-[#2563EB]/70"
                      style={{left: `${volumePercent}%`}}
                    />
                  </div>

                  <span className="font-mono text-[10.5px] tabular-nums text-[#CBD5E1] w-7 text-right">
                    {volumePercent}%
                  </span>
                </div>

                {/* Picture-in-Picture Toggle */}
                <button
                  type="button"
                  onClick={togglePiP}
                  disabled={!pipSupported}
                  aria-pressed={isPiP}
                  aria-label={
                    isPiP
                      ? 'Exit picture-in-picture mode'
                      : 'Open video in picture-in-picture mode'
                  }
                  title={
                    pipSupported
                      ? isPiP
                        ? 'Exit Picture-in-Picture'
                        : 'Picture-in-Picture'
                      : 'Picture-in-Picture not supported in this browser view'
                  }
                  className={`inline-flex h-10 items-center gap-1.5 rounded-lg border backdrop-blur-md px-3 text-xs font-medium transition-colors whitespace-nowrap ${
                    isPiP
                      ? 'border-[#60A5FA] bg-[#2563EB]/85 text-white'
                      : 'border-white/25 bg-[#060C1A]/70 text-white hover:bg-[#060C1A]/90 hover:border-white/45'
                  } disabled:opacity-45 disabled:cursor-not-allowed`}
                >
                  <PictureInPicture2 className="h-3.5 w-3.5" />
                  <span>{isPiP ? 'Exit PiP' : 'PiP'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT I DO — 5 PROFESSIONAL PILLARS */}
      <section className="border-t border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1221]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                What I Do
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
                Five disciplines connected by practical problem-solving.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('/expertise')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap self-start md:self-auto"
            >
              <span>Explore full capabilities</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.pillars.map((pillar) => (
              <ExpertiseCard
                key={pillar.id}
                pillar={pillar}
                onNavigate={() =>
                  navigate(pillar.targetRoute, {
                    projectFilter: pillar.filterLink,
                  })
                }
              />
            ))}

            {/* 6th Grid Cell: Emotional Philosophy Anchor Card */}
            <PhilosophyCard
              philosophy={data.profile.philosophy}
              onReadStory={() => navigate('/about')}
            />
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS — 6 FEATURED PROJECTS */}
      <section className="border-t border-[#E5E3DB] dark:border-[#1E293B]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Selected Projects
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
                Initiatives in progress across technology, education, and creative media.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate('/projects', {projectFilter: 'All'})}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap self-start md:self-auto"
            >
              <span>View all projects</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-5 transition-colors hover:border-[#CBD5E1] dark:hover:border-[#334155]"
              >
                <div>
                  <ProjectVisual
                    visualKey={project.visualKey}
                    title={project.title}
                    imageUrl={project.imageUrl}
                    compact
                  />

                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    <span>{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#1D4ED8] dark:text-[#60A5FA] font-medium">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E3DB] dark:border-[#1E293B] flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => navigate('/projects', {projectFilter: 'All'})}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1221] dark:text-[#E2E8F0] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    <span>Project details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {project.caseStudySlug && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate('/case-studies', {
                          caseStudySlug: project.caseStudySlug,
                        })
                      }
                      className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                    >
                      Read Case Study
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MY APPROACH — DISCOVER TO IMPROVE */}
      <section className="border-t border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0B1221]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              My Approach
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
              Discover → Research → Design → Build → Test → Improve.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              I value evidence, thoughtful experimentation, practical execution, and continuous learning. Every solution starts by understanding the problem honestly rather than assuming the first idea is complete.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.approach.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#0D1526] p-6"
              >
                <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                  Step {item.step}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL SNAPSHOT */}
      <section className="border-t border-[#E5E3DB] dark:border-[#1E293B]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Professional Snapshot
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-4xl [text-wrap:balance]">
                Grounded background, practical focus.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                A concise, authentic overview of my academic training, teaching practice, venture building, and active explorations.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-5 py-2.5 text-sm font-medium text-[#0B1221] dark:text-[#F8FAFC] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap"
                >
                  <span>More About Me</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                >
                  <span>View Services</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E5E3DB] dark:divide-[#1E293B] border-y border-[#E5E3DB] dark:border-[#1E293B]">
              {data.profile.snapshot.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="py-5 grid grid-cols-1 gap-2 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="sm:col-span-4 flex items-baseline gap-2.5">
                    <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                      0{idx + 1}
                    </span>
                    <span className="text-sm font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                      {entry.label}
                    </span>
                  </div>
                  <p className="sm:col-span-8 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING CONTACT INVITATION */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#0B1221] dark:bg-[#0F1B33] border border-[#1E293B] px-6 py-14 sm:px-12 lg:px-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-[#93C5FD]">
                {data.profile.tagline}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
                Have a problem to solve, a product idea to shape, or an education initiative to build?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#CBD5E1]">
                I collaborate with founders, organisations, schools, researchers, and creative teams who value thoughtful strategy and practical execution.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/case-studies')}
                className="inline-flex items-center gap-2 rounded-lg border border-[#334155] px-5 py-3 text-sm font-medium text-[#E2E8F0] hover:bg-[#1E293B] transition-colors whitespace-nowrap"
              >
                <span>Read Case Studies</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
