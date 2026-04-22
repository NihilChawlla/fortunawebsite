import { MessageCircle } from 'lucide-react';

export default function FortunaVenturesWebsite() {
  const services = {
    title: 'Trade Finance',
    subServices: [
      'Anchor Led Supplier Finance',
      'Purchase Invoice Discounting',
      'Sales Invoice Discounting',
      'Import / Export Finance',
      'Reverse Factoring',
      'Inventory Finance / Channel Finance',
    ],
  };

  const transactions = [
    'A Leading Pharma Company Based in Mumbai – Raised INR 100+ Crore',
    'Mumbai-based Leading Fruit Exporter – Raised INR 50+ Cr',
    'Mumbai-based Leading Importer (INR 1,000 Cr Turnover) – Raised INR 30+ Cr',
    'UP-based Rice Manufacturing Company (INR 2,000 Cr Turnover) – Raised INR 100+ Cr',
    'Delhi-based Dairy Company – Raised INR 50+ Cr',
    'Mumbai-based Manpower Services Company – Raised INR 20+ Cr',
    'Rajasthan-based Starch Manufacturing Company – Raised INR 20+ Cr',
    'Bhopal-based Leading Infrastructure Company – Raised INR 200+ Cr',
    'Delhi-based Edible Oil Manufacturing Company – Raised INR 50+ Cr',
  ];

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#f2fffb] via-[#e6faf4] to-[#d7f5ec] text-slate-700 overflow-x-hidden">
      <header className="sticky top-0 z-50 bg-gradient-to-r from-[#fffdf8] via-[#faf7f1] to-[#f5efe3] backdrop-blur border-b border-[#efe5d0] shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img 
              src="/mnt/data/6b72e6a3-eb6e-4a43-ac96-b2792d36ddca.png" 
              alt="Fortuna Ventures Logo" 
              className="h-20 w-auto object-contain"
            />
          </div>

          <nav className="hidden md:flex gap-20 text-xl font-semibold">
            <a href="#services" className="bg-gradient-to-r from-[#34d399] via-[#14b8a6] to-[#0284c7] bg-clip-text text-transparent hover:opacity-80 transition">Services</a>
            <a href="#about" className="bg-gradient-to-r from-[#34d399] via-[#14b8a6] to-[#0284c7] bg-clip-text text-transparent hover:opacity-80 transition">About</a>
            <a href="#trackrecord" className="bg-gradient-to-r from-[#34d399] via-[#14b8a6] to-[#0284c7] bg-clip-text text-transparent hover:opacity-80 transition">Track Record</a>
            
          </nav>

          <a href="#contact" className="px-5 py-2 rounded-2xl bg-gradient-to-r from-[#f97316] via-[#fb923c] to-[#f59e0b] text-white shadow-lg">
            Contact Us
          </a>
        </div>
      </header>

      <main>
        <section className="w-full max-w-7xl mx-auto px-6 pt-10 pb-24">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-3">
              <span className="text-slate-700">Welcome to </span>
              <span className="bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] bg-clip-text text-transparent">Fortuna Ventures</span>
            </h1>
            <p className="text-2xl md:text-4xl font-medium bg-gradient-to-r from-[#34d399] via-[#14b8a6] to-[#0284c7] bg-clip-text text-transparent">Your Most Trusted and Proven Advisor for Working Capital Solutions.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>            <h2 className="text-5xl font-bold leading-tight mb-6">
              Helping Businesses <span className="bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] bg-clip-text text-transparent">Raise Smart Capital</span> & Build Enduring Value
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Fortuna Ventures partners with growth-stage and established businesses to structure debt efficiently,
              improve credit positioning, and optimize financing costs.
            </p>
            <div className="flex gap-4">
              <a href="#services" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#f97316] via-[#fb923c] to-[#f59e0b] text-white shadow-lg">Explore Services</a>
              <a href="#trackrecord" className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#0284c7] text-white shadow-lg">Our Track Record</a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              ['30+ Years', 'Team Lending Expertise'],
              ['INR 5,000+ Cr', 'Debt Facilitated'],
              ['100+', 'Corporate Clients Served'],
              ['100%', 'Focused on Structured Debt'],
            ].map(([num, label], index) => (
              <div key={num} className="p-6 rounded-3xl shadow-lg border border-[#efe5d0] bg-gradient-to-br from-white via-[#fdfaf4] to-[#f8f1e6] flex flex-col items-center justify-center text-center min-h-[200px]">
                <div className={`text-3xl font-bold bg-gradient-to-r ${[
  'from-[#059669] via-[#10b981] to-[#06b6d4]',
  'from-[#0284c7] via-[#06b6d4] to-[#38bdf8]',
  'from-[#7c3aed] via-[#a855f7] to-[#c084fc]',
  'from-[#ea580c] via-[#f59e0b] to-[#facc15]'
][index % 4]} bg-clip-text text-transparent`}>{num}</div>
                <div className="text-slate-600 mt-3 text-center">{label}</div>
              </div>
            ))}          </div>
        </div>
      </section>

        <section id="trackrecord" className="w-full relative overflow-hidden bg-gradient-to-br from-[#d1fae5] via-[#67e8f9] to-[#0284c7] text-slate-700 py-24">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-10 left-10 w-72 h-72 bg-white/60 rounded-full blur-3xl" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-300/70 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-14 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/25 shadow-2xl py-6 px-5 max-w-3xl mx-auto">
              <p className="text-[#059669] font-semibold uppercase tracking-[0.25em] mb-3">Our Track Record</p>
              <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#0284c7] bg-clip-text text-transparent">Selected Transactions</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {transactions.map((item, idx) => {
                const parts = item.split(' – Raised ');
                const company = parts[0];
                const amount = parts[1] || '';
                return (
                  <div key={item} className={`rounded-[2.25rem] border border-[#e8dcc6] shadow-md hover:shadow-lg transition p-6 bg-gradient-to-br ${[
  'from-[#fffdf8] via-[#faf7f1] to-[#f5efe3]',
  'from-[#f0fdfa] via-[#ecfeff] to-[#e0f2fe]',
  'from-[#fefce8] via-[#fffbeb] to-[#fef3c7]',
  'from-[#fdf4ff] via-[#faf5ff] to-[#f3e8ff]',
  'from-[#fef2f2] via-[#fff1f2] to-[#ffe4e6]',
  'from-[#eff6ff] via-[#eef2ff] to-[#e0e7ff]'
][idx % 6]}`}>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 bg-[#edf8f4] flex items-center justify-center text-[#059669] text-lg font-bold">↗</div>
                      <span className="text-xs uppercase tracking-[0.15em] bg-[#f4efe4] text-slate-500 px-3 py-1 rounded-md border border-[#e8dcc6]">Debt Financing</span>
                    </div>
                    <p className="text-lg font-semibold text-slate-600 leading-7 mb-6 text-center">{company}</p>
                    <div className="border-t border-[#e5e7eb] pt-5 text-center">
                      <p className={`text-3xl font-bold bg-gradient-to-r ${[
  'from-[#059669] via-[#10b981] to-[#06b6d4]',
  'from-[#0284c7] via-[#06b6d4] to-[#38bdf8]',
  'from-[#7c3aed] via-[#a855f7] to-[#c084fc]',
  'from-[#ea580c] via-[#f59e0b] to-[#facc15]',
  'from-[#db2777] via-[#ec4899] to-[#f9a8d4]',
  'from-[#0f766e] via-[#14b8a6] to-[#67e8f9]'
][idx % 6]} bg-clip-text text-transparent`}>{amount}</p>
                      <p className="text-xs uppercase tracking-[0.18em] text-slate-400 mt-1">Raised</p>
                    </div>
                  </div>
                );
              })}

              <div className="md:col-span-3 flex justify-center py-4">
                <div className="inline-flex items-center justify-center px-10 py-5 rounded-2xl bg-gradient-to-br from-[#fffdf8] via-[#faf7f1] to-[#f5efe3] border border-[#e8dcc6] shadow-md">
                  <h3 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#0284c7] bg-clip-text text-transparent">And 100s Many More...</h3>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="w-full relative overflow-hidden py-24 bg-gradient-to-br from-[#fffdf8] via-[#faf7f1] to-[#f5efe3] text-slate-700">
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-12">
              <p className="font-semibold uppercase tracking-[0.25em] mb-3 text-[#059669]">Who We Are</p>
              <h3 className="text-4xl md:text-5xl font-bold mb-4"><span className="bg-gradient-to-r from-[#059669] via-[#10b981] to-[#34d399] bg-clip-text text-transparent">About </span><span className="bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#0284c7] bg-clip-text text-transparent">Fortuna Ventures</span></h3>
            </div>
            <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-br from-white via-[#fdfaf4] to-[#f8f1e6] border border-[#efe5d0] p-10 shadow-xl">
              <p className="text-lg text-slate-800 leading-8">
                Like our name suggests, Fortuna Ventures is committed to building fortunes for its clients.
                We begin by helping businesses raise best-in-market low-cost unsecured debt, and then work
                alongside them to strategically reduce utilization, improve credit ratings, unlock larger
                debt limits at lower costs, and continue this cycle of financial strengthening and growth.
                <br /><br />
                We strongly believe in partnering only with businesses that have genuine financing needs and
                in supporting them through challenging phases with structured, practical advisory.
                <br /><br />
                Backed by 30+ years of lending expertise, we have successfully facilitated over INR 5,000+ Crore in debt funding across 100+ mid-sized corporates.
              </p>
            </div>
          </div>
        </section>

        <section id="services" className="w-full relative overflow-hidden bg-gradient-to-br from-[#f4fffb] via-[#e8faf5] to-[#d8f3ea] py-24">
          <div className="relative max-w-7xl mx-auto px-6">
            <div className="text-center mb-14">
              <p className="text-[#059669] font-semibold uppercase tracking-[0.25em] mb-3">What We Offer</p>
              <h3 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-[#38bdf8] via-[#06b6d4] to-[#0284c7] bg-clip-text text-transparent">Our Services</h3>
            </div>
            <div className="max-w-7xl mx-auto relative mt-8">
              <div className="absolute left-1/2 -translate-x-1/2 -top-6 bg-gradient-to-r from-[#fffdf8] via-[#faf7f1] to-[#f5efe3] px-8 py-3 rounded-md shadow-sm border border-[#efe5d0] z-10">
                <p className="text-[#06b6d4] text-sm font-semibold uppercase tracking-[0.35em]">Our Expertise</p>
              </div>

              <div className="grid lg:grid-cols-[260px_1fr] bg-[#edf8f4] border border-[#d8eee6] shadow-xl overflow-hidden">
                <div className="bg-gradient-to-br from-[#fffdf8] via-[#faf6ee] to-[#f5efe3] px-8 py-10 flex items-center justify-center border-r border-[#efe5d0]">
                  <h4 className="text-5xl font-bold text-center leading-tight">
                    <span className="bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] bg-clip-text text-transparent">Supply Chain</span>
                    <br />
                    <span className="text-[#06b6d4]">Finance</span>
                  </h4>
                </div>

                <div className="px-10 py-10 grid md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-8">
                  {services.subServices.map((sub, idx) => (
                    <div key={sub} className="flex items-start gap-4 group">
                      <div className={`mt-2 w-4 h-4 rounded-full shadow-md group-hover:scale-110 transition bg-gradient-to-r ${[
                        'from-[#059669] to-[#06b6d4]',
                        'from-[#0284c7] to-[#38bdf8]',
                        'from-[#7c3aed] to-[#c084fc]',
                        'from-[#ea580c] to-[#facc15]',
                        'from-[#db2777] to-[#f9a8d4]',
                        'from-[#0f766e] to-[#67e8f9]'
                      ][idx % 6]}`} />
                      <span className={`font-medium text-lg leading-8 bg-gradient-to-r ${[
                        'from-[#059669] to-[#06b6d4]',
                        'from-[#0284c7] to-[#38bdf8]',
                        'from-[#7c3aed] to-[#c084fc]',
                        'from-[#ea580c] to-[#facc15]',
                        'from-[#db2777] to-[#f9a8d4]',
                        'from-[#0f766e] to-[#67e8f9]'
                      ][idx % 6]} bg-clip-text text-transparent`}>{sub}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="w-full py-20 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <div>
              <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-[#059669] via-[#10b981] to-[#06b6d4] bg-clip-text text-transparent">Let’s Build Timeless Fortunes Together</h3>
              <p className="text-slate-600 mb-8">Speak with our team to explore tailored debt solutions for your business.</p>
              <div className="space-y-3 text-slate-700">
                <p className="font-semibold">Contact: Mr. Vihaan Bhatia</p>
                <p>Phone: 9911719473</p>
                <p>Email: ceo@myfortuna.in</p>
              </div>
            </div>
            <form className="bg-gradient-to-br from-white via-[#fdfaf4] to-[#f8f1e6] rounded-3xl shadow-xl border border-[#efe5d0] p-8 space-y-4">
              <input placeholder="Your Name" className="w-full border border-[#efe5d0] bg-white/80 rounded-xl px-4 py-3" />
              <input placeholder="Company Name" className="w-full border border-[#efe5d0] bg-white/80 rounded-xl px-4 py-3" />
              <input placeholder="Phone Number" className="w-full border border-[#efe5d0] bg-white/80 rounded-xl px-4 py-3" />
              <textarea placeholder="Funding Requirement" rows={4} className="w-full border border-[#efe5d0] bg-white/80 rounded-xl px-4 py-3" />
              <button className="w-full bg-gradient-to-r from-[#34d399] via-[#14b8a6] to-[#0284c7] text-white py-3 rounded-xl font-semibold shadow-lg">Submit Inquiry</button>
            </form>
          </div>
        </section>
      </main>

      <a href="https://wa.me/919911719473" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition">
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
