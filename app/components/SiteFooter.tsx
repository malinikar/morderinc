import { Mail, Phone } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="bg-black border-t border-white/10 px-8 py-12">
      <div className="max-w-6xl mx-auto flex flex-wrap gap-10 justify-between items-start">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">Read More</p>
          {["About Us", "Terms and Conditions", "FAQ"].map((link) => (
            <a key={link} href="#" className="block text-sm text-white/55 hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">Team Locations</p>
          <div className="text-sm text-white/55 space-y-3">
            <p>San Jose, CA<br /><span className="text-white/35 text-xs">West Coast</span></p>
            <p>Boston, MA<br /><span className="text-white/35 text-xs">East Coast</span></p>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/50 mb-3">Contact Us</p>
          <div className="space-y-2 text-sm text-white/55">
            <div className="flex items-center gap-2"><Phone className="size-4 shrink-0" /><span>+X XXX XXX XXXX</span></div>
            <div className="flex items-center gap-2">
              <Mail className="size-4 shrink-0" />
              <a href="mailto:morder.inc@email.domain" className="hover:text-white transition-colors">
                morder.inc@email.domain
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-end select-none text-right">
          <span className="text-4xl font-bold tracking-tight" style={{ fontFamily: "var(--font-chelsea)" }}>
            <span style={{ color: "var(--pink)" }}>M</span>ORDER
          </span>
          <span className="text-base tracking-[0.5em] text-white/55">inc.</span>
        </div>
      </div>
    </footer>
  );
}
