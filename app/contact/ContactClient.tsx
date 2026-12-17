'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/lib/context/LanguageContext';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export default function ContactPage() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const breadcrumbs = [{ nameEn: 'Contact Us', nameUr: 'رابطہ فارم' }];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`PakistanInfoHub Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nReply Email: ${email}\n\nMessage:\n${message}`);
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:pakistaninfohub1@gmail.com?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
  };

  return (
    <div className="space-y-8 animate-fadeIn max-w-3xl mx-auto">
      <Breadcrumbs items={breadcrumbs} />

      <header className="rounded-3xl glass-card border border-emerald-500/30 p-8 text-center space-y-3 bg-gradient-to-br from-emerald-950 to-slate-950 text-white">
        <div className="inline-flex p-3 rounded-2xl bg-emerald-500/20 text-emerald-400">
          <MessageSquare className="w-6 h-6" />
        </div>
        <h1 className="text-3xl font-extrabold">{t('Contact Pakistan Info Hub', 'ہم سے رابطہ کریں')}</h1>
        <p className="text-sm text-slate-300">
          {t('Have a question, feedback, or content update request?', 'کوئی سوال، تجاویز یا معلوماتی اصلاح بھیجیں')}
        </p>
      </header>

      <div className="max-w-md mx-auto w-full">
        <div className="p-4 rounded-2xl bg-doc-paper dark:bg-doc-dark-card border border-doc-brass/30 flex items-center justify-center sm:justify-start gap-3 shadow-sm">
          <div className="p-3 rounded-xl bg-doc-seal text-white shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold text-doc-brass uppercase block">
              {t('Official Email & Editorial Desk', 'آفیشل ای میل و ایڈیٹوریل ڈیسک')}
            </span>
            <a
              href="mailto:pakistaninfohub1@gmail.com"
              className="text-sm font-bold text-doc-ink dark:text-white hover:text-doc-seal transition"
            >
              pakistaninfohub1@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-2xl p-6 md:p-8 border border-slate-200 dark:border-slate-800">
        {submitted ? (
          <div className="py-12 text-center space-y-3 text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="w-12 h-12 mx-auto text-emerald-500" />
            <h3 className="text-xl font-bold">{t('Thank You! Message Received.', 'شکریہ! آپ کا پیغام موصول ہو گیا ہے۔')}</h3>
            <p className="text-xs text-slate-500">
              {t('Our editorial team will review your query shortly.', 'ہماری ٹیم جلد آپ سے رابطہ کرے گی۔')}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                {t('Your Full Name', 'آپ کا پورا نام')}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                {t('Email Address', 'ای میل ایڈریس')}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                {t('Message / Inquiry', 'پیغام')}
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 rounded-xl bg-doc-seal hover:bg-doc-seal/90 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-md"
            >
              <Send className="w-4 h-4 text-doc-paper" />
              <span>{t('Send Message', 'پیغام بھیجیں')}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
