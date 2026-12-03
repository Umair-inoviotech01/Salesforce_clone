import { useState } from 'react';
import { Link } from 'react-router-dom';
import { earningsBanner } from '../../data/homeHero.js';

const OPENING =
  'I see you’ve checked out pricing, how can I help you understand the value Salesforce brings to unify your data and boost team productivity?';

function AskPiper() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState([{ from: 'piper', text: OPENING }]);
  const [speaking, setSpeaking] = useState(false);

  function sendMessage(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    setMessages((current) => [
      ...current,
      { from: 'visitor', text },
      {
        from: 'piper',
        text: 'I can walk you through how Salesforce brings your agents, data, and teams together. A sales specialist can also pick this up with you.',
      },
    ]);
  }

  return (
    <>
      {open ? null : (
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-full bg-[#0b5fff] px-4 py-2.5 font-display text-sm font-semibold shadow-lg hover:bg-[#084ed4]"
          style={{
            color: '#ffffff',
            position: 'fixed',
            top: 'auto',
            right: '1.5rem',
            bottom: '1.5rem',
            left: 'auto',
            zIndex: 40,
          }}
          onClick={() => setOpen(true)}
        >
          <span aria-hidden="true">✦</span>
          {earningsBanner.askPiper.label}
        </button>
      )}

      {open ? (
        <aside
          className="fixed top-0 right-0 flex h-dvh w-[min(100%,23rem)] flex-col bg-white shadow-[-12px_0_40px_rgb(3_45_96/0.16)]"
          style={{ zIndex: 60 }}
          aria-label="Piper"
        >
          <header className="flex items-start justify-between px-5 pt-4 pb-2">
            <div>
              <p className="font-display text-lg font-semibold" style={{ color: '#032d60' }}>
                Piper
              </p>
              <p className="text-sm text-[#5c6b73]">AI SDR Agent</p>
            </div>
            <button
              type="button"
              className="grid h-8 w-8 place-items-center rounded-full text-[#032d60] hover:bg-[#eef3f8]"
              aria-label="Close Piper"
              onClick={() => setOpen(false)}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-5 pb-4">
            <div className="relative overflow-hidden rounded-2xl bg-[#d7ecff]">
              <img
                src="/assets/piper/piper-avatar.jpg"
                alt=""
                className={`piper-idle h-auto w-full object-cover ${speaking ? 'piper-speaking' : ''}`}
              />
              <button
                type="button"
                className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0b5fff] px-4 py-2 text-sm font-semibold shadow-md"
                style={{ color: '#ffffff' }}
                aria-pressed={speaking}
                onClick={() => setSpeaking((value) => !value)}
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <path
                    d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
                Speak with Piper
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {messages.map((message, index) => (
                <p
                  key={`${message.from}-${index}`}
                  className={
                    message.from === 'visitor'
                      ? 'ml-8 rounded-2xl bg-[#e7f3fe] px-3 py-2 text-sm leading-6 text-[#032d60]'
                      : 'text-sm leading-6 text-[#032d60]'
                  }
                >
                  {message.text}
                </p>
              ))}
            </div>

            <Link
              to="/contact"
              className="mt-5 inline-flex rounded-full bg-[#0b5fff] px-4 py-2 text-sm font-semibold no-underline"
              style={{ color: '#ffffff' }}
              onClick={() => setOpen(false)}
            >
              Connect me with a sales rep
            </Link>
          </div>

          <form className="border-t border-[#e6edf5] px-5 py-3" onSubmit={sendMessage}>
            <label className="flex items-center gap-2 rounded-full border border-[#d5deea] px-4 py-2">
              <span className="sr-only">Ask Piper a question</span>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask Piper a question"
                className="min-w-0 flex-1 border-0 bg-transparent text-sm text-[#032d60] outline-none"
              />
              <span className="text-[#5c6b73]" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-4 w-4">
                  <path
                    d="M12 4a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V7a3 3 0 0 0-3-3z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path d="M6 11a6 6 0 0 0 12 0M12 17v3" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <button type="submit" className="text-[#0b5fff]" aria-label="Send question">
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path d="M5 12h12M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </button>
            </label>
            <p className="mt-2 text-[11px] leading-4 text-[#5c6b73]">
              Piper is an AI and can make mistakes. Please note, by continuing, you agree to the terms of our{' '}
              <Link to="/preview/company" className="underline" style={{ color: '#0b5fff' }}>
                privacy policy
              </Link>
              . This conversation will be recorded.
            </p>
          </form>
        </aside>
      ) : null}
    </>
  );
}

export default AskPiper;
