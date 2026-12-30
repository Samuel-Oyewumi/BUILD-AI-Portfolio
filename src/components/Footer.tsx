import { MessageCircle } from 'lucide-react';
import logoImage from '../assets/logo.webp';

const LINKEDIN_URL =
  'https://www.linkedin.com/in/samuel-oyewumi-10050522b/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3BjdXBw8dIRL61kJV1roMfMg%3D%3D';
const GMAIL_ADDRESS = 'oyewumioluwatobi561@gmail.com';

function GmailIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Footer() {

  return (
    <footer className="bg-tech-card border-t border-tech-highlight/20 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3.5 mb-6">
              <img 
                src={logoImage} 
                alt="BUILD AI Logo" 
                className="h-10 md:h-11 w-auto object-contain rounded-md" 
                loading="lazy"
                decoding="async"
              />
              <span className="text-tech-text font-display font-semibold tracking-wide text-xl md:text-2xl">BUILD AI</span>
            </div>
            <p className="text-tech-highlight max-w-sm mb-6 leading-relaxed font-light">
              AI-powered systems for businesses, built to scale, attract, and convert.
            </p>
            <div className="flex flex-col gap-3.5 mb-6">
              <a 
                href="https://wa.me/2349010658344?text=Hello%20BUILD%20AI%2C%20I%20would%20like%20to%20discuss%20a%20project" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-tech-text hover:text-tech-accent transition-colors duration-200 font-medium text-sm group w-fit"
              >
                <div className="w-8 h-8 rounded-full bg-tech-primary/15 border border-tech-primary/40 flex items-center justify-center group-hover:bg-tech-primary/25 group-hover:border-tech-accent/60 transition-all duration-200 shrink-0">
                  <MessageCircle className="w-4 h-4 text-tech-primary group-hover:text-tech-accent transition-colors duration-200" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-tech-highlight">WhatsApp</span>
                  <span className="font-semibold">+234 901 065 8344</span>
                </div>
              </a>
              <a 
                href={`mailto:${GMAIL_ADDRESS}`}
                className="inline-flex items-center gap-2.5 text-tech-text hover:text-tech-accent transition-colors duration-200 font-medium text-sm group w-fit"
              >
                <div className="w-8 h-8 rounded-full bg-tech-primary/15 border border-tech-primary/40 flex items-center justify-center group-hover:bg-tech-primary/25 group-hover:border-tech-accent/60 transition-all duration-200 shrink-0">
                  <GmailIcon className="w-4 h-4 text-tech-primary group-hover:text-tech-accent transition-colors duration-200" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-tech-highlight">Gmail</span>
                  <span className="font-semibold break-all">{GMAIL_ADDRESS}</span>
                </div>
              </a>
              <a 
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-tech-text hover:text-tech-accent transition-colors duration-200 font-medium text-sm group w-fit"
              >
                <div className="w-8 h-8 rounded-full bg-tech-primary/15 border border-tech-primary/40 flex items-center justify-center group-hover:bg-tech-primary/25 group-hover:border-tech-accent/60 transition-all duration-200 shrink-0">
                  <LinkedInIcon className="w-4 h-4 text-tech-primary group-hover:text-tech-accent transition-colors duration-200" />
                </div>
                <div>
                  <span className="block text-xs uppercase tracking-wider text-tech-highlight">LinkedIn</span>
                  <span className="font-semibold">Samuel Oyewumi</span>
                </div>
              </a>
            </div>
          </div>
          
          <div className="flex flex-col md:items-end justify-center">
            <a 
              href="#start" 
              onClick={(e) => {
                const el = document.getElementById('start');
                if (el) {
                  e.preventDefault();
                  window.dispatchEvent(new Event('open-intake-form'));
                }
              }}
              className="px-6 py-3 rounded-full bg-tech-primary text-tech-text font-bold text-xs tracking-widest uppercase hover:brightness-110 transition-all text-center max-w-[200px] shadow-md hover:shadow-[0_0_15px_rgba(124,111,240,0.4)]"
            >
              Start a project
            </a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-tech-highlight/20 text-xs font-medium text-tech-highlight uppercase tracking-wider">
          <p>© {new Date().getFullYear()} BUILD AI. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 mt-4 md:mt-0">
            <a href="https://www.instagram.com/buildwebai/" target="_blank" rel="noopener noreferrer" className="hover:text-tech-primary transition-colors">Instagram</a>
            <a href="https://wa.me/2349010658344?text=Hello%20BUILD%20AI%2C%20I%20would%20like%20to%20discuss%20a%20project" target="_blank" rel="noopener noreferrer" className="hover:text-tech-primary transition-colors">WhatsApp</a>
            <a href={`mailto:${GMAIL_ADDRESS}`} className="inline-flex items-center gap-1.5 hover:text-tech-primary transition-colors">
              <GmailIcon className="w-3.5 h-3.5" />
              <span>Gmail</span>
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-tech-primary transition-colors">
              <LinkedInIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
