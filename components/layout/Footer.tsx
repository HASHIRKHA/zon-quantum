import Link from 'next/link'

const LINKS = {
  Company:  [['About','/about'],['Grading','/grading'],['Events','/events'],['Submissions','/submissions']],
  Support:  [['Cereal Look Up','/cereal-lookup'],['Contact','/contact'],['FAQ','/contact']],
  Legal:    [['Policy','/policy'],['Terms','/terms']],
}

export default function Footer() {
  return (
    <footer className="border-t" style={{ borderColor: 'rgba(201,165,76,0.1)', background: '#000' }}>
      <div className="max-w-[1400px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="font-display font-black text-2xl tracking-widest text-white flex items-center mb-1">
              Z<span className="orbital-o mx-[2px]">O</span>N
            </div>
            <p className="font-display text-[9px] tracking-[0.4em] text-gold/60 mb-4">QUANTUM</p>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              From the galaxy into our world. Premier card grading with industry-leading standards,
              protecting your legacy one grade at a time.
            </p>
          </div>

          {/* Links */}
          {Object.entries(LINKS).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-[10px] tracking-[0.25em] text-gold mb-4 uppercase">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-text-muted hover:text-white text-sm transition-colors duration-200 cursor-none">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="divider-gold mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-[10px] tracking-[0.3em] text-text-muted/60 uppercase">
            © 2024 ZON Quantum. All Rights Reserved.
          </p>
          <p className="font-display text-[10px] tracking-[0.25em] uppercase">
            <span className="text-white/50">NOT JUST A GRADE. </span>
            <span className="text-gold">IT&apos;S A MOMENT. </span>
            <span className="text-white/50">IT&apos;S HISTORY.</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
