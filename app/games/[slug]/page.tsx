import { notFound } from "next/navigation";
import { gameDetails, games } from "@/constants";
import Navbar from "@/app/components/Navbar";
import SiteFooter from "@/app/components/SiteFooter";
import { PackagesAccordion, FaqAccordion } from "@/app/components/GameAccordions";

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.id }));
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const detail = gameDetails.find((g) => g.id === slug);
  const game = games.find((g) => g.id === slug);
  if (!detail || !game) notFound();

  const otherGame = games.find((g) => g.id !== slug);

  const isBlue = detail.alertColor === "blue";
  const accentColor = isBlue ? "var(--blue)" : "var(--pink)";
  const accentGlow = isBlue ? "rgba(21,0,255,0.45)" : "rgba(255,0,128,0.45)";
  const accentBorder = isBlue ? "rgba(21,0,255,0.5)" : "rgba(255,0,128,0.5)";

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      {/* --- HERO --- */}
      <section className="pt-[72px] relative overflow-hidden">
        {/* Background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={game.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
          style={{ filter: "brightness(0.35) saturate(0.6)", zIndex: 0 }}
        />
        {/* gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isBlue
              ? "linear-gradient(135deg, rgba(10,10,40,0.65) 0%, rgba(26,10,58,0.45) 60%, transparent 100%)"
              : "linear-gradient(135deg, rgba(26,10,0,0.65) 0%, rgba(58,21,0,0.45) 60%, transparent 100%)",
            zIndex: 1,
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-6 pt-6 pb-16">
          {/* Navigation to other game */}
          {otherGame && (
            <div className={`flex mb-8 ${isBlue ? "justify-start" : "justify-end"}`}>
              <a
                href={`/games/${otherGame.id}`}
                className="flex items-center gap-2 text-sm text-white/65 px-4 py-2 rounded-full border border-white/20 bg-black/55 hover:text-white hover:border-white/45 transition-colors backdrop-blur-sm"
              >
                {isBlue && <span>←</span>}
                <span>See <strong className="text-white">{otherGame.title}</strong></span>
                {!isBlue && <span>→</span>}
              </a>
            </div>
          )}

          {/* Two-column layout: lore card + stats/image */}
          <div className={`flex flex-col gap-8 lg:items-start ${isBlue ? "lg:flex-row" : "lg:flex-row-reverse"}`}>

            {/* LORE CARD */}
            <div
              className="flex-1 rounded-2xl p-7 flex flex-col gap-5 border"
              style={{
                borderColor: accentColor,
                background: "rgba(0,0,0,0.82)",
                boxShadow: `0 0 48px 6px ${accentGlow}`,
                backdropFilter: "blur(10px)",
              }}
            >
              <h1 className="chelsea text-5xl sm:text-6xl font-bold leading-tight">{game.title}</h1>
              <div
                className="rounded-xl px-5 py-3 text-center"
                style={{ backgroundColor: accentColor, boxShadow: `0 0 24px 4px ${accentGlow}` }}
              >
                <p className="text-xs font-bold tracking-[0.3em] uppercase">{detail.alertType}</p>
              </div>
              {detail.heroLore.map((para, i) => (
                <p key={i} className="text-sm text-white/80 leading-relaxed">{para}</p>
              ))}
              <p className="text-xs text-white/40 italic text-right mt-2">{detail.credit}</p>
            </div>

            {/* STATS + IMAGE COLUMN */}
            <div className="flex flex-col gap-3 lg:w-72 shrink-0">
              {[
                { label: "Difficulty", value: game.difficulty },
                { label: "Duration",   value: game.duration },
                { label: "Party Size", value: game.partySize },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="px-4 py-2.5 rounded-lg border text-sm text-white/75"
                  style={{ borderColor: accentBorder, background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}
                >
                  <span className="text-white/50">{label}:{"  "}</span>
                  {value}
                </div>
              ))}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* Placeholder */}
              {/* Todo - add real hero photo + move photo box to overlay lore card */}
              <div
                className="mt-1 rounded-xl w-full aspect-[4/3] border-2 border-dashed flex items-center justify-center"
                style={{ borderColor: accentBorder, background: "rgba(0,0,0,0.55)" }}
              >
                <span className="text-xs font-bold tracking-widest uppercase" style={{ color: accentColor }}>
                  Image Placeholder
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Thin accent rule */}
      <div className="h-1 w-full" style={{ backgroundColor: accentColor }} />

      {/* --- ABOUT THE GAME --- */}
      <section className="bg-black px-6 py-14">
        <div className="max-w-4xl mx-auto">
          <h2 className="chelsea text-center text-3xl font-bold mb-10">About the game</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Mystery style */}
            <div
              className="sm:row-span-2 rounded-2xl p-6 flex flex-col justify-between gap-4 border"
              style={{ borderColor: accentBorder, background: "#0d0d0d" }}
            >
              <p className="text-xs font-bold tracking-widest text-white/40 uppercase">Mystery Style</p>
              <p className="chelsea text-2xl font-bold">{detail.mysteryStyle}</p>
              <p className="text-sm text-white/65 leading-relaxed">{detail.mysteryStyleDesc}</p>
              {detail.mysteryNote && (
                <p className="text-xs text-white/40 italic leading-relaxed mt-auto">
                  {detail.mysteryNote}{" "}
                  <span title={detail.mysteryTooltip} className="cursor-help">ℹ</span>
                </p>
              )}
            </div>
            <div
              className="rounded-2xl p-5 flex items-center justify-center border"
              style={{ borderColor: accentBorder, background: "#0d0d0d" }}
            >
              <p className="chelsea text-lg font-bold text-center">Theme: {detail.theme}</p>
            </div>
            <div
              className="rounded-2xl p-5 flex flex-col gap-1 items-center justify-center border"
              style={{ borderColor: accentBorder, background: "#0d0d0d" }}
            >
              <p className="chelsea text-lg font-bold text-center">Set Up: {detail.setUp}</p>
              {detail.setUpDesc && (
                <p className="text-xs text-white/45 text-center leading-relaxed">{detail.setUpDesc}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* --- WHAT YOU GET --- */}
      <section className="bg-black py-14" style={{ overflow: "visible" }}>
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="chelsea text-center text-3xl font-bold mb-10">What you get</h2>
        </div>

        {/* section overflow visible so offset docs aren't clipped */}
        <div className="flex items-stretch justify-center" style={{ overflow: "visible" }}>

          {/* LEFT document stack */}
          <div
            className="img-stack img-stack-left hidden lg:block shrink-0 self-center"
            style={{ width: "341px", height: "440px", zIndex: 1, marginRight: "-60px", marginTop: "-30px", position: "relative" }}
          >
            {/* Back */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={detail.docs.playerBack} alt="" draggable={false}
              className="stack-back absolute inset-0 w-full h-full object-cover" />
            {/* Front */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={detail.docs.playerFront} alt="" draggable={false}
              className="stack-front absolute inset-0 w-full h-full object-cover" />
          </div>

          {/* Center Cards */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl px-4"
            style={{ zIndex: 2 }}
          >
            {/* Player Materials */}
            <div
              className="rounded-2xl p-6 border flex flex-col gap-3"
              style={{ borderColor: accentBorder, background: "#0d0d0d", boxShadow: `0 0 32px 4px ${accentGlow}` }}
            >
              <p className="chelsea text-xl font-bold">Player Materials</p>
              <ul className="space-y-2">
                {detail.playerMaterials.description.map((line) => (
                  <li key={line} className="flex gap-2 text-sm text-white/65 leading-relaxed">
                    <span className="shrink-0 mt-0.5" style={{ color: accentColor }}>•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              {detail.playerMaterials.items.length > 0 && (
                <>
                  <div className="border-t border-dashed mt-1" style={{ borderColor: accentBorder }} />
                  <ol className="space-y-1 list-decimal list-inside mt-auto pt-1">
                    {detail.playerMaterials.items.map((item) => (
                      <li key={item} className="text-sm text-white/70 text-center">{item}</li>
                    ))}
                  </ol>
                </>
              )}
            </div>

            {/* Proctor Materials */}
            <div
              className="rounded-2xl p-6 border flex flex-col gap-3"
              style={{ borderColor: accentBorder, background: "#0d0d0d", boxShadow: `0 0 32px 4px ${accentGlow}` }}
            >
              <p className="chelsea text-xl font-bold">Proctor Materials</p>
              <ul className="space-y-2">
                {detail.proctorMaterials.description.map((line) => (
                  <li key={line} className="flex gap-2 text-sm text-white/65 leading-relaxed">
                    <span className="shrink-0 mt-0.5" style={{ color: accentColor }}>•</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              {detail.proctorMaterials.items.length > 0 && (
                <>
                  <div className="border-t border-dashed mt-1" style={{ borderColor: accentBorder }} />
                  <ol className="space-y-1 list-inside mt-auto pt-1">
                    {detail.proctorMaterials.items.map((item, i) => (
                      <li key={item} className="text-sm text-white/70 text-center">{i + 1}. {item}</li>
                    ))}
                  </ol>
                </>
              )}
              {detail.proctorMaterials.note && (
                <div className="mt-auto pt-2 text-sm text-white/60 text-center leading-relaxed whitespace-pre-line">
                  {detail.proctorMaterials.note}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT document stack */}
          <div
            className="img-stack img-stack-right hidden lg:block shrink-0 self-center"
            style={{ width: "341px", height: "440px", zIndex: 1, marginLeft: "-60px", marginTop: "-30px", position: "relative" }}
          >
            {/* Back */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={detail.docs.proctorBack} alt="" draggable={false}
              className="stack-back absolute inset-0 w-full h-full object-cover" />
            {/* Front */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={detail.docs.proctorFront} alt="" draggable={false}
              className="stack-front absolute inset-0 w-full h-full object-cover" />
          </div>

        </div>
      </section>

      {/* --- EVENT PACKAGES (accordion) --- */}
      <PackagesAccordion packages={detail.packages} />

      {/* Thin accent rule */}
      <div className="h-px w-full" style={{ backgroundColor: accentBorder }} />

      {/* --- FAQ (accordion) --- */}
      <FaqAccordion faq={detail.faq} />

      <SiteFooter />
    </div>
  );
}
