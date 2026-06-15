export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Cloud Tools
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
          Cloud Outage<br />
          <span className="text-[#58a6ff]">Profit Calculator</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Instantly calculate SLA credits and business impact compensation during AWS, GCP, and Azure outages. Generate ready-to-submit compensation claims in seconds.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Get Started — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">For DevOps teams, CTOs &amp; cloud cost consultants.</p>
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { icon: "⚡", title: "SLA Credit Engine", desc: "Automatic credit calculations for AWS, GCP, and Azure SLA tiers." },
            { icon: "📊", title: "Business Impact Report", desc: "Quantify revenue loss, engineering hours, and customer churn from outages." },
            { icon: "📄", title: "Claim Generator", desc: "Export professional compensation claim documents ready to send to your provider." }
          ].map((f) => (
            <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <div className="font-semibold text-white mb-1">{f.title}</div>
              <div className="text-sm text-[#8b949e]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-16">
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$29<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to recover cloud costs.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "AWS, GCP & Azure SLA database",
              "Unlimited outage calculations",
              "Business impact reports",
              "Compensation claim PDF export",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors text-center"
          >
            Start Calculating
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-5">
          {[
            {
              q: "Which cloud providers are supported?",
              a: "We support AWS, Google Cloud Platform, and Microsoft Azure with up-to-date SLA tiers for compute, storage, databases, and networking services."
            },
            {
              q: "How accurate are the SLA credit calculations?",
              a: "Calculations are based on each provider's published SLA documentation. We update the database whenever providers revise their terms so you always get accurate figures."
            },
            {
              q: "Can I export the compensation claim?",
              a: "Yes. Pro subscribers can export a professional PDF claim document formatted for submission directly to AWS, GCP, or Azure support."
            }
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-sm text-[#8b949e]">{item.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#484f58] pb-8">
        &copy; {new Date().getFullYear()} Cloud Outage Profit Calculator. All rights reserved.
      </footer>
    </main>
  );
}
