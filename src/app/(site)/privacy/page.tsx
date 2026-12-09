import type { Metadata } from "next";
import { PRIVACY_HTML, PRIVACY_TOC } from "@/lib/privacy-content";

export const metadata: Metadata = {
  title: "Privacy Policy | Julie Morgan Books",
  description:
    "Julie Morgan Books Privacy Policy, Consumer Data Protection and Digital Marketing Privacy Statement. Last updated December 8, 2026.",
};

export default function PrivacyPage() {
  return (
    <div className="px-6 pb-8 pt-28 md:pt-40">
      <div className="mx-auto max-w-4xl">
        <details className="mb-10 rounded-2xl border border-white/10 bg-white/[0.03] p-5 [&_summary]:cursor-pointer">
          <summary className="font-semibold text-white">Contents (33 sections)</summary>
          <ol className="mt-4 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
            {PRIVACY_TOC.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-slate-400 transition-colors hover:text-white">
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </details>

        {/* Policy text is static, generated from the approved Word document */}
        <article
          className="policy-content"
          dangerouslySetInnerHTML={{ __html: PRIVACY_HTML }}
        />
      </div>
    </div>
  );
}
