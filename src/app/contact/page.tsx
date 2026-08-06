export default function ContactPage() {
    return (
      <div className="max-w-md mx-auto bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8 my-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">Get in touch</h1>
          <p className="text-sm text-slate-500 mt-1">Fill out the placeholder fields below to simulate a connection.</p>
        </div>
  
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Full Name</label>
            <input type="text" placeholder="John Doe" disabled className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-400 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Email Address</label>
            <input type="email" placeholder="john@example.com" disabled className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-400 cursor-not-allowed" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">Message</label>
            <textarea rows={4} placeholder="Your content placeholder..." disabled className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-400 cursor-not-allowed resize-none"></textarea>
          </div>
          <button disabled className="w-full bg-slate-200 text-slate-400 font-medium text-sm py-2.5 px-4 rounded-lg cursor-not-allowed transition">
            Submit Message
          </button>
        </div>
      </div>
    );
  }
  