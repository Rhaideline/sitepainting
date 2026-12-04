import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { cities, services, getCityBySlug, getNearbyCities } from "@/lib/data";
import { getLocalHub } from "@/lib/local";
import { LocalSections, LocalFaqs, LocalLinks } from "@/components/LocalBody";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = getCityBySlug(params.city);
  const local = getLocalHub(params.city);
  if (!city || !local) return { robots: { index: false } };
  return {
    title: { absolute: local.title },
    description: local.description,
    alternates: { canonical: `https://masspainter.pro/${city.slug}` },
    openGraph: { title: local.title, description: local.description, url: `https://masspainter.pro/${city.slug}`, type: "website" },
  };
}

export default function CityHubPage({ params }: { params: { city: string } }) {
  const city = getCityBySlug(params.city);
  if (!city) notFound();
  const local = getLocalHub(city.slug);
  // Cities not rewritten yet send visitors to the first service page instead of a thin duplicate hub.
  if (!local) redirect(`/${city.slug}/interior-painting`);
  const nearby = getNearbyCities(city.slug, 8);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: local.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://masspainter.pro" },
          { "@type": "ListItem", position: 2, name: `${city.name}, MA`, item: `https://masspainter.pro/${city.slug}` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Header currentPage="services" />
      <section className="bg-[#1C1F2E]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <p className="text-emerald-400 text-sm font-medium mb-4">{city.county} County, Massachusetts</p>
          <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">{local.h1}</h1>
          <p className="text-xl text-gray-300 leading-relaxed">{local.lede}</p>
        </div>
      </section>
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-10 space-y-5">
          {local.intro.map((p, i) => (
            <p key={i} className="text-lg text-gray-600 leading-relaxed">{p}</p>
          ))}
        </div>
        <section className="mb-12">
          <div className="grid sm:grid-cols-2 gap-4">
            {services.map((s) => (
              <Link key={s.slug} href={`/${city.slug}/${s.slug}`} className="block rounded-2xl border border-gray-200 p-6 hover:border-emerald-500 transition-colors">
                <h2 className="text-xl font-bold text-gray-900">{s.name} in {city.name}</h2>
                <span className="mt-2 inline-block text-emerald-700 font-medium">See details →</span>
              </Link>
            ))}
          </div>
        </section>
        <LocalSections sections={local.sections} />
        <LocalFaqs faqs={local.faqs} />
        <LocalLinks links={local.links} />
        {nearby.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-black text-gray-900 mb-4">Nearby towns we paint in</h2>
            <ul className="flex flex-wrap gap-3">
              {nearby.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${c.slug}`} className="inline-block rounded-full bg-gray-100 px-4 py-2 text-gray-700 hover:bg-emerald-50">{c.name}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
