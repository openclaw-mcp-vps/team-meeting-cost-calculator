export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          For Engineering Managers &amp; Startup Founders
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Calculate the Real Cost<br />of Your Meetings
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Connect your Google or Outlook calendar and payroll data to see the exact dollar cost of every meeting — then cut the waste.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg hover:bg-[#79b8ff] transition-colors text-base"
        >
          Start Saving — $12/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No credit card required to try.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
            <div className="text-2xl font-bold text-[#58a6ff]">$18,400</div>
            <div className="text-[#8b949e] text-sm mt-1">avg. annual meeting waste per engineer</div>
          </div>
          <div className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
            <div className="text-2xl font-bold text-[#58a6ff]">31%</div>
            <div className="text-[#8b949e] text-sm mt-1">of meetings are unnecessary</div>
          </div>
          <div className="bg-[#161b22] rounded-xl p-5 border border-[#30363d]">
            <div className="text-2xl font-bold text-[#58a6ff]">2.4h</div>
            <div className="text-[#8b949e] text-sm mt-1">saved per engineer per week</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 max-w-sm mx-auto text-center shadow-lg shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wider mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Google & Outlook calendar sync",
              "Payroll data import (CSV or manual)",
              "Real-time meeting cost dashboard",
              "Per-meeting cost breakdown",
              "Optimization suggestions & reports",
              "Up to 50 team members",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-semibold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors text-center"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does the calendar integration work?",
              a: "Connect your Google or Outlook calendar via OAuth. We read meeting attendees and durations, then cross-reference with your payroll data to calculate cost per meeting automatically."
            },
            {
              q: "Is my payroll data secure?",
              a: "Yes. Payroll data is encrypted at rest and in transit. We never share it with third parties. You can also enter salary ranges manually instead of exact figures."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Absolutely. Cancel with one click from your account dashboard. You keep access until the end of your billing period with no questions asked."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        &copy; {new Date().getFullYear()} MeetingCost. All rights reserved.
      </footer>
    </main>
  );
}
