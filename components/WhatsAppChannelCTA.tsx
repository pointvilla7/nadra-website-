import React from 'react';

const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029Vb8Cqwa9Gv7VIhHg4s3q';

export const WhatsAppChannelCTA: React.FC = () => {
  return (
    <aside
      aria-label="Official PakistanInfoHub WhatsApp Channel"
      className="my-6 rounded-2xl border border-emerald-500/30 bg-emerald-50/70 dark:bg-emerald-950/25 p-5 sm:p-6 shadow-xs"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-xs">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="w-6 h-6"
            >
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.15-.19-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.83 2.02.9 2.17.07.15.12.32.02.51-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.68.79 1.97.94.29.15.48.22.55.34.07.12.07.7-.17 1.38z" />
            </svg>
          </div>
          <div className="space-y-1">
            <h3 className="font-serif font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug">
              Get Verified Public Service Alerts on WhatsApp
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-sans leading-relaxed max-w-2xl">
              Join the official PakistanInfoHub WhatsApp Channel for timely updates on BISE exam schedules, school vacations, BISP 8171 alerts, and NADRA/passport fee changes.
            </p>
          </div>
        </div>

        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#128C7E] hover:bg-[#0F766A] text-white font-sans font-bold text-xs sm:text-sm shadow-xs transition shrink-0 whitespace-nowrap"
        >
          <span>Join WhatsApp Channel</span>
        </a>
      </div>
    </aside>
  );
};
