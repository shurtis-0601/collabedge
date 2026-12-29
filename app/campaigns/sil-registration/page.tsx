import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'
import FadeIn from '@/components/FadeIn'
import GoldRuleAnimated from '@/components/ui/GoldRuleAnimated'
import CTASection from '@/components/ui/CTASection'
import FAQAccordion, { FAQ } from '@/components/sections/FAQAccordion'

const faqs: FAQ[] = [
  {
    q: 'How much does NDIS registration support cost?',
    a: 'The NDIS Commission charges nothing to submit your registration application. Your approved quality auditor fee and insurance are paid separately and directly. CollabEdge documentation and registration support starts from $1,950 plus GST, with the exact scope confirmed once we understand your situation. If you have been quoted more elsewhere, bring us that quote.',
  },
  {
    q: 'Why should I get other quotes first?',
    a: 'We encourage it. We operate lean and use AI to work efficiently, which means our costs are lower than a traditional documentation provider. We are confident that when you compare, we will offer you a better price for the same standard of work. Shop around, then come back to us.',
  },
  {
    q: 'Why does this cost less than other registration services?',
    a: 'We do not pad your documentation with unnecessary paperwork designed to look impressive rather than be useful. We build using AI-assisted tools, which means faster turnaround and lower cost without cutting corners on what an auditor actually needs to see. The savings go to you, not to our overhead.',
  },
  {
    q: 'Do I need a consultant to register?',
    a: 'No, engaging support is not mandatory. Most providers find it meaningfully reduces the risk of delays or a failed first audit, and saves far more time than it costs. For providers who have never been through a quality audit before, the documentation requirements are not obvious from the NDIS Practice Standards alone.',
  },
  {
    q: 'I am registered for some supports but not others. Can you help?',
    a: 'Yes. Many providers need to add registration groups as they expand their services. We review what you already have, identify the gaps for the new group, and build only what is missing. You do not pay to rebuild documentation that already meets the standard.',
  },
]

export const metadata: Metadata = {
  title: 'NDIS Registration Support for Unregistered Providers | CollabEdge Solutions',
  description:
    'NDIS registration support for unregistered providers. Get other quotes first. We will beat any price. From $1,950 plus GST, AI-assisted and senior-led.',
  robots: { index: false, follow: false },
}

export default function SILRegistrationCampaignPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-navy py-16 sm:py-20 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <div className="w-9 h-[2px] bg-gold mb-4" />
            <span className="text-[13px] font-semibold tracking-[.16em] uppercase text-brand-goldDark/80 mb-3 block">
              For Unregistered NDIS Providers
            </span>
            <h1 className="text-[34px] md:text-[44px] font-bold text-white tracking-tight leading-[1.15] mb-5 max-w-[720px]">
              Register now, or the NDIS will decide for you.
            </h1>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[640px] mb-8">
              The NDIS is not getting simpler. Registration requirements are tightening, the NDIS Commission is increasing provider scrutiny, and unregistered providers are operating with a narrowing participant base and growing risk. SIL is now its own registration group. Other supports are following the same direction. If you are still unregistered, the cost of waiting is higher than the cost of acting.
            </p>
            <a href="/appt" className="btn-gold">Book a Free 30 Minute Conversation</a>

            <div className="mt-8 inline-flex flex-col border border-[#E6B85C]/50 rounded-lg px-6 py-5 bg-[#E6B85C]/[0.06]">
              <span className="text-[38px] font-extrabold text-[#E6B85C] leading-none tracking-tight">From $1,950</span>
              <span className="text-[16px] text-[#D1D5DB] mt-2 max-w-[360px] leading-relaxed">
                Registration support and documentation. Plus GST. Exact scope confirmed after we understand your situation.
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. What has changed */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-5 leading-snug">
              The NDIS has changed. Unregistered is a riskier position than it was.
            </h2>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px] mb-4">
              Unregistered providers can only support self-managed and plan-managed participants. As the NDIS Commission increases oversight and more participants move to agency-managed funding, the unregistered pool is shrinking. Registration opens your business to every participant, not just those managing their own plans.
            </p>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px]">
              SIL became its own registration group in mid-2026, with a registration deadline that has now passed. Providers who have not yet registered for the supports they deliver are operating outside the framework the NDIS Commission is enforcing. The question is not whether to register. It is how quickly you can get it done.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 3. What getting registered looks like */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-white tracking-tight mb-5 leading-snug">
              What getting registered looks like with us.
            </h2>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px]">
              We start with where you actually are, not a generic checklist. That means reviewing what documentation exists, identifying every gap against the relevant NDIS Practice Standards module, and building what is missing from the ground up. You get a clear staged plan covering what happens first, what we need from you, and what audit ready looks like at the end. No surprises on scope, no surprises on price.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 4. Get other quotes first */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-5 leading-snug">
              Get other quotes first. We welcome the comparison.
            </h2>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px] mb-4">
              Most documentation providers charge more because they carry more overhead. We operate lean by design, and we use AI to work efficiently on documentation that used to take far longer to produce. The time savings go into lower prices, not bigger margins.
            </p>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px]">
              If you have been quoted more for the same scope elsewhere, bring us that quote. We will give you a better price for work that meets the same standard. We are not the cheapest option because we cut corners. We are more affordable because we have built a better way to work.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 5. Real Work, Not Theory */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-white tracking-tight mb-5 leading-snug">
              Real work, not theory.
            </h2>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px]">
              We have built full compliance documentation from scratch for new NDIS providers preparing for initial registration. We have brought existing registered providers up to the newest Practice Standards across multiple registration groups, including SIL. Both engagements moved faster and cost less than a traditional documentation provider would have quoted. This is not new territory for us.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[760px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-8 leading-snug">
              Common Questions
            </h2>
          </FadeIn>
          <FadeIn variant="fadeUp" delay={100}>
            <FAQAccordion faqs={faqs} />
          </FadeIn>
        </div>
      </section>

      {/* 7. Final CTA */}
      <CTASection
        heading="Start with a conversation, not a commitment."
        sub="A free 30 minute call to work out exactly where your documentation stands and what registration will take. No obligation."
        ctaLabel="Book a Free Consultation"
        ctaHref="/appt"
      />
    </>
  )
}
