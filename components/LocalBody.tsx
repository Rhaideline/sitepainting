import Link from "next/link";
import type { LocalSection, LocalLink } from "@/lib/local/types";

/* Renders a researched city page. Section order and type come from the data. */

const H3 = "text-xl font-bold text-gray-900";
const P = "text-base leading-relaxed text-gray-600";

function SectionContent({ section }: { section: LocalSection }) {
  switch (section.kind) {
    case "prose":
      return (
        <div className="mt-5 space-y-5">
          {section.paragraphs.map((p, i) => (
            <p key={i} className="text-lg leading-relaxed text-gray-600">{p}</p>
          ))}
        </div>
      );
    case "cards":
    case "seasons":
      return (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {section.items.map((it) => (
            <li key={it.title} className="rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <h3 className={H3}>{it.title}</h3>
              <p className={`mt-3 ${P}`}>{it.text}</p>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          {section.steps.map((s, i) => (
            <li key={s.title} className="flex gap-5 py-6">
              <span aria-hidden className="text-2xl font-black text-emerald-600">{i + 1}</span>
              <div>
                <h3 className={H3}>{s.title}</h3>
                <p className={`mt-2 ${P}`}>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "compare":
      return (
        <div className="mt-8 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-left text-sm text-gray-700">
            <thead>
              <tr>
                {section.columns.map((c) => (
                  <th key={c} scope="col" className="border-b-2 border-emerald-600 px-3 py-3 text-gray-900">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, r) => (
                <tr key={r} className="border-b border-gray-200">
                  {row.map((cell, c) => (
                    <td key={c} className={`px-3 py-3 align-top leading-relaxed ${c === 0 ? "font-semibold text-gray-900" : ""}`}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "checklist":
      return (
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {section.items.map((it) => (
            <li key={it} className="flex gap-3">
              <span aria-hidden className="text-emerald-600">✓</span>
              <p className={P}>{it}</p>
            </li>
          ))}
        </ul>
      );
    case "permit":
      return (
        <div className="mt-8 rounded-r-2xl border-l-4 border-emerald-600 bg-gray-50 p-6">
          <h3 className={H3}>{section.permit.authority}</h3>
          <ul className="mt-4 space-y-3">
            {section.permit.rules.map((r) => (
              <li key={r} className={P}>{r}</li>
            ))}
          </ul>
          <a
            href={section.permit.sourceUrl}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="mt-5 inline-block font-medium text-emerald-700 underline"
          >
            Source: {section.permit.sourceLabel}
          </a>
        </div>
      );
  }
}

export function LocalSections({ sections }: { sections: LocalSection[] }) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.heading} className="mb-12">
          <h2 className="text-3xl font-black text-gray-900">{section.heading}</h2>
          {"intro" in section && section.intro && (
            <p className="mt-5 text-lg leading-relaxed text-gray-600">{section.intro}</p>
          )}
          <SectionContent section={section} />
        </section>
      ))}
    </>
  );
}

export function LocalFaqs({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <section className="mb-12">
      <h2 className="text-3xl font-black text-gray-900 mb-6">Questions homeowners ask</h2>
      <div className="space-y-3">
        {faqs.map((f) => (
          <details key={f.q} className="bg-gray-50 rounded-xl border border-gray-100">
            <summary className="font-semibold text-gray-900 cursor-pointer p-4 hover:bg-gray-100 rounded-xl">{f.q}</summary>
            <p className="px-4 pb-4 text-gray-600">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function LocalLinks({ links }: { links: LocalLink[] }) {
  return (
    <section className="mb-12">
      <ul className="grid gap-4 sm:grid-cols-2">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="block h-full rounded-2xl border border-gray-200 bg-white p-5 transition-colors hover:border-emerald-500">
              <span className="text-lg font-bold text-gray-900">{l.label}</span>
              {l.note && <span className="mt-2 block text-sm leading-relaxed text-gray-600">{l.note}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
