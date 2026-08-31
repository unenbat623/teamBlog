import React from "react";
import { Mail, MapPin, Phone, MessageSquare, Clock, Globe } from "lucide-react";

export const ContactBig = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
          <MessageSquare className="w-3.5 h-3.5" /> Support & Collaboration
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Let's Start a Conversation
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
          We’d love to hear from you. Whether you have a question about content, want to contribute as a guest writer, or explore partnerships, our team is ready to connect.
        </p>
      </div>

      {/* Info Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
        {/* Card 1 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center">
            <Mail className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Email Us
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Send inquiries directly to our editorial team
          </p>
          <a
            href="mailto:contact@teamblog.dev"
            className="text-sm font-semibold text-brand-600 dark:text-brand-400 hover:underline block pt-1"
          >
            contact@teamblog.dev
          </a>
        </div>

        {/* Card 2 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-violet-50 dark:bg-violet-950/60 text-violet-600 dark:text-violet-400 flex items-center justify-center">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Location
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Headquarters & Creative Lab
          </p>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 pt-1">
            Ulaanbaatar, Mongolia
          </p>
        </div>

        {/* Card 3 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Response Time
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            We aim to reply to all messages promptly
          </p>
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 pt-1">
            Within 24 Hours
          </p>
        </div>

        {/* Card 4 */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
            <Globe className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Community
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Follow our open source repositories
          </p>
          <a
            href="https://github.com/unenbat623/teamBlog"
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-amber-600 dark:text-amber-400 hover:underline block pt-1"
          >
            GitHub @unenbat623
          </a>
        </div>
      </div>
    </div>
  );
};
