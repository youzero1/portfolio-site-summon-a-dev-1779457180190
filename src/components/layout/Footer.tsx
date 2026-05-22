import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-800">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <p className="font-bold text-lg gradient-text">&lt;Alex Dev /&gt;</p>
          <p className="text-slate-500 text-sm mt-1">Building things for the web.</p>
        </div>
        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: '#', label: 'GitHub' },
            { icon: Linkedin, href: '#', label: 'LinkedIn' },
            { icon: Twitter, href: '#', label: 'Twitter' },
            { icon: Mail, href: '#', label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-brand-400 hover:bg-brand-500/10 transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
        <p className="text-slate-600 text-sm">
          © {new Date().getFullYear()} Alex Dev. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
