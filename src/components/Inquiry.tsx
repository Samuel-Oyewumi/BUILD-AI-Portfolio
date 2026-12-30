import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const WHATSAPP = '2349010658344';

const questions = [
  { key: 'Type', label: 'What kind of business?', options: ['Hotel or apartments', 'Fashion or beauty', 'Food or drinks', 'School or training', 'Other'] },
  { key: 'I need', label: 'What do you need?', options: ['New website', 'Better version of my site', 'Online store', 'AI assistant or automation'] },
  { key: 'Budget', label: 'What budget are you working with?', options: ['₦100k to ₦300k', '₦300k to ₦750k', '₦750k and above', 'Not sure yet'] },
];

const inputClass =
  'mt-2 block w-full h-14 px-4 rounded-2xl bg-tech-bg border border-tech-highlight/30 text-base font-normal text-tech-text focus:outline-none focus:border-tech-primary focus:ring-2 focus:ring-tech-primary/40';

const smallButton =
  'shrink-0 h-14 px-6 rounded-2xl font-bold text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tech-accent';

export default function Inquiry() {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const [other, setOther] = useState('');
  const [otherSaved, setOtherSaved] = useState(false);

  const saveOther = () => {
    if (other.trim()) setOtherSaved(true);
  };

  const answer = (key: string) => (answers[key] === 'Other' && other.trim() ? other.trim() : answers[key]);

  const message = [
    `Hello BUILD AI${name.trim() ? `, my name is ${name.trim()}` : ''}. I would like to discuss a project.`,
    business.trim() && `Business: ${business.trim()}`,
    ...questions.map((q) => answer(q.key) && `${q.key}: ${answer(q.key)}`),
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <section id="inquiry" className="py-20 px-6 bg-tech-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-12 md:mb-16 text-center flex flex-col items-center">
          <h2 className="text-4xl md:text-6xl font-display font-medium text-tech-text mb-6">
            Tell us what you <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-primary to-tech-accent">need</span>
          </h2>
          <p className="text-tech-highlight text-lg md:text-xl max-w-2xl font-light leading-relaxed">
            Tap your answers. We turn them into a WhatsApp message, and you send it when you are happy with it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 items-start">
          <form onSubmit={(e) => e.preventDefault()} className="p-6 md:p-10 rounded-3xl bg-tech-card border border-tech-highlight/20 grid gap-8 min-w-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <label className="font-bold text-sm text-tech-text">
                Your name
                <input id="inquiry-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
              </label>
              <label className="font-bold text-sm text-tech-text">
                Business name
                <input id="inquiry-business" autoComplete="organization" value={business} onChange={(e) => setBusiness(e.target.value)} className={inputClass} />
              </label>
            </div>

            {questions.map((q) => (
              <fieldset key={q.key} className="min-w-0">
                <legend className="font-bold text-sm text-tech-text mb-3">{q.label}</legend>
                <div className="flex flex-wrap gap-3">
                  {q.options.map((option) => (
                    <label key={option} className="cursor-pointer">
                      <input
                        type="radio"
                        name={q.key}
                        className="peer sr-only"
                        checked={answers[q.key] === option}
                        onChange={() => setAnswers((a) => ({ ...a, [q.key]: option }))}
                      />
                      <span className="flex items-center min-h-12 px-5 rounded-full border border-tech-highlight/30 text-sm text-tech-highlight transition-colors hover:border-tech-primary peer-checked:bg-tech-primary peer-checked:border-tech-primary peer-checked:text-white peer-checked:font-bold peer-focus-visible:ring-2 peer-focus-visible:ring-tech-accent">
                        {option}
                      </span>
                    </label>
                  ))}
                </div>
                {answers[q.key] === 'Other' &&
                  (otherSaved ? (
                    <div className="mt-4 flex items-center gap-3">
                      <p className="flex-1 min-w-0 min-h-14 flex items-center px-4 py-3 rounded-2xl bg-tech-primary/15 border border-tech-primary text-tech-text [overflow-wrap:anywhere]">
                        {other.trim()}
                      </p>
                      <button type="button" autoFocus onClick={() => setOtherSaved(false)} className={`${smallButton} border border-tech-highlight/40 text-tech-text hover:border-tech-primary`}>
                        Edit
                      </button>
                    </div>
                  ) : (
                    <div className="mt-4 flex items-center gap-3">
                      <input
                        id="inquiry-other"
                        autoFocus
                        enterKeyHint="done"
                        aria-label="Type your kind of business"
                        placeholder="Your kind of business"
                        value={other}
                        onChange={(e) => setOther(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            saveOther();
                          }
                        }}
                        className={`${inputClass} !mt-0 flex-1 min-w-0`}
                      />
                      <button type="button" disabled={!other.trim()} onClick={saveOther} className={`${smallButton} bg-tech-primary text-white hover:brightness-110 disabled:opacity-50`}>
                        Enter
                      </button>
                    </div>
                  ))}
              </fieldset>
            ))}
          </form>

          <div className="p-6 md:p-8 rounded-3xl bg-tech-card border border-tech-primary/40 lg:sticky lg:top-28 min-w-0">
            <p className="font-display text-xl text-tech-text mb-4">Your message</p>
            <p aria-live="polite" className="p-5 rounded-2xl bg-tech-bg text-tech-text leading-relaxed whitespace-pre-line [overflow-wrap:anywhere] mb-6">
              {message}
            </p>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-14 px-6 rounded-full bg-tech-primary text-white font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-3 hover:brightness-110 hover:shadow-[0_0_20px_rgba(124,111,240,0.4)] transition-all"
            >
              <MessageCircle className="w-5 h-5" />
              Send on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
