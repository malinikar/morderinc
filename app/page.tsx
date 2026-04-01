import Image from "next/image";
import { Star } from "lucide-react";
import { playSteps, games } from "@/constants";
import BasicsCarousel from "@/app/components/BasicsCarousel";
import Navbar from "@/app/components/Navbar";
import SiteFooter from "@/app/components/SiteFooter";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section id="home" className="relative pt-[72px] bg-black overflow-hidden">
        {/* Sprocket strip - top */}
        <div className="w-full" style={{ height: "23px", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='31' height='23'%3E%3Crect x='0' y='6' width='20' height='11' rx='3' fill='rgba(255%2C255%2C255%2C0.2)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat-x", backgroundPosition: "8px 0" }} />

        {/* Film frames grid - two rows, row 1 offset left by half a column */}
        <div className="bg-black overflow-hidden px-3 flex flex-col gap-3">
          <div className="flex gap-3" style={{ width: "133.34%", marginLeft: "-16.67%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/experiences/image 3.png" alt="" className="flex-1 min-w-0 rounded-xl h-44 sm:h-56 lg:h-64 object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/experiences/image 1.png" alt="" className="flex-1 min-w-0 rounded-xl h-44 sm:h-56 lg:h-64 object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/experiences/image 5.png" alt="" className="flex-1 min-w-0 rounded-xl h-44 sm:h-56 lg:h-64 object-cover" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/experiences/image 4.png" alt="" className="flex-1 min-w-0 rounded-xl h-44 sm:h-56 lg:h-64 object-cover" />
          </div>

          {/* Row 2 */}
          <div className="flex gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/experiences/image 6.png" alt="" className="flex-1 min-w-0 rounded-xl h-44 sm:h-56 lg:h-64 object-cover" />
            {/* centre cell = headline */}
            <div className="flex-1 min-w-0 rounded-xl bg-black h-44 sm:h-56 lg:h-64 flex flex-col items-center justify-center gap-4 px-4 text-center border border-white/10">
              <p className="text-sm text-white/80 leading-snug">
                Unforgettable night-long immersive<br />murder mystery experiences
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <a
                  href="#how-to-play"
                  className="rounded-full px-5 py-2 text-xs font-semibold text-white border border-[#FF0080] bg-[#FF0080] transition-all duration-200 hover:bg-black hover:shadow-[0_0_0_2px_#FF0080,_0_0_16px_4px_rgba(255,0,128,0.55)]"
                >
                  How to Play
                </a>
                <a
                  href="#experiences"
                  className="rounded-full px-5 py-2 text-xs font-semibold text-white border border-[#1500FF] bg-transparent transition-all duration-200 hover:bg-black hover:shadow-[0_0_0_2px_#1500FF,_0_0_16px_4px_rgba(21,0,255,0.55)]"
                >
                  Browse Available Games
                </a>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/experiences/image 9.png" alt="" className="flex-1 min-w-0 rounded-xl h-44 sm:h-56 lg:h-64 object-cover" />
          </div>
        </div>

        {/* Sprocket strip - bottom */}
        <div className="w-full" style={{ height: "23px", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='31' height='23'%3E%3Crect x='0' y='6' width='20' height='11' rx='3' fill='rgba(255%2C255%2C255%2C0.2)'/%3E%3C/svg%3E\")", backgroundRepeat: "repeat-x", backgroundPosition: "8px 0" }} />

        {/* Title overlay spanning both rows */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none" style={{ top: "72px" }}>
          <h1 className="flex flex-col items-center leading-none text-center drop-shadow-[0_2px_20px_rgba(0,0,0,0.9)]">
            <span className="text-5xl sm:text-7xl lg:text-8xl tracking-tight" style={{ fontFamily: "var(--font-chelsea)" }}>
              <span style={{ color: "var(--pink)" }}>M</span>ORDER
            </span>
            <span className="text-lg sm:text-2xl tracking-[0.6em] text-white/90 -mt-1" style={{ fontFamily: "var(--font-chelsea)" }}>inc.</span>
          </h1>
        </div>

        {/* Thin pink rule separating hero from next section */}
        <div className="h-1 w-full" style={{ backgroundColor: "var(--pink)" }} />
      </section>

      {/* --- KNOW THE BASICS --- */}
      <BasicsCarousel />

      {/* --- HOW TO PLAY --- */}
      <section id="how-to-play" className="bg-black px-6 py-14">
        <h2 className="chelsea text-center text-3xl font-bold mb-8">How to Play</h2>

        {/* Step 1 */}
        <div
          className="flex items-center justify-center gap-5 rounded-full py-4 px-8 mb-8 max-w-2xl mx-auto"
          style={{ backgroundColor: "var(--pink)" }}
        >
          <Star className="size-5 fill-white text-white shrink-0" />
          <span className="font-semibold tracking-wide text-sm sm:text-base text-center">
            STEP 1.&nbsp;&nbsp;Choose and schedule your game
          </span>
          <Star className="size-5 fill-white text-white shrink-0" />
        </div>

        {/* Steps 2-5 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {playSteps.map(({ num, Icon, title, desc }) => (
            <div key={num} className="step-card flex flex-col gap-3 p-5">
              <span className="text-xs font-bold tracking-wide" style={{ color: "var(--pink)" }}>
                {num}
              </span>
              <Icon className="size-8 text-white" />
              <p className="font-semibold leading-tight text-sm">{title}</p>
              <p className="text-xs text-white/55 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* --- AVAILABLE GAMES --- */}
      <section id="experiences" className="bg-black px-6 py-14">
        <h2 className="chelsea text-center text-3xl font-bold mb-2">Available Games</h2>
        <p className="text-center text-sm text-white/55 mb-10">
          Be among the first to experience these immersive mysteries! More to come!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {games.map((game) => (
            <article
              key={game.id}
              className={`relative flex flex-col rounded-3xl overflow-hidden ${
                game.id === "meadows" ? "game-card-meadows" : "game-card-stratos"
              }`}
            >
              {/* Added glow */}
              <div
                className="absolute inset-0 opacity-25 pointer-events-none"
                style={{
                  background:
                    game.id === "meadows"
                      ? "radial-gradient(circle at 35% 30%, rgba(255,120,0,0.5), transparent 55%)"
                      : "radial-gradient(circle at 65% 25%, rgba(80,80,255,0.5), transparent 55%)",
                }}
              />

              {/* Image with hover overlay */}
              <a href={game.href} className="relative block group overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/50 transition-colors duration-300">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm font-bold tracking-[0.25em] border border-white px-5 py-2">
                    LEARN MORE
                  </span>
                </div>
              </a>

              {/* Content */}
              <div className="relative flex flex-col justify-between flex-1 p-8 gap-6">
                <div className="flex flex-col gap-4">
                  <h3 className="chelsea text-2xl font-bold">{game.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{game.story}</p>
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                  {[
                    ["Setting", game.setting],
                    ["Difficulty", game.difficulty],
                    ["Duration", game.duration],
                    ["Party Size", game.partySize],
                  ].map(([label, val]) => (
                    <div key={label}>
                      <dt className="text-[10px] uppercase tracking-widest text-white/40">{label}</dt>
                      <dd className="text-white/80">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* -- PLAN YOUR MORDER -- */}
      <section id="contact" className="bg-black px-6 py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left */}
          <div className="space-y-5">
            <h2 className="chelsea text-4xl font-bold leading-tight">
              Plan your Morder<br />today!
            </h2>
            <p className="text-white/70 text-sm">No experience required!</p>
            <p className="text-sm text-white/70">
              Use our form for inquiries and we&apos;ll get back to you 
            </p>
            <div className="text-sm text-white/70 space-y-2">
              <p>If you&apos;re already interested in</p>
              <ul className="list-disc list-inside ml-2 space-y-1">
                <li>Social Deduction Games
                  <ul className="list-disc list-inside ml-4 mt-1 space-y-0.5">
                    <li>Murder Mysteries</li>
                    <li>Dungeons &amp; Dragons</li>
                    <li>Immersive Theater</li>
                  </ul>
                </li>
                <li>Unique Group Bonding Activities</li>
              </ul>
              <p className="pt-1">then you won&apos;t want to miss out on our experiences!</p>
            </div>
          </div>

          {/* Right - form */}
          <form className="form-card p-8 space-y-4" style={{ border: "1px solid rgba(21,0,255,0.6)", boxShadow: "0 0 36px 8px rgba(21,0,255,0.32)" }}>
            <p className="text-xs text-right text-white/45">* indicates a required field</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-1 flex flex-col gap-1">
                <label className="text-xs text-white/55">Full Name*</label>
                <input type="text" placeholder="FirstName LastName" className="form-input" />
              </div>
              <div className="sm:col-span-1 flex flex-col gap-1">
                <label className="text-xs text-white/55">Event date*</label>
                <input type="date" className="form-input" style={{ colorScheme: "dark" }} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-white/55">Available from*</label>
                <input type="time" className="form-input" style={{ colorScheme: "dark" }} />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-white/55">Available until</label>
                <input type="time" className="form-input" style={{ colorScheme: "dark" }} />
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-xs text-white/55">Email*</label>
                <input type="email" placeholder="email@domain.com" className="form-input" />
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-xs text-white/55">Interested in:</label>
                <div className="flex flex-wrap gap-5 text-sm text-white/70">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" style={{ accentColor: "var(--blue)" }} />
                    Murder in the Meadows
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" style={{ accentColor: "var(--blue)" }} />
                    Sunrise on the Stratos
                  </label>
                </div>
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-xs text-white/55">Phone Number*</label>
                <input type="tel" placeholder="(000) 000-0000" className="form-input" />
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-xs text-white/55">Message*</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your event! Specify if you want a self-run experience package or to book with our team, or want to be contacted by our sales rep to discuss your options."
                  className="form-input resize-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-white/55">Player Count</label>
                <input type="number" placeholder="Number" className="form-input" />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs text-white/55">Total Attendees</label>
                <input type="number" placeholder="Number" className="form-input" />
              </div>
              <div className="sm:col-span-2 flex flex-col gap-1">
                <label className="text-xs text-white/55">Location</label>
                <input type="text" placeholder="City, State, Country" className="form-input" />
              </div>
              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="w-full rounded-full py-3 text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:brightness-125"
                  style={{ backgroundColor: "var(--blue)" }}
                >
                  Submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* -- FOOTER -- */}
      <SiteFooter />

    </div>
  );
}
