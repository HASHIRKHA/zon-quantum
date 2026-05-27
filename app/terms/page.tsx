'use client'
import { motion } from 'framer-motion'

const SECTIONS = [
  {
    title: '1. ACCEPTANCE OF TERMS',
    body: 'By submitting cards to ZON Quantum or using our website, you agree to be bound by these Terms of Service. If you do not agree, do not use our services. ZON Quantum reserves the right to modify these terms at any time with notice posted to this page.',
  },
  {
    title: '2. SERVICES',
    body: 'ZON Quantum provides card grading, authentication, encapsulation, and registry services. We reserve the right to refuse or modify services at our discretion. Service timelines are estimates only — ZON Quantum is not liable for delays beyond our control.',
  },
  {
    title: '3. USER OBLIGATIONS',
    body: 'You agree to submit only cards you own or are legally authorized to submit. You agree to provide accurate card descriptions and declared values. Submitting counterfeit, altered, or stolen cards is a violation of these terms and may be reported to relevant authorities.',
  },
  {
    title: '4. GRADES & OPINIONS',
    body: 'Grades issued by ZON Quantum represent the professional opinion of our graders at the time of evaluation. Grades are not guarantees of value. Market conditions affecting the value of graded cards are entirely outside ZON Quantum\'s responsibility.',
  },
  {
    title: '5. LIMITATION OF LIABILITY',
    body: 'ZON Quantum\'s liability for any claim arising from our services shall not exceed the service fees paid for the specific submission in question. We are not liable for consequential, incidental, or punitive damages of any kind.',
  },
  {
    title: '6. INTELLECTUAL PROPERTY',
    body: 'The ZON Quantum name, logo, Cereal ID system, grading labels, and all original content on this website are the exclusive property of ZON Quantum. Unauthorized reproduction or use is prohibited.',
  },
  {
    title: '7. GOVERNING LAW',
    body: 'These terms shall be governed by the laws of the jurisdiction in which ZON Quantum is registered. Any disputes shall be resolved through binding arbitration before resorting to litigation.',
  },
  {
    title: '8. CONTACT',
    body: 'For questions regarding these terms, contact legal@zonquantum.com. For general support, contact support@zonquantum.com.',
  },
]

export default function TermsPage() {
  return (
    <main className="pt-24 min-h-screen" style={{ background: '#000' }}>
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(201,165,76,0.07) 0%, transparent 70%)' }} />
        <div className="max-w-[760px] mx-auto relative z-10">
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} className="mb-16 text-center">
            <p className="font-display text-[11px] tracking-[0.3em] uppercase text-gold mb-4">LEGAL</p>
            <h1 className="font-display font-black text-white uppercase text-5xl md:text-6xl leading-none">
              TERMS OF SERVICE
            </h1>
            <p className="text-text-muted mt-4 text-sm">Last updated: May 2025</p>
          </motion.div>

          <div className="flex flex-col gap-10">
            {SECTIONS.map(({ title, body }, i) => (
              <motion.div key={title}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay: i * 0.06 }}>
                <h2 className="font-display text-gold text-sm tracking-[0.15em] uppercase mb-3">{title}</h2>
                <p className="text-text-muted text-sm leading-relaxed">{body}</p>
                {i < SECTIONS.length - 1 && (
                  <div className="mt-8 h-px"
                       style={{ background: 'linear-gradient(to right,transparent,rgba(201,165,76,0.15),transparent)' }} />
                )}
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
            className="mt-16 rounded-xl border border-gold/10 p-6 text-center"
            style={{ background: 'rgba(201,165,76,0.03)' }}>
            <p className="text-text-muted text-sm">
              By using ZON Quantum services, you acknowledge that you have read and understood these terms.
            </p>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
