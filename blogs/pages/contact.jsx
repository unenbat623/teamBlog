import React, { useState } from "react";
import Head from "next/head";
import { ContactBig, ContactForm } from "@/components/ContactSection";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";

const FAQS = [
  {
    q: "How can I publish an article on MetaBlog?",
    a: "We welcome submissions from engineers, designers, and developers! Contact our editorial team via the form above with your article outline or sample draft.",
  },
  {
    q: "Are the articles synced with dev.to?",
    a: "Yes, MetaBlog integrates directly with the global dev.to developer ecosystem to deliver high quality, verified technical articles with high speed caching.",
  },
  {
    q: "Can I bookmark articles to read later?",
    a: "Absolutely! Simply click the bookmark icon on any article card or detail page. Your reading list is automatically saved in your browser.",
  },
  {
    q: "Is MetaBlog open source?",
    a: "Yes! MetaBlog is open source and built with Next.js and Tailwind CSS. You can explore the codebase on GitHub @unenbat623.",
  },
];

export default function Contact() {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <>
      <Head>
        <title>Contact Us & FAQ | MetaBlog</title>
        <meta
          name="description"
          content="Get in touch with the MetaBlog team, inquire about collaborations or find answers to frequently asked questions."
        />
      </Head>

      <div className="space-y-16 animate-fade-in pb-12">
        {/* Main 2-column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-4">
          <div className="lg:col-span-5">
            <ContactBig />
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="border-t border-slate-200 dark:border-slate-800 pt-16 max-w-4xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400">
              <HelpCircle className="w-3.5 h-3.5" /> Got Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Quick answers to common questions about our platform and writing guidelines.
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden transition"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-slate-100 hover:text-brand-600 transition"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-brand-600" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/80 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
