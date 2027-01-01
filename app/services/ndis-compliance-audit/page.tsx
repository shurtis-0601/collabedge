import type { Metadata } from 'next'
import {
  Shield, CheckCircle, ArrowRight, FileText,
  ClipboardCheck, AlertCircle, Award,
} from 'lucide-react'
import PageHero from '@/components/corporate/PageHero'
import CTASection from '@/components/ui/CTASection'
import FadeIn from '@/components/FadeIn'
import GoldRuleAnimated from '@/components/ui/GoldRuleAnimated'
import FAQAccordion, { type FAQ } from '@/components/sections/FAQAccordion'
import {
  faqEngagementLength, faqWhichAudit, faqWhichRegistrations, faqExtraServices,
  faqMicroProviders, faqGuarantee, faqOutsideVictoria, faqNotIncluded, faqPageSchema,
} from '@/lib/ndis-faqs'

export const metadata: Metadata = {
  title: 'NDIS Audit Preparation and Compliance | CollabEdge Solutions',
  alternates: { canonical: '/services/ndis-compliance-audit' },
  description:
    'NDIS audit preparation and registration support for providers in Wyndham, Melbourne and Geelong. Registration Ready from $1,950 plus GST (verification) or $3,650 plus GST (certification), Audit Preparation from $2,900 plus GST.',
  openGraph: {
    title: 'NDIS Audit Preparation and Compliance | CollabEdge Solutions',
    description:
      'Compliance documentation and audit readiness that holds up under NDIS Commission review.',
    url: 'https://www.collabedgesolutions.com.au/services/ndis-compliance-audit',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
    type: 'website',
  },
}

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'NDIS Compliance and Audit Consulting',
  provider: {
    '@type': 'ProfessionalService',
    name: 'CollabEdge Solutions',
    url: 'https://www.collabedgesolutions.com.au',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Melbourne',
      addressRegion: 'VIC',
      addressCountry: 'AU',
    },
  },
  areaServed: 'AU',
  description:
    'NDIS compliance documentation, audit readiness, and governance frameworks for Australian NDIS providers.',
  offers: [
    { '@type': 'Offer', name: 'NDIS Registration Ready (verification)', price: '1950', priceCurrency: 'AUD', description: 'From $1,950 plus GST. Auditor fee is separate.' },
    { '@type': 'Offer', name: 'NDIS Registration Ready (certification)', price: '3650', priceCurrency: 'AUD', description: 'From $3,650 plus GST. Auditor fee is separate.' },
    { '@type': 'Offer', name: 'Audit Preparation', price: '2900', priceCurrency: 'AUD', description: 'Renewal, mid-term or certification. From $2,900 plus GST.' },
  ],
}

const complianceFaqs: FAQ[] = [
  {
    q: 'What is an NDIS compliance management system?',
    a: 'It is the set of documented policies, procedures, records and regular checks that shows your organisation meets the NDIS Practice Standards, and keeps showing it as you grow. We build it on the Microsoft 365 or Google Workspace tools you already own, so your team can find evidence quickly, keep it current and be ready when an auditor asks.',
  },
  faqEngagementLength,
  faqWhichAudit,
  faqWhichRegistrations,
  faqExtraServices,
  faqMicroProviders,
  faqGuarantee,
  faqOutsideVictoria,
  faqNotIncluded,
  {
    q: 'Do I need to change software or platforms?',
    a: 'No. CollabEdge Solutions builds compliance frameworks using the Microsoft 365 or Google Workspace environment you already have. We do not require new platform purchases.',
  },
  {
    q: 'What happens if I am audited during the engagement?',
    a: 'We prioritise the highest-risk documentation first specifically to reduce this risk, and can accelerate timelines if an audit date is already confirmed.',
  },
]

const faqSchema = faqPageSchema(complianceFaqs)

const features = [
  {
    icon: ClipboardCheck,
    title: 'Compliance Gap Assessment',
    desc: 'A structured review of your current documentation and processes against NDIS Practice Standards.',
  },
  {
    icon: FileText,
    title: 'Documentation Rebuild',
    desc: 'Policies, procedures, and evidence frameworks rebuilt to be clear, current, and audit-ready.',
  },
  {
    icon: AlertCircle,
    title: 'Risk and Incident Frameworks',
    desc: 'Structured incident management and risk registers that meet Commission expectations.',
  },
  {
    icon: Award,
    title: 'Audit Readiness Support',
    desc: 'Direct preparation and support in the lead-up to certification or surveillance audits.',
  },
]

const registrationReadyFeatures = [
  'Compliance gap assessment',
  'Core policy and procedure documentation',
  'Risk management framework',
  'Email support during engagement',
]

const auditPrepFeatures = [
  'Compliance gap assessment',
  'Full documentation review and rebuild',
  'Incident management framework',
  'Audit readiness preparation',
  'Direct phone and email support',
]

const processSteps = [
  { step: '01', title: 'Free Consultation', desc: 'We discuss your current state and confirm the right scope.' },
  { step: '02', title: 'Gap Assessment', desc: 'Existing documentation reviewed against NDIS Practice Standards.' },
  { step: '03', title: 'Rebuild', desc: 'Documentation and frameworks rebuilt to be clear and audit-ready.' },
  { step: '04', title: 'Handover', desc: 'Your team is trained on the new structure, ready for audit.' },
]

export default function NDISComplianceAuditPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Breadcrumb */}
      <div className="bg-navy px-5 sm:px-10 pt-6 pb-2">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeIn">
            <div className="flex items-center gap-2 text-[14px] text-[#9CA3AF]">
              <a href="/services" className="hover:text-brand-goldDark transition-colors">Services</a>
              <span>/</span>
              <span className="text-[#D1D5DB]">NDIS Compliance and Audit</span>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Hero */}
      <PageHero
        eyebrow="NDIS Compliance and Audit"
        h1="Compliance that holds up under review."
        answerBlock="CollabEdge Solutions builds NDIS compliance documentation and audit readiness frameworks for Australian providers, structured, tested in live NDIS work, and built to withstand NDIS Commission scrutiny. Registration Ready engagements start from $1,950 plus GST for verification and $3,650 plus GST for certification, and Audit Preparation (renewal, mid-term or certification) from $2,900 plus GST. Multi-site or SIL by quote. Every engagement starts with a free 30 minute conversation to confirm the scope."
      />

      {/* What does NDIS compliance support include? */}
      <section className="bg-white py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-4 leading-snug">
              What does NDIS compliance and audit support include?
            </h2>
            <p className="text-[16px] text-slate leading-relaxed mb-10 max-w-[680px]">
              CollabEdge Solutions reviews existing documentation and processes against NDIS Practice Standards, identifies compliance gaps, and rebuilds governance frameworks so they are structured, evidence-based, and ready for audit, without introducing new software your team needs to learn.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {features.map((item, i) => (
              <FadeIn key={i} variant="fadeUp" delay={i * 80}>
                <div className="flex items-start gap-4 bg-offwhite rounded-xl p-6 border border-border hover:border-gold/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-text-dark mb-1.5">{item.title}</h3>
                    <p className="text-[16px] text-slate leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn variant="fadeUp" delay={200}>
            <p className="text-[14px] text-slate mt-8">
              Unregistered SIL provider deciding what to do next?{' '}
              <a
                href="/services/ndis-compliance-audit/sil-registration"
                className="inline-flex items-center gap-1 font-semibold text-brand-goldLight hover:underline underline-offset-2"
              >
                See how we help <ArrowRight size={13} />
              </a>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* NDIS compliance management system */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-4 leading-snug">
              An NDIS Compliance Management System Without New Software
            </h2>
            <p className="text-[16px] text-slate leading-relaxed mb-4 max-w-[680px]">
              When providers search for an NDIS compliance management system, they often expect to buy new software. Most do not need to. A compliance management system is the set of documented policies, procedures, records and regular checks that shows you meet the NDIS Practice Standards today, and keeps showing it as your organisation grows.
            </p>
            <p className="text-[16px] text-slate leading-relaxed mb-6 max-w-[680px]">
              We build yours on the Microsoft 365 or Google Workspace tools you already pay for, so your team can find evidence quickly, keep it current without extra effort, and be ready whenever an audit is due. Where a specialist platform genuinely makes sense, we will tell you honestly and show you the cost benefit first.
            </p>
            <a
              href="/appt"
              className="inline-flex items-center gap-2 text-[16px] font-semibold text-brand-goldLight hover:gap-3 transition-all duration-200"
            >
              Book a free 30 minute conversation <ArrowRight size={14} />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <span className="text-[13px] font-semibold tracking-[.16em] uppercase text-brand-goldDark/80 mb-2 block">
              Transparent Pricing
            </span>
            <h2 className="text-[26px] font-bold text-white tracking-tight mb-4 leading-snug">
              How much does NDIS compliance and audit support cost?
            </h2>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed mb-10 max-w-[680px]">
              Pricing depends on the scope of your current documentation and what you are preparing for. Every engagement begins with a free 30 minute consultation to confirm the right scope before any commitment.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-[700px] mx-auto">

            {/* Registration Ready */}
            <FadeIn variant="fadeUp" delay={0}>
              <div className="bg-white/[0.04] border border-white/10 rounded-xl p-7 h-full flex flex-col">
                <span className="text-[13px] font-bold tracking-[.1em] uppercase text-[#9CA3AF] mb-2 block">
                  NDIS Registration Ready
                </span>
                <div className="mb-1">
                  <span className="text-[26px] font-bold text-white">From $1,950</span>
                  <span className="text-[14px] text-[#9CA3AF]"> plus GST, verification</span>
                </div>
                <div className="mb-1">
                  <span className="text-[26px] font-bold text-white">From $3,650</span>
                  <span className="text-[14px] text-[#9CA3AF]"> plus GST, certification</span>
                </div>
                <p className="text-[13px] text-[#9CA3AF] mb-5">Auditor fee is separate and billed directly by your approved quality auditor.</p>
                <p className="text-[16px] text-[#D1D5DB] leading-relaxed mb-6">
                  For providers registering for the first time or adding SIL to an existing registration.
                </p>
                <div className="flex flex-col gap-2.5 mb-8 flex-1">
                  {registrationReadyFeatures.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle size={13} className="text-gold/60 flex-shrink-0 mt-0.5" />
                      <span className="text-[14px] text-[#D1D5DB]">{item}</span>
                    </div>
                  ))}
                </div>
                <a
                  href="/appt"
                  className="block text-center bg-white/[0.08] text-white text-[14px] font-semibold rounded-lg py-3 hover:bg-white/[0.15] transition-colors"
                >
                  Book a Free Consultation
                </a>
              </div>
            </FadeIn>

            {/* Audit Preparation */}
            <FadeIn variant="fadeUp" delay={100}>
              <div className="bg-gradient-to-b from-gold/15 to-gold/[0.05] border-2 border-gold rounded-xl p-7 h-full flex flex-col">
                <span className="text-[13px] font-bold tracking-[.1em] uppercase text-brand-goldDark mb-2 block">
                  Audit Preparation
                </span>
                <div className="mb-1">
                  <span className="text-[26px] font-bold text-white">From $2,900</span>
                  <span className="text-[14px] text-[#D1D5DB]"> plus GST</span>
                </div>
                <p className="text-[13px] text-[#9CA3AF] mb-5">Renewal, mid-term or certification audit. Auditor fee is separate.</p>
                <p className="text-[16px] text-[#D1D5DB] leading-relaxed mb-6">
                  For established providers preparing for a certification, surveillance or renewal audit.
                </p>
                <div className="flex flex-col gap-2.5 mb-8 flex-1">
                  {auditPrepFeatures.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle size={13} className="text-gold flex-shrink-0 mt-0.5" />
                      <span className="text-[14px] text-[#F1F5F9]">{item}</span>
                    </div>
                  ))}
                </div>
                <a
                  href="/appt"
                  className="block text-center bg-gold text-navy text-[14px] font-bold rounded-lg py-3 hover:bg-gold/90 transition-colors"
                >
                  Book a Free Consultation
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn variant="fadeUp" delay={200}>
            <div className="mt-6 bg-white/[0.04] border border-white/10 rounded-xl p-5 text-center max-w-[700px] mx-auto">
              <p className="text-[16px] text-[#D1D5DB]">
                Multi-site or SIL engagements are scoped individually. Book a free 30 minute conversation and we will confirm the quote.
              </p>
            </div>
          </FadeIn>

          <FadeIn variant="fadeUp" delay={300}>
            <p className="text-[16px] text-[#9CA3AF] text-center mt-6">
              Not sure which scope fits? Every engagement starts with a free 30 minute conversation to confirm it.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Process */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-10 leading-snug">
              How the engagement works
            </h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {processSteps.map((item, i) => (
              <FadeIn key={i} variant="fadeUp" delay={i * 80}>
                <div>
                  <span className="text-[32px] font-bold text-brand-goldLight/40 block mb-2">{item.step}</span>
                  <h3 className="text-[18px] font-bold text-text-dark mb-2">{item.title}</h3>
                  <p className="text-[16px] text-slate leading-relaxed">{item.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-16 px-5 sm:px-10">
        <div className="max-w-[760px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-8 leading-snug">
              Frequently asked questions
            </h2>
          </FadeIn>
          <FadeIn variant="fadeUp" delay={100}>
            <FAQAccordion faqs={complianceFaqs} />
          </FadeIn>
        </div>
      </section>

      {/* Related Case Study */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <a
              href="/case-studies/enhance-ability-services"
              className="block bg-white/[0.04] border border-white/10 rounded-xl p-7 hover:border-gold/30 transition-colors group"
            >
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <span className="text-[13px] font-bold tracking-[.12em] uppercase text-brand-goldDark/80 mb-2 block">
                    Case Study
                  </span>
                  <h3 className="text-[18px] font-bold text-white mb-2">
                    See this in action: Enhance Ability Services
                  </h3>
                  <p className="text-[16px] text-[#D1D5DB] max-w-[520px]">
                    How a Geelong NDIS provider moved from overwhelmed to structured, audit-ready operations.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-brand-goldDark group-hover:gap-3 transition-all duration-200 flex-shrink-0">
                  Read the case study <ArrowRight size={13} />
                </span>
              </div>
            </a>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        heading="Ready to get audit-ready?"
        sub="Free 30 minute consultation. We will confirm the right scope together."
        ctaLabel="Book a Free Consultation"
        ctaHref="/appt"
      />
    </>
  )
}