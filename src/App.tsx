import { CarFront, MessageCircle, Phone } from "lucide-react";
import { whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { photo, PhotoStrip, useFx, Words } from "./fx";
import { Band, Faq } from "./sections";
import { PhotoWall } from "./gallery";
import { ContactMain } from "./contact";
import { href, page } from "./nav";
import { MiniTaxi } from "./minitaxi";
import { Marquee, Stats, useFlair } from "./flair";
import { TripMap, STATS, WORDS } from "./extras";
import { Hero } from "./hero";
import { Fleet, RideJourney, TripKinds, FAQ_ITEMS } from "./home";
import { RoutePlanner } from "./rides";
import { Promises, Reach, Story } from "./about";

const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(PLACE.mapQuery)}`;
const NAV = [["Home", ""], ["Routes and cars", "rides/"], ["About", "about/"], ["Gallery", "gallery/"], ["Contact", "contact/"]] as const;
const current = { home: "", main: "rides/", about: "about/", gallery: "gallery/", contact: "contact/" }[page];

export default function App() {
  useFx();
  useFlair();

  const Head = ({ title, text, image }: { title: string; text: string; image: string }) => (
    <section className="hero-photo flex min-h-[34svh] items-center bg-navy py-12 text-white [--shade:linear-gradient(90deg,color-mix(in_oklab,var(--color-navy)_92%,transparent),color-mix(in_oklab,var(--color-navy)_55%,transparent))]">
      <img src={photo(image)} alt="" fetchPriority="high" />
      <div className="wrap relative">
        <h1 className="text-5xl font-extrabold leading-tight md:text-7xl"><Words text={title} /></h1>
        <p className="mt-3 max-w-xl text-lg text-white/80">{text}</p>
      </div>
    </section>
  );

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <header className="site-head sticky top-0 z-20 bg-navy/95 text-white backdrop-blur">
        <div className="wrap flex items-center justify-between gap-3 py-3">
          <a href={href("")} className="logo flex items-center gap-2 text-xl font-extrabold"><CarFront className="logo-car text-taxi" aria-hidden />{PLACE.name}</a>
          <nav aria-label="Pages" className="hidden gap-6 text-sm font-semibold md:flex">
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
          </nav>
          <a className="btn btn-taxi" href={page === "home" ? "#book" : href("#book")}>Book a cab</a>
        </div>
        <nav aria-label="Pages (phone)" className="wrap flex gap-5 overflow-x-auto pb-2 text-sm font-bold whitespace-nowrap md:hidden">
          {NAV.map(([label, slug]) => <a key={label} href={href(slug)} aria-current={slug === current ? "page" : undefined} className="navlink">{label}</a>)}
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        {page === "home" && (
          <>
            <Hero />

      <div className="py-4"><PhotoStrip names={["s1", "s2", "s3", "s4", "s5", "s6"]} /></div>

        <Stats items={STATS} />
        <TripKinds />
        <TripMap />
        <Fleet />
        <Marquee words={WORDS} />

        <RideJourney title="How a ride works" steps={[["Check the fare","Choose the place, car and trip type."],["Send the booking","Add pickup, date and time and send on WhatsApp."],["Ride","The operator confirms and the driver picks you up."]]} />
            <Faq items={FAQ_ITEMS} />
            <Band image="s2" title="Ready for your ride?"><a href="#book">Book a cab</a><a href={hello} target="_blank" rel="noreferrer">Ask on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></Band>
          </>
        )}

        {page === "main" && (
          <>
            <Head title="Routes and cars" text="Fares by route and car, worked out from distance before you book." image="s3" />
            <RoutePlanner />
            <Fleet title="Our cars" showAll={false} />
            <Band image="s3" title="Place not on the list?"><a href={hello} target="_blank" rel="noreferrer">Ask for a fare<span className="sr-only"> (opens in a new tab)</span></a><a href={href("#book")}>Book a cab</a></Band>
          </>
        )}

        {page === "about" && (
          <>
            <Head title="About us" text="Local drivers, clear fares, no surprises." image="s4" />
            <Story />
            <Promises />
            <Stats items={STATS} />
            <Reach whatsapp={hello} />
            <Faq items={FAQ_ITEMS} />
            <Band image="s4" title="Talk to us"><a href={href("#book")}>Book a cab</a><a href={href("contact/")}>Contact</a></Band>
          </>
        )}

        {page === "gallery" && (
          <>
            <Head title="Gallery" text="Roads, hills and forest lanes. Tap a photo to see it large." image="s6" />
            <PhotoWall />
            <Band image="hero" title="Ready for the road?"><a href={href("#book")}>Book a cab</a><a href={hello} target="_blank" rel="noreferrer">Ask on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></Band>
          </>
        )}

        {page === "contact" && (
          <>
            <Head title="Contact" text="Ask a question, book on WhatsApp or find our office." image="s6" />
            <ContactMain hello={hello} directions={directions} />
            <Faq items={FAQ_ITEMS} />
            <Band image="s2" title="Where to next?"><a href={href("#book")}>Book a cab</a></Band>
          </>
        )}
      </main>

      <footer className="site-foot bg-navy pb-24 text-sm text-white/80 md:pb-8">
        <div className="foot-road" aria-hidden><span className="foot-taxi"><MiniTaxi id="foot" /></span></div>
        <div className="wrap grid gap-6 pt-8 md:grid-cols-3">
          <div data-reveal>
            <p className="text-lg font-extrabold text-white">{PLACE.name}</p>
            <p>{PLACE.tagline}</p>
            <p className="mt-2">{PLACE.hoursText}</p>
          </div>
          <nav aria-label="Footer pages" className="flex flex-wrap gap-x-5 gap-y-1" data-reveal>
            {NAV.map(([label, slug]) => <a key={label} href={href(slug)} className="flink">{label}</a>)}
          </nav>
          <p className="md:text-right" data-reveal>Website by <a className="font-bold text-taxi underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}<span className="sr-only"> (opens in a new tab)</span></a></p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="quickbar fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
        <a className="btn btn-taxi flex-1" href={page === "home" ? "#book" : href("#book")}>Book a cab</a>
      </nav>
    </>
  );
}
