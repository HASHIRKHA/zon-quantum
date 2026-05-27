'use client'
import { motion } from 'framer-motion'

const SECTIONS = [
  {
    title: 'SUBMISSION POLICY',
    body: [
      'All cards must be submitted in penny sleeves inside a semi-rigid holder. ZON Quantum is not responsible for cards damaged during transit.',
      'Declared values must accurately reflect market value at time of submission. Misrepresentation may result in order cancellation.',
      'ZON Quantum reserves the right to refuse service on any submission deemed fraudulent, counterfeit, or otherwise in violation of our standards.',
      'Submission fees are non-refundable once a card has entered the grading queue.',
    ],
  },
  {
    title: 'GRADING POLICY',
    body: [
      'Grades are final upon issuance. ZON Quantum does not offer re-grades for dissatisfaction with score.',
      'Re-review requests are accepted only in cases of suspected administrative error (e.g., wrong card returned, data entry mistake).',
      'Our graders follow a strict multi-point criteria system. All grades reflect objective assessment of centering, corners, edges, and surface at time of grading.',
      'Cards identified as altered, restored, or trimmed will be designated with a qualifier label and returned ungraded at standard fee.',
    ],
  },
  {
    title: 'RETURN & SHIPPING POLICY',
    body: [
      'Graded cards are shipped via fully insured carriers. Insurance is included up to declared value for all service tiers.',
      'ZON Quantum is not liable for losses exceeding declared value. We recommend accurate declaration.',
      'Unclaimed orders held beyond 90 days may incur storage fees.',
      'Lost or damaged returns must be reported within 7 days of expected delivery. Claims submitted after this window may not be honored.',
    ],
  },
  {
    title: 'PRIVACY POLICY',
    body: [
      'Personal information collected during submissions is used solely for order processing and communication.',
      'We do not sell or share personal data with third parties except as required to fulfill orders (shipping carriers, payment processors).',
      'All data is stored with industry-standard encryption. You may request deletion of your personal data at any time by contacting support.',
      'Cereal ID registry data (card name, grade, certification number) is publicly accessible by design to support community verification.',
    ],
  },
]

export default function PolicyPage() {
  return (
    <main className="pt-24 min-h-screen" style={{ background: '#000' }}>
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(201,165,76,0.07) 0%, transparent 70%)' }} />
        <div className="max-w-[760px] mx-auto relative z-10">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="mb-16 text-center">
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-4">LEGAL</p>
            <h1 className="font-display font-black text-white uppercase text-5xl md:text-6xl leading-none">POLICY</h1>
            <p className="text-text-muted mt-4 text-sm">Last updated: May 2025</p>
          </motion.div>

          <div className="flex flex-col gap-12">
            {SECTIONS.map(({ title, body }, i) => (
              <motion.div key={title}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay: i * 0.08 }}>
                <h2 className="font-display text-gold text-sm tracking-[0.2em] uppercase mb-5">{title}</h2>
                <div className="flex flex-col gap-3">
                  {body.map((para, j) => (
                    <p key={j} className="text-text-muted text-sm leading-relaxed">{para}</p>
                  ))}
                </div>
                {i < SECTIONS.length - 1 && (
                  <div className="mt-10 h-px"
                       style={{ background: 'linear-gradient(to right,transparent,rgba(201,165,76,0.2),transparent)' }} />
                )}
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
            className="mt-16 rounded-xl border border-gold/10 p-6 text-center"
            style={{ background: 'rgba(201,165,76,0.03)' }}>
            <p className="text-text-muted text-sm">
              Questions about our policies? Contact us at{' '}
              <span className="text-gold">support@zonquantum.com</span>
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
