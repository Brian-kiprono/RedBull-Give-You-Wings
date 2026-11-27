import { type FormEvent, useCallback, useState } from 'react';
import { ArrowDown, ArrowUpRight, Bookmark, Check } from 'lucide-react';
import { DisciplineModal } from './components/DisciplineModal';
import { DrinkCanVisual } from './components/DrinkCanVisual';
import { Navbar } from './components/Navbar';
import { VideoBackdrop } from './components/VideoBackdrop';
import {
  ATHLETE_PROOF,
  DISCIPLINES,
  DRINK_VARIANTS,
  type DisciplineCategory,
  type DisciplineItem,
  GLOBAL_EVENTS,
} from './data/redbullData';

const DISCIPLINE_TABS: DisciplineCategory[] = ['All', 'Motorsport', 'Air & Alpine', 'Water'];

export default function App() {
  // Interactive page states
  const [activeCategory, setActiveCategory] = useState<DisciplineCategory>('All');
  const [selectedDiscipline, setSelectedDiscipline] = useState<DisciplineItem | null>(null);
  const [activeDrinkId, setActiveDrinkId] = useState<string>(DRINK_VARIANTS[0].id);
  const [tastingPackIds, setTastingPackIds] = useState<string[]>([]);
  const [savedEventIds, setSavedEventIds] = useState<string[]>([]);

  // Club signup form state
  const [email, setEmail] = useState('');
  const [preferredFocus, setPreferredFocus] = useState('Motorsport');
  const [formError, setFormError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleJoinClick = useCallback(() => {
    const el = document.getElementById('join');
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const filteredDisciplines =
    activeCategory === 'All'
      ? DISCIPLINES
      : DISCIPLINES.filter((item) => item.category === activeCategory);

  const activeDrink =
    DRINK_VARIANTS.find((drink) => drink.id === activeDrinkId) ?? DRINK_VARIANTS[0];

  const isDrinkInPack = tastingPackIds.includes(activeDrink.id);

  const toggleDrinkInPack = (id: string) => {
    setTastingPackIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSaveEvent = (id: string) => {
    setSavedEventIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleClubSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmed)) {
      setFormError('Enter a valid email address to receive 2026 event dispatches.');
      return;
    }
    setFormError('');
    setFormSubmitted(true);
  };

  return (
    <div id="top" className="relative min-h-screen text-slate-50">
      {/* Full-Resolution Uncompressed Muted Video Across the Entire Homepage */}
      <VideoBackdrop />

      <Navbar onJoinClick={handleJoinClick} />

      {/* Main Scrollable Homepage Foreground */}
      <main className="relative z-10">
        {/* 1. Hero Section — Full Viewport Frame Over Crisp Live Video */}
        <section className="mx-auto flex min-h-screen max-w-[1280px] flex-col justify-end px-6 pt-28 pb-24 lg:px-10 lg:pb-28">
          <div className="max-w-3xl">
            <p className="text-sm font-medium tracking-wide text-[#FFCC00]">
              Global Motorsport · Flight · Alpine & Water
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.75rem,6vw,5rem)] font-bold leading-[0.98] tracking-tight text-white [text-wrap:balance]">
              Precision in motion. Wings for every terrain.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Experience the full-resolution Red Bull showcase across tracks, open water, and high-altitude ridgelines—powered by the classic functional formula.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#disciplines"
                className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md bg-[#DB0A40] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B80835] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
              >
                <span>Explore Disciplines</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. Disciplines & Worlds of Action — Asymmetric Bento Grid */}
        <section
          id="disciplines"
          className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-white/15 pb-8">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#FFCC00]">
                01. Worlds of Action
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
                Engineered for split-second execution.
              </h2>
            </div>

            {/* Interactive Category Filter Segmented Controls */}
            <div
              role="tablist"
              aria-label="Filter disciplines by environment"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/15 bg-[#060913]/80 p-1 backdrop-blur-md"
            >
              {DISCIPLINE_TABS.map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(tab)}
                    className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] ${
                      isActive
                        ? 'bg-[#DB0A40] text-white'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {filteredDisciplines.map((item, idx) => {
              const isWide = activeCategory === 'All' && idx === 0;
              return (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border border-white/15 bg-[#060913]/75 p-6 sm:p-8 backdrop-blur-md transition-colors duration-150 hover:border-white/30 ${
                    isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300">
                      <span>{item.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>

                    <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                      {item.summary}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-white/10 pt-5">
                    <div className="grid grid-cols-3 gap-4">
                      {item.specs.map((spec) => (
                        <div key={spec.label}>
                          <div className="text-xs text-slate-400">{spec.label}</div>
                          <div className="mt-1 font-display text-xl font-bold text-white tabular-nums">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4">
                      <span className="text-xs text-slate-300 truncate">
                        {item.athleteLead}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedDiscipline(item)}
                        className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-semibold text-white transition-colors hover:text-[#FFCC00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] rounded-sm"
                      >
                        <span>Inspect Specs</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Beverage Lineup — Interactive Variant & Nutrition Explorer */}
        <section
          id="drinks"
          className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="rounded-xl border border-white/15 bg-[#060913]/80 p-6 sm:p-10 lg:p-12 backdrop-blur-md">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-white/10 pb-8">
              <div>
                <p className="text-sm font-medium text-[#FFCC00]">
                  02. Functional Lineup
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  Vitalizes body and mind.
                </h2>
              </div>

              {/* Interactive Flavor Switcher */}
              <div
                role="tablist"
                aria-label="Select Red Bull edition"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-white/15 bg-white/5 p-1"
              >
                {DRINK_VARIANTS.map((variant) => {
                  const active = variant.id === activeDrink.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveDrinkId(variant.id)}
                      className={`whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] ${
                        active
                          ? 'bg-white text-[#060913]'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {variant.editionLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5 flex flex-col items-center justify-center rounded-lg border border-white/10 bg-[#0A1122]/80 px-6 py-6">
                <DrinkCanVisual variant={activeDrink} />
              </div>

              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-slate-300">
                  {activeDrink.profile}
                </p>
                <h3 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {activeDrink.name}
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                  {activeDrink.description}
                </p>

                {/* Tabular Nutrition Specifications */}
                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-white/10 py-6">
                  <div>
                    <div className="text-xs text-slate-400">Can Volume</div>
                    <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                      {activeDrink.stats.volume}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Caffeine</div>
                    <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                      {activeDrink.stats.caffeine}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Sugars</div>
                    <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                      {activeDrink.stats.sugars}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Energy</div>
                    <div className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
                      {activeDrink.stats.calories}
                    </div>
                  </div>
                </div>

                {/* Clean Inline Ingredient List (No Static Pills) */}
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
                  {activeDrink.keyIngredients.map((ingredient, index) => (
                    <span key={ingredient} className="inline-flex items-center gap-3">
                      <span>{ingredient}</span>
                      {index < activeDrink.keyIngredients.length - 1 && (
                        <span aria-hidden="true" className="text-slate-500">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => toggleDrinkInPack(activeDrink.id)}
                    className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md px-5 py-2.5 text-sm font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] ${
                      isDrinkInPack
                        ? 'border border-white/25 bg-white/15 text-white hover:bg-white/20'
                        : 'bg-[#DB0A40] text-white hover:bg-[#B80835]'
                    }`}
                  >
                    {isDrinkInPack ? (
                      <>
                        <Check className="h-4 w-4 text-[#FFCC00]" />
                        <span>Added to Tasting Pack</span>
                      </>
                    ) : (
                      <span>Add to Tasting Pack</span>
                    )}
                  </button>

                  {tastingPackIds.length > 0 && (
                    <span className="text-sm text-slate-300 tabular-nums">
                      {tastingPackIds.length} {tastingPackIds.length === 1 ? 'edition' : 'editions'} selected
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Athletes & 2026 Global Events — Claim-to-Proof Adjacency */}
        <section
          id="athletes"
          className="mx-auto max-w-[1280px] px-6 py-20 lg:px-10 lg:py-28"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Athlete Voices & Performance Proof */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-white/15 bg-[#060913]/80 p-6 sm:p-8 backdrop-blur-md">
              <div>
                <p className="text-sm font-medium text-[#FFCC00]">
                  03. Athlete Voices
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                  Tested in real competition.
                </h2>

                <div className="mt-8 space-y-8 divide-y divide-white/10">
                  {ATHLETE_PROOF.map((athlete, idx) => (
                    <blockquote key={athlete.name} className={idx > 0 ? 'pt-8' : ''}>
                      <p className="text-base leading-relaxed text-slate-200">
                        “{athlete.quote}”
                      </p>
                      <footer className="mt-4">
                        <div className="text-sm font-semibold text-white">
                          {athlete.name}
                        </div>
                        <div className="mt-0.5 text-xs text-slate-400">
                          {athlete.role} · {athlete.organization}
                        </div>
                        <div className="mt-2 text-xs font-medium text-[#FFCC00] tabular-nums">
                          {athlete.metric}
                        </div>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </div>

            {/* 2026 Event Calendar */}
            <div
              id="events"
              className="lg:col-span-7 rounded-xl border border-white/15 bg-[#060913]/80 p-6 sm:p-8 backdrop-blur-md"
            >
              <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-6">
                <div>
                  <p className="text-sm font-medium text-[#FFCC00]">
                    04. 2026 Calendar
                  </p>
                  <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white">
                    Upcoming global stops.
                  </h2>
                </div>
                <div className="text-sm text-slate-300 tabular-nums">
                  {savedEventIds.length} saved
                </div>
              </div>

              <ul className="divide-y divide-white/10">
                {GLOBAL_EVENTS.map((ev) => {
                  const saved = savedEventIds.includes(ev.id);
                  return (
                    <li
                      key={ev.id}
                      className="flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 tabular-nums">
                          <span>{ev.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ev.discipline}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ev.attendance}</span>
                        </div>
                        <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                          {ev.title}
                        </h3>
                        <p className="mt-0.5 text-sm text-slate-300">{ev.location}</p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 self-start sm:self-center rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00] ${
                          saved
                            ? 'bg-white text-[#060913] hover:bg-slate-200'
                            : 'border border-white/20 bg-white/5 text-white hover:bg-white/15'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                        <span>{saved ? 'Saved' : 'Save Event'}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Club Membership / Event Dispatch Form */}
        <section
          id="join"
          className="mx-auto max-w-[1280px] px-6 pt-12 pb-28 lg:px-10"
        >
          <div className="rounded-xl border border-white/15 bg-[#060913]/85 p-6 sm:p-10 lg:p-12 backdrop-blur-md">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <p className="text-sm font-medium text-[#FFCC00]">
                  05. Red Bull Club
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl [text-wrap:balance]">
                  Get paddock access and live stream alerts.
                </h2>
                <p className="mt-3 max-w-lg text-base text-slate-300">
                  Receive event timetables, driver Q&A invitations, and early tasting pack drops tailored to your favorite discipline.
                </p>
              </div>

              <div className="lg:col-span-6">
                {formSubmitted ? (
                  <div className="rounded-lg border border-white/15 bg-white/5 p-6">
                    <div className="flex items-center gap-2.5 text-base font-semibold text-white">
                      <Check className="h-5 w-5 text-[#FFCC00]" />
                      <span>You are on the 2026 dispatch list.</span>
                    </div>
                    <p className="mt-2 text-sm text-slate-300">
                      Alerts for <span className="font-medium text-white">{preferredFocus}</span> will be sent to{' '}
                      <span className="font-medium text-white">{email}</span>.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setEmail('');
                      }}
                      className="mt-4 text-sm font-semibold text-[#FFCC00] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
                    >
                      Register another address
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleClubSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="club-email"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Email address
                        </label>
                        <input
                          id="club-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="driver@redbull-club.com"
                          className="mt-1.5 w-full rounded-md border border-white/20 bg-[#0A1122] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#FFCC00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="club-focus"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Primary interest
                        </label>
                        <select
                          id="club-focus"
                          value={preferredFocus}
                          onChange={(e) => setPreferredFocus(e.target.value)}
                          className="mt-1.5 w-full rounded-md border border-white/20 bg-[#0A1122] px-3.5 py-2.5 text-sm text-white focus:border-[#FFCC00] focus:outline-none"
                        >
                          <option value="Motorsport">Motorsport</option>
                          <option value="Air & Alpine">Air & Alpine</option>
                          <option value="Water">Cliff Diving & Water</option>
                          <option value="Energy Lineup">Energy Drink Editions</option>
                        </select>
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#FFCC00]">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-[#DB0A40] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#B80835] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
                    >
                      Subscribe to Dispatches
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Quiet Footer */}
          <footer className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="font-display text-xl font-bold text-white">
                Red Bull
              </span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="text-xs text-slate-300">
                Fuschl am See, Austria · 2026 Season
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-300">
              <a href="#disciplines" className="hover:text-white">
                Disciplines
              </a>
              <a href="#drinks" className="hover:text-white">
                Drinks
              </a>
              <a href="#athletes" className="hover:text-white">
                Athletes
              </a>
              <a href="#events" className="hover:text-white">
                Events
              </a>
              <span className="text-slate-400">© 2026 Red Bull Showcase</span>
            </div>
          </footer>
        </section>
      </main>

      {/* Discipline Telemetry Modal */}
      <DisciplineModal
        discipline={selectedDiscipline}
        onClose={() => setSelectedDiscipline(null)}
      />
    </div>
  );
}
