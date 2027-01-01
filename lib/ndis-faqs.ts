import type { FAQ } from '@/components/sections/FAQAccordion'

// NDIS FAQs agreed by Sinclair on 1 January 2027. Each page picks the
// questions it shows, and its FAQPage JSON-LD is built from the same
// array, so the schema answer text always matches the visible text.
// Line breaks inside an answer render as separate paragraphs.

export const faqEngagementLength: FAQ = {
  q: 'How long does an engagement with CollabEdge take?',
  a: [
    'It depends on the service and on how ready your documents are. We start from ready made CollabEdge packs built around the NDIS Practice Standards and tailor them to your organisation, so most of the time goes on your review and your evidence rather than on writing. As a guide for a small provider:',
    'NDIS Registration Ready (verification): about 3 weeks of preparation with us. Registration usually takes about 3 to 6 months in total.',
    'NDIS Registration Ready (certification): about 6 weeks of preparation with us. Registration usually takes about 6 to 12 months in total, because certification has a desktop audit and an onsite audit.',
    'SIL registration: about 7 weeks of preparation to get your application lodged. Registration usually takes about 6 to 12 months in total, and longer if you run several houses.',
    'Audit Preparation (renewal or mid term): we start 6 to 8 weeks before your audit date and have you audit ready in about 4 weeks. Most engagements finish within about 2 months, once any corrective actions are closed.',
    'Managed Services: ongoing monthly support, starting with a map and gap assessment in the first month.',
    'Much of the total time is spent waiting for an approved quality auditor and for the NDIS Commission decision, which neither you nor we control. At the start we give you a week by week plan, so you know what happens and when.',
  ].join('\n'),
}

export const faqSilLength: FAQ = {
  q: 'How long does SIL registration take?',
  a: 'SIL registration usually takes about 6 to 12 months from the start of preparation to the NDIS Commission decision. With us, preparation takes about 7 weeks to get your application lodged. Your approved quality auditor then carries out a Stage 1 desktop audit and a Stage 2 onsite audit, which should start within 3 months of Stage 1, and the NDIS Commission then makes its decision. Allow longer if you run several houses, because the auditor visits a sample of them. Support through both audit stages is optional and quoted to your needs. SIL registration with us starts from $1,950 plus GST for one house up to a lodged application.',
}

export const faqWhichAudit: FAQ = {
  q: 'Which audit will my organisation need?',
  a: 'It depends on the supports you register for. Lower risk supports, such as household tasks and gardening, transport and therapy, need a verification audit, which is a desktop review. Supports such as personal care, community access, life skills, group programs, support coordination and supported independent living need a certification audit, with a desktop stage and an onsite stage. If you register for even one support that needs certification, your whole application goes through certification. Some supports, such as SIL and specialist support coordination, also add a supplementary module. We confirm your audit path in our first conversation.',
}

export const faqWhichRegistrations: FAQ = {
  q: 'Which NDIS registrations do you support?',
  a: 'We support verification registrations such as household tasks, gardening, transport, therapy, exercise physiology and community nursing. We also support certification registrations such as personal care, community access, life skills, group and centre based programs, support coordination, psychosocial recovery coaching, specialist support coordination and supported independent living (SIL). These registrations are outside our current scope: high intensity daily activities, specialist behaviour support, early childhood supports, specialist disability accommodation and NDIS digital platforms. The NDIS Commission has also suspended new plan management registrations since 18 November 2026. If you need one of these, contact us and we can point you to the right specialist.',
}

export const faqExtraServices: FAQ = {
  q: 'Do extra services cost more?',
  a: 'Not within the same audit path. Our Registration Ready price covers every registration group on your path, with no charge per group. Registration Ready (verification) starts from $1,950 plus GST and Registration Ready (certification) starts from $3,650 plus GST. Specialist modules, such as specialist support coordination or restrictive practices, support through your audit stages, extra SIL houses and changes after you are registered are quoted to your needs. Managed Services clients can use their monthly hours for small changes.',
}

export const faqMicroProviders: FAQ = {
  q: 'Is there a rate for micro providers?',
  a: 'Yes. For micro providers we can work on time and materials at $70 to $100 an hour plus GST, scoped to what you need. We agree the scope with you before we start.',
}

export const faqGuarantee: FAQ = {
  q: 'Can you guarantee my registration will be approved?',
  a: 'No. No consultant can guarantee approval. An approved quality auditor assesses your organisation, and the NDIS Commission decides whether to register you. What we do is get you audit ready, with your policies, registers and evidence in place and your team prepared, and, if you choose, support you through your audits and any corrective actions.',
}

export const faqOutsideVictoria: FAQ = {
  q: 'Do you work outside Victoria?',
  a: 'Yes. We work with NDIS providers across Australia. The NDIS Practice Standards are national, and we build the state laws that apply to you into your pack. For example, the pack for Safe Star Supports in Perth built in Western Australian laws and legislation. Read the Safe Star Supports case study at /case-studies#safe-star-supports.',
  link: { text: '/case-studies#safe-star-supports', href: '/case-studies#safe-star-supports' },
}

export const faqMinimumTerm: FAQ = {
  q: 'Is there a minimum term for Managed Services?',
  a: 'Yes. Managed Services has a 6 month minimum term. After that it continues month to month, and you can end it with 1 month notice. As a small business, we plan our team and contractor time around each client, and the minimum term lets us do that well.',
}

export const faqNotIncluded: FAQ = {
  q: 'What is not included in your prices?',
  a: 'Our prices cover our work with you. Approved quality auditor fees are paid directly to your auditor, and NDIS Worker Screening Checks are paid separately (in Victoria, $139.20 per check as at October 2026). We help you compare auditor quotes and track screening checks, but we do not collect these fees.',
}

export function faqPageSchema(faqs: FAQ[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: { '@type': 'Answer', text: faq.a },
    })),
  }
}
