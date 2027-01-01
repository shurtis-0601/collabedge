import type { Metadata } from 'next'
import { ArrowRight, FileCheck, Zap, Layers, Brain } from 'lucide-react'
import FadeIn from '@/components/FadeIn'
import GoldRuleAnimated from '@/components/ui/GoldRuleAnimated'
import CTASection from '@/components/ui/CTASection'
import FAQAccordion, { FAQ } from '@/components/sections/FAQAccordion'

const houseInOrder = [
  {
    icon: FileCheck,
    title: 'Registration and Audit Readiness',
    body: 'Getting registered means having documentation that holds up under NDIS Commission scrutiny, not just documentation that exists. We review what you have, identify every gap against the relevant Practice Standards module, and build what is missing. The result is a documentation set your team can maintain and your auditor can navigate.',
  },
  {
    icon: Zap,
    title: 'Streamlined Processes',
    body: 'Most providers carry more process complexity than they need. We map how your organisation actually works today, simplify before we automate, and identify where effort is being spent on tasks that do not need to be manual. Simpler processes are easier to document, easier to audit, and easier for your team to follow.',
  },
  {
    icon: Layers,
    title: 'Tools You Already Own',
    body: 'The Microsoft 365 or Google Workspace subscription you are already paying for can do far more than most providers use it for. We build on what you already have before recommending anything new, which means fewer third party subscriptions, less data leaving your environment, and lower ongoing cost.',
  },
  {
    icon: Brain,
    title: 'AI Used With Care',
    body: 'We use AI to work efficiently, which is part of how we keep prices lower than traditional providers. For anything involving participant information, we de-identify first using MedPrivacy before data is passed to any AI tool. A team member reviews every AI output before it is used or stored. AI assists the work. It does not replace the person responsible for it.',
  },
]

const faqs: FAQ[] = [
  {
    q: 'What does it cost to get started?',
    a: 'Registration and documentation support starts from $1,950 plus GST for a verification registration and from $3,650 plus GST for a certification registration, with the exact scope confirmed once we understand your situation. Ongoing support through Managed Services starts from $1,000 plus GST a month for 10 hours. If you have a written quote from an Australian consultant for the same scope and have been quoted more, bring it to us and we will aim to beat it.',
  },
  {
    q: 'Why should I get other quotes first?',
    a: 'We encourage it. We operate lean and use AI to work efficiently, which means our costs are lower than a traditional documentation provider. If you have a written quote from an Australian consultant for the same scope and it is higher than ours, bring it to us and we will aim to beat it. Shop around, then come back to us.',
  },
  {
    q: 'Why does this cost less than other registration services?',
    a: 'We do not pad your documentation with unnecessary paperwork designed to look impressive rather than be useful. We build using AI-assisted tools, which means faster turnaround and lower cost without cutting corners on what an auditor actually needs to see. The savings go to you, not to our overhead.',
  },
  {
    q: 'What is MedPrivacy and how is it used?',
    a: 'MedPrivacy is a tool built by CollabEdge Solutions to de-identify participant information before it is processed by any AI tool. We use it as the first step in any AI-assisted workflow involving participant data, so personal details are removed before anything is passed to an AI model. A team member reviews every AI output before it is used or stored.',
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
  title: 'Get Your NDIS House in Order | CollabEdge Solutions',
  description:
    'Registration, audit readiness, streamlined processes and AI used with care for NDIS providers in Australia. From $1,950 plus GST for verification registration support and $3,650 plus GST for certification. Get other quotes first.',
}

export default function GetYourHouseInOrderPage() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-navy py-16 sm:py-20 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <div className="w-9 h-[2px] bg-gold mb-4" />
            <span className="text-[13px] font-semibold tracking-[.16em] uppercase text-brand-goldDark/80 mb-3 block">
              For NDIS Providers
            </span>
            <h1 className="text-[34px] md:text-[44px] font-bold text-white tracking-tight leading-[1.15] mb-5 max-w-[720px]">
              The NDIS landscape is changing. Get your house in order before it costs you.
            </h1>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[640px] mb-8">
              Registration requirements are evolving, the NDIS Commission is increasing provider scrutiny, and providers operating without current documentation and streamlined processes are exposed. Getting your house in order means being registered for the supports you deliver, having documentation your team can maintain, running on tools that do not cost more than they save, and using AI with the right controls in place. We help with all of it.
            </p>
            <a href="/appt" className="btn-gold">Book a Free 30 Minute Conversation</a>

            <div className="mt-8 inline-flex flex-col border border-[#E6B85C]/50 rounded-lg px-6 py-5 bg-[#E6B85C]/[0.06]">
              <span className="text-[38px] font-extrabold text-[#E6B85C] leading-none tracking-tight">From $1,950</span>
              <span className="text-[16px] text-[#D1D5DB] mt-2 max-w-[360px] leading-relaxed">
                Verification registration support and documentation. Certification from $3,650. Plus GST. Exact scope confirmed after we understand your situation.
              </span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 2. What getting your house in order looks like */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-4 leading-snug">
              What getting your house in order looks like.
            </h2>
            <p className="text-[16px] text-slate leading-relaxed mb-10 max-w-[680px]">
              Registration is the starting point. What comes after it determines whether you stay ready.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {houseInOrder.map((item, i) => (
              <FadeIn key={i} variant="fadeUp" delay={i * 80}>
                <div className="flex items-start gap-4 bg-white rounded-xl p-6 border border-border hover:border-gold/30 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={18} className="text-gold" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-text-dark mb-1.5">{item.title}</h3>
                    <p className="text-[16px] text-slate leading-relaxed">{item.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The NDIS is changing */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-white tracking-tight mb-5 leading-snug">
              The NDIS is changing. Some providers need to take note.
            </h2>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px] mb-4">
              Providers who are not registered can only support self-managed and plan-managed participants. As the NDIS Commission increases oversight and more participants move to agency-managed funding, that pool may narrow further for some supports. Registration opens your business to every participant, not just those managing their own plans.
            </p>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px]">
              SIL became its own registration group in mid-2026, with a registration deadline that has now passed. If you are delivering SIL or other supports that have recently moved into their own registration groups, it is worth confirming your registration status and what documentation you would need to meet the standard.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 4. What getting registered looks like */}
      <section className="bg-offwhite py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-text-dark tracking-tight mb-5 leading-snug">
              What getting registered looks like with us.
            </h2>
            <p className="text-[16px] text-slate leading-relaxed max-w-[680px]">
              We start with where you actually are, not a generic checklist. That means reviewing what documentation exists, identifying every gap against the relevant NDIS Practice Standards module, and building what is missing from the ground up. You get a clear staged plan covering what happens first, what we need from you, and what audit ready looks like at the end. No surprises on scope, no surprises on price.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 5. Managed Services */}
      <section className="bg-navy py-16 px-5 sm:px-10">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn variant="fadeUp">
            <GoldRuleAnimated />
            <h2 className="text-[26px] font-bold text-white tracking-tight mb-5 leading-snug">
              Registered is the start. Audit ready all year is the goal.
            </h2>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px] mb-4">
              Registration gets you in. Staying in means keeping your documentation current, your processes maintained, and your practice reviewed against the NDIS Practice Standards every month, so an audit is never a scramble.
            </p>
            <p className="text-[16px] text-[#D1D5DB] leading-relaxed max-w-[680px] mb-6">
              Managed Services is how we do that for providers who want ongoing support rather than a cycle of reactive projects. The monthly commitment starts from $1,000 plus GST a month for 10 hours, with a scope agreed after your initial assessment.
            </p>
            <a
              href="/services/managed-services"
              className="inline-flex items-center gap-2 text-[16px] font-semibold text-brand-goldDark hover:gap-3 transition-all duration-200"
            >
              See how Managed Services works <ArrowRight size={14} />
            </a>
          </FadeIn>
        </div>
      </section>

      {/* 6. Get other quotes first */}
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
              If you have been quoted more for the same scope, bring us your written quote from an Australian consultant. We will aim to beat it for work that meets the same standard. We are not the most affordable option because we cut corners. We are more affordable because we have built a better way to work.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* 7. Real work, not theory */}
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

      {/* 8. FAQ */}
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

      {/* 9. Final CTA */}
      <CTASection
        heading="Start with a conversation, not a commitment."
        sub="A free 30 minute call to work out exactly where your documentation stands and what getting your house in order will take. No obligation."
        ctaLabel="Book a Free Consultation"
        ctaHref="/appt"
      />
    </>
  )
}
