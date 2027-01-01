import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, FileCheck, ClipboardCheck, Home, CalendarCheck, FileText, Users } from 'lucide-react'
import PageHero from '@/components/corporate/PageHero'
import FadeIn from '@/components/FadeIn'
import GoldRuleAnimated from '@/components/ui/GoldRuleAnimated'
import CTASection from '@/components/ui/CTASection'
import FAQAccordion, { FAQ } from '@/components/sections/FAQAccordion'

const BASE_URL = 'https://www.collabedgesolutions.com.au'
const PAGE_PATH = '/ndis-compliance-wyndham'

const suburbs = [
  'Werribee',
  'Point Cook',
  'Tarneit',
  'Truganina',
  'Hoppers Crossing',
  'Wyndham Vale',
  'Manor Lakes',
  'Williams Landing',
]

const services = [
  {
    icon: FileCheck,
    title: 'NDIS Registration Ready',
    price: 'Verification from $1,950 plus GST. Certification from $3,650 plus GST.',
    body: 'The full documentation set for your audit path, built from our ready made packs around the NDIS Practice Standards and tailored to your organisation. One price covers every registration group on your path. The auditor fee is separate.',
    href: '/services/ndis-compliance-audit',
    linkLabel: 'NDIS Compliance and Audit',
  },
  {
    icon: ClipboardCheck,
    title: 'Audit Preparation',
    price: 'From $2,900 plus GST.',
    body: 'For renewal, mid term and certification audits. We start 6 to 8 weeks before your audit date, close the gaps and prepare your team. The auditor fee is separate.',
    href: '/services/ndis-compliance-audit',
    linkLabel: 'NDIS Compliance and Audit',
  },
  {
    icon: Home,
    title: 'SIL registration',
    price: 'From $1,950 plus GST for one house up to a lodged application.',
    body: 'Supported independent living policies, accommodation risk, roster guidance and property safety documents, with optional support through your audit stages quoted to your needs.',
    href: '/services/ndis-compliance-audit/sil-registration',
    linkLabel: 'SIL Registration',
  },
  {
    icon: CalendarCheck,
    title: 'Managed Services',
    price: 'From $1,000 plus GST a month for 10 hours.',
    body: 'Ongoing NDIS compliance and operations support, with monthly documentation monitoring, document governance and compliance health checks, so you stay audit ready all year.',
    href: '/services/managed-services',
    linkLabel: 'Managed Services',
  },
  {
    icon: FileText,
    title: 'Case notes and incident reports',
    price: 'An add on to Managed Services.',
    body: 'Drafting with safety and confidentiality at the heart. MedPrivacy de-identification removes identifying details before information goes into an AI tool, and a person reviews every draft.',
    href: '/services/managed-services',
    linkLabel: 'Managed Services',
  },
  {
    icon: Users,
    title: 'Micro providers',
    price: '$70 to $100 an hour plus GST.',
    body: 'Time and materials for micro providers, scoped to what you need. We agree the scope with you before we start.',
    href: '/services/ndis-compliance-audit',
    linkLabel: 'NDIS Compliance and Audit',
  },
]

const faqs: FAQ[] = [
  {
    q: 'Do you only work with NDIS providers in Wyndham?',
    a: 'No. We are based in Wyndham and we are starting with local providers, but we work with NDIS providers across Melbourne, Geelong and the rest of Australia, with most engagements delivered remotely using the Microsoft 365 or Google Workspace tools you already have.',
  },
  {
    q: 'Can we meet in person?',
    a: 'Yes. Because we are based in Wyndham, we can meet providers in Werribee, Point Cook, Tarneit, Truganina, Hoppers Crossing and nearby suburbs in person when it helps. Most of the work itself is delivered remotely.',
  },
  {
    q: 'How much does NDIS registration support cost?',
    a: 'Registration Ready starts from $1,950 plus GST for a verification audit path and from $3,650 plus GST for a certification audit path. The fee of your approved quality auditor is separate and billed by the auditor. We confirm your audit path and scope in a free 30 minute conversation.',
  },
  {
    q: 'Can you guarantee my registration will be approved?',
    a: 'No. No consultant can guarantee approval. An approved quality auditor assesses your organisation, and the NDIS Commission decides whether to register you. What we do is get you audit ready, with your policies, registers and evidence in place and your team prepared.',
  },
]

export const metadata: Metadata = {
  title: 'NDIS Compliance and Registration Support in Wyndham | CollabEdge',
  description:
    'NDIS registration, audit preparation, SIL and Managed Services for providers in Wyndham, including Werribee, Point Cook, Tarneit and Truganina. Based locally. Free 30 minute conversation.',
  alternates: { canonical: PAGE_PATH },
  openGraph: {
    title: 'NDIS Compliance and Registration Support in Wyndham | CollabEdge Solutions',
    description:
      'NDIS registration, audit preparation, SIL and Managed Services for providers in the City of Wyndham, from a Wyndham based business led by an active NDIS Support Coordinator.',
    url: `${BASE_URL}${PAGE_PATH}`,
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    type: 'website',
  },
}

const localSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  '@id': `${BASE_URL}/#organization`,
  name: 'CollabEdge Solutions',
  url: BASE_URL,
  telephone: '+61426464442',
  email: 'info@collabedgesolutions.com.au',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Wyndham',
    addressRegion: 'VIC',
    addressCountry: 'AU',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'City of Wyndham, Victoria' },
    ...suburbs.map((name) => ({ '@type': 'City', name: `${name}, Victoria` })),
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'NDIS provider services in Wyndham',
    itemListElement: [
      { name: 'NDIS Registration Ready (verification)', price: '1950' },
      { name: 'NDIS Registration Ready (certification)', price: '3650' },
      { name: 'Audit Preparation', price: '2900' },
      { name: 'SIL registration', price: '1950' },
      { name: 'Managed Services', price: '1000' },
    ].map((offer) => ({
      '@type': 'Offer',
      price: offer.price,
      priceCurrency: 'AUD',
      itemOffered: { '@type': 'Service', name: offer.name },
    })),
  },
}

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'NDIS Compliance and Registration Support in Wyndham',
  url: `${BASE_URL}${PAGE_PATH}`,
  about: { '@id': `${BASE_URL}/#organization` },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: { '@type': 'Answer', text: faq.a },
  })),
}

export default function WyndhamPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* 1. Hero */}
      <PageHero
        eyebrow="NDIS Providers in Wyndham"
        h1="NDIS compliance and registration support for providers in Wyndham."
        answerBlock="CollabEdge Solutions is based in the City of Wyndham. We help local NDIS providers get registered, get audit ready and stay audit ready, using the Microsoft 365 or Google Workspace tools you already own, complemented by AI used with care. Every engagement starts with a free 30 minute conversation."
        ctaLabel="Book a Free 30 Minute Conversation"
        ctaHref="/appt"
      />

      {/* 2. Local */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-5 leading-snug">
              A Wyndham business working with Wyndham providers first.
            </h2>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px] mb-4">
              CollabEdge Solutions is led by Sinclair Hurtis, an active NDIS Support Coordinator with 30 years of large enterprise and government health experience. We are based in Wyndham and work with NDIS providers across {suburbs.slice(0, -1).join(', ')} and {suburbs[suburbs.length - 1]}.
            </p>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px]">
              Being local means we can meet you in person when it helps. Most of the work itself is delivered remotely, so your team keeps working while we build and maintain your documentation.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 3. Services */}
      <section className="bg-white py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-4 leading-snug">
              Services for NDIS providers in Wyndham.
            </h2>
            <p className="text-[16px] text-slate leading-relaxed mb-10 max-w-[680px]">
              Clear from prices, with the exact scope confirmed once we understand your situation.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {services.map((item, i) => (
              <FadeIn key={item.title} variant="fadeUp" delay={i * 60}>
                <div className="flex items-start gap-4 bg-offwhite rounded-xl p-6 border border-border hover:border-gold/30 transition-colors h-full">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-text-dark mb-1.5">{item.title}</h3>
                    <p className="text-[16px] font-semibold text-brand-goldLight mb-2">{item.price}</p>
                    <p className="text-[16px] text-slate leading-relaxed mb-3">{item.body}</p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-goldLight hover:gap-3 transition-all duration-200"
                    >
                      {item.linkLabel} <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How we start */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-white tracking-tight mb-5 leading-snug">
              Start with a free 30 minute conversation.
            </h2>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px] mb-4">
              We look at the supports you deliver, confirm whether you need a verification or certification audit, and tell you honestly whether we are the right fit. If we are, you get a clear scope, price and week by week plan before any commitment.
            </p>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px] mb-6">
              No consultant can guarantee registration. An approved quality auditor assesses your organisation and the NDIS Commission makes the decision. Our job is to have you audit ready, with your policies, registers and evidence in place and your team prepared.
            </p>
            <Link
              href="/resources"
              className="inline-flex items-center gap-2 text-[16px] font-semibold text-brand-goldDark hover:gap-3 transition-all duration-200"
            >
              Read our NDIS guides <ArrowRight size={14} />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* 5. FAQ */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[760px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-8 leading-snug">
              Common questions from Wyndham providers
            </h2>
          </FadeIn>
          <FadeIn variant="fadeUp" delay={100}>
            <FAQAccordion faqs={faqs} />
          </FadeIn>
        </div>
      </section>

      {/* 6. Final CTA */}
      <CTASection
        heading="Talk to a local NDIS compliance specialist."
        sub="A free 30 minute conversation about where your documentation stands and what registration or audit readiness will take. No obligation."
        ctaLabel="Book a Free Consultation"
        ctaHref="/appt"
      />
    </>
  )
}
