import type { Metadata } from "next";
import {
  FiCheck,
  FiClock,
  FiExternalLink,
  FiFileText,
  FiLock,
  FiMail,
  FiPhone,
  FiShield,
} from "react-icons/fi";

const CLICKUP_FORM_URL =
  "https://forms.clickup.com/8405044/f/80g1m-154658/NUUD3MZSQHLWJ7BNN0";

const REQUIRED_DOCUMENTS = [
  {
    title: "Identity Documents",
    detail: "Valid passport, biometric residence permit, or photo ID.",
  },
  {
    title: "National Insurance (NIN)",
    detail: "Official NI number letter, payslip, or HMRC document.",
  },
  {
    title: "Proof of Address",
    detail: "Recent utility bill, bank statement, or council tax letter.",
  },
  {
    title: "Role-Specific & Right to Work",
    detail:
      "Driver/CSCS/construction cards if applicable, plus Right to Work share code or visa for non-UK nationals.",
  },
];

export const metadata: Metadata = {
  title: "Worker Registration | SAPs.Pro UK",
  description:
    "Complete and submit your worker registration and compliance documents securely through the SAPs.Pro onboarding portal.",
};

export default function WorkersPage() {
  return (
    <div className="overflow-hidden bg-slate-50">
      {/* Compact Hero */}
      <section className="relative bg-[#0c120f] py-6 text-white sm:py-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(245,158,11,0.18),transparent_36%),linear-gradient(135deg,#0a100d,#16231d)]" />
        <div className="relative z-10 mx-auto flex max-w-[94rem] flex-col gap-4 px-4 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 xl:px-16">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-amber-400" />
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-amber-400">
                Worker Onboarding
              </p>
            </div>
            <h1 className="mt-1.5 text-2xl font-semibold leading-tight tracking-[-0.03em] sm:text-3xl">
              Worker Registration
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              Submit your onboarding and compliance documents securely below.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200">
              <FiLock className="text-amber-400" size={12} />
              Encrypted
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200">
              <FiShield className="text-amber-400" size={12} />
              HMRC Ready
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] text-slate-200">
              <FiClock className="text-amber-400" size={12} />
              ~3 Mins
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-[94rem] px-4 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid items-start gap-8 lg:grid-cols-[380px_1fr] xl:gap-12">
            {/* Left Sidebar: Checklist & Support */}
            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                    <FiFileText size={18} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-slate-950">
                      Before You Start
                    </h2>
                    <p className="text-xs text-slate-500">
                      Have these documents ready to upload
                    </p>
                  </div>
                </div>

                <ul className="mt-6 space-y-4">
                  {REQUIRED_DOCUMENTS.map((item) => (
                    <li key={item.title} className="flex items-start gap-3">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                        <FiCheck size={12} />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                          {item.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compliance Strip */}
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#0c120f] p-4 text-white">
                <div className="flex items-center gap-2 font-mono text-[11px] text-amber-400">
                  <FiShield size={14} className="shrink-0" />
                  <span>100% HMRC Compliant</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                  <FiCheck size={14} className="shrink-0 text-amber-400" />
                  <span>UK Registered</span>
                </div>
              </div>

              {/* Help Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="h-1 w-10 bg-amber-400" />
                <h3 className="mt-3 text-base font-bold text-slate-950">
                  Need Assistance?
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  If you have questions about required documents or experience
                  issues uploading files, contact our team directly.
                </p>

                <div className="mt-4 space-y-2.5">
                  <a
                    href="tel:+447436343619"
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-800 transition-colors hover:text-amber-600"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                      <FiPhone size={14} />
                    </span>
                    <span>+44 743 6343 619</span>
                  </a>
                  <a
                    href="mailto:ask@saps.pro"
                    className="flex items-center gap-2.5 text-sm font-medium text-amber-600 transition-colors hover:underline"
                  >
                    <span className="flex size-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                      <FiMail size={14} />
                    </span>
                    <span>ask@saps.pro</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Right Column: Embedded ClickUp Form */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <span className="size-2.5 rounded-full bg-emerald-500" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Secure Registration Form
                  </span>
                </div>

                <a
                  href={CLICKUP_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 transition-colors hover:text-amber-600"
                >
                  <span>Open in new tab</span>
                  <FiExternalLink size={13} />
                </a>
              </div>

              <iframe
                src={CLICKUP_FORM_URL}
                title="SAPs.Pro Worker Registration Form"
                className="h-[860px] min-h-[760px] w-full border-0 sm:h-[940px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
