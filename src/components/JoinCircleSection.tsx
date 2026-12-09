import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export function JoinCircleSection() {
  // 3 days, 14 hours, 28 minutes live countdown
  const [secondsLeft, setSecondsLeft] = useState(3 * 86400 + 14 * 3600 + 28 * 60 + 42);
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3 * 86400));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const days = Math.floor(secondsLeft / 86400);
  const hours = Math.floor((secondsLeft % 86400) / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;

  const pad = (n: number) => String(n).padStart(2, '0');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid private email address.');
      return;
    }
    setError('');
    const passNumber = `MA-${String(Math.floor(1040 + (cleaned.length * 73) % 8900))}`;
    setSubmittedCode(passNumber);
    setEmail('');
  };

  return (
    <section
      id="circle"
      aria-label="Join The Private Circle"
      className="relative z-10 py-28 md:py-40 px-6 md:px-12 lg:px-16 overflow-hidden border-t border-[#5a1fd1]/30"
    >
      {/* Subtle radial vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(var(--glow-rgb), 0.1) 0%, rgba(90, 31, 209, 0.14) 38%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center">
        {/* Live Countdown */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs uppercase tracking-[0.22em] text-[#9a8bb8] mb-8">
          <span>Next collection in</span>
          <span
            className="font-mono-tabular text-sm px-3 py-1 border border-[#5a1fd1]/45 bg-[#0e071a] text-[#f5e6c8]"
            style={{ boxShadow: '0 0 18px rgba(var(--glow-rgb), 0.16)' }}
          >
            {pad(days)} days · {pad(hours)}h : {pad(mins)}m : {pad(secs)}s
          </span>
        </div>

        {/* Oversized Outlined Text that fills with neon on hover */}
        <a
          href="#circle-email"
          className="cta-outlined-trigger inline-block mb-10 focus-visible:outline-none"
        >
          <h2 className="cta-outlined-text font-serif-display font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[0.92] tracking-tight uppercase select-none">
            JOIN THE CIRCLE
          </h2>
        </a>

        <p className="text-sm sm:text-base text-[#9a8bb8] max-w-lg mb-10">
          Receive 48-hour private access to numbered high-jewellery editions, atelier fittings, and
          unlisted evening carry releases.
        </p>

        {/* Email Invitation Form */}
        {submittedCode ? (
          <div
            role="status"
            className="flex flex-col sm:flex-row items-center gap-3 px-6 py-4 border bg-[#120822] text-left"
            style={{
              borderColor: 'var(--glow)',
              boxShadow: '0 0 28px rgba(var(--glow-rgb), 0.25)',
            }}
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--glow)' }} />
            <div className="text-sm text-[#f3eeff]">
              Private dossier registered. Archive Invitation{' '}
              <span className="font-mono-tabular text-[#f5e6c8]">{submittedCode}</span> will unlock
              early viewing access.
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="w-full max-w-lg">
            <div className="flex flex-col sm:flex-row gap-3">
              <label htmlFor="circle-email" className="sr-only">
                Email address for private circle access
              </label>
              <input
                id="circle-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your private email"
                className="flex-1 px-5 py-4 bg-[#0d0718] border border-[#5a1fd1]/50 text-[#f3eeff] placeholder:text-[#9a8bb8]/60 text-sm focus:outline-none focus:border-[var(--glow)] transition-colors"
              />
              <button
                type="submit"
                className="px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold text-[#07040d] flex items-center justify-center gap-2 transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
                style={{
                  backgroundColor: 'var(--glow)',
                  boxShadow: '0 0 24px rgba(var(--glow-rgb), 0.4)',
                }}
              >
                <span>Request Access</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {error && (
              <p role="alert" className="text-xs text-[#e040ff] mt-3 text-left">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
