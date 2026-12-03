import { Briefcase, Check } from "lucide-react";

function Brand() {
  return (
    <div className="flex items-center gap-2 relative z-10">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white text-[#477B5D]">
        <Briefcase size={18} />
      </span>
      <span className="text-lg font-semibold">Job Tracker</span>
    </div>
  );
}

function CheckItem({ text }) {
  return (
    <li className="flex items-center gap-3">
      <Check size={20} className="shrink-0 text-[#D5E5D8]" />
      <span>{text}</span>
    </li>
  );
}

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <aside className="relative overflow-hidden hidden lg:flex flex-col justify-between bg-[#477B5D] text-white px-14 py-12">
        <div className="absolute -top-24 -right-20 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -bottom-32 -left-20 w-96 h-96 rounded-full bg-[#EAF1EA]/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-16 w-64 h-64 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute bottom-20 right-20 w-40 h-40 rounded-full bg-white/5 blur-2xl pointer-events-none" />

        <Brand />

        <div className="relative z-10">
          <h2 className="text-3xl font-semibold leading-snug max-w-sm">
            Keep track of every job you apply for.
          </h2>

          <p className="mt-4 text-[#EAF1EA] max-w-sm">
            Note down the company, the role and the date. See which applications
            are waiting for a reply.
          </p>

          <ul className="mt-8 space-y-3 text-[#F3F7F2] max-w-sm">
            <CheckItem text="Save applications in one place" />
            <CheckItem text="Track application status" />
            <CheckItem text="Never miss a follow-up" />
          </ul>
        </div>

        <div />
      </aside>

      <main className="flex items-center justify-center px-6 py-12 bg-[#F8FAF7]">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#477B5D] text-white">
                <Briefcase size={18} />
              </span>

              <span className="text-lg font-semibold text-[#353833]">
                Job Tracker
              </span>
            </div>
          </div>

          <h1 className="text-2xl font-semibold text-[#353833]">{title}</h1>

          <p className="mt-1 mb-6 text-[#737873]">{subtitle}</p>

          {children}
        </div>
      </main>
    </div>
  );
}
