import { useState, type FormEvent } from "react";
import { Bus, Car, CarFront, CarTaxiFront, MessageCircle, Phone, Users } from "lucide-react";
import { bookingMessage, fare, whatsappUrl } from "./logic.js";
import { DEVELOPER, PLACE } from "./site";
import { photo, PhotoStrip, useFx, Words } from "./fx";
import { Band, Faq, Steps } from "./sections";

const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const rupees = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

const icons = { hatch: Car, sedan: CarTaxiFront, suv: CarFront, van: Bus };

function Icon({ id }: { id: string }) {
  const Shape = icons[id as keyof typeof icons] ?? Car;
  return <Shape size={72} strokeWidth={1.2} className="bob text-taxi" aria-hidden />;
}

export default function App() {
  useFx();
  const [routeName, setRoute] = useState(PLACE.routes[0].name);
  const [carId, setCar] = useState("sedan");
  const [round, setRound] = useState(false);
  const route = PLACE.routes.find((r) => r.name === routeName) ?? PLACE.routes[0];
  const car = PLACE.cars.find((c) => c.id === carId) ?? PLACE.cars[0];
  const total = fare(route.km, car.perKm, round);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  const book = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as { name: string; pickup: string; date: string; time: string };
    const trip = { route: route.name, car: car.name, round, total };
    window.open(whatsappUrl(PLACE.phone, bookingMessage(PLACE.name, trip, v)), "_blank", "noopener");
  };

  const pickRoute = (name: string) => {
    setRoute(name);
    document.getElementById("book")?.scrollIntoView();
  };

  return (
    <>
      <div className="progress bg-taxi" aria-hidden />
      <p className="bg-taxi px-4 py-2 text-center text-sm font-semibold">Sample website. Name, address, distances and rates are placeholders.</p>

      <div className="bg-navy text-white">
        <header className="wrap flex items-center justify-between gap-3 py-4">
          <a href="#top" className="flex items-center gap-2 text-xl font-extrabold"><CarFront className="text-taxi" aria-hidden />{PLACE.name}</a>
          <nav className="hidden gap-6 text-sm font-semibold md:flex">
            <a href="#routes">Routes</a><a href="#cars">Cars</a><a href="#contact">Contact</a>
          </nav>
          <a className="btn btn-taxi" href="#book">Book a cab</a>
        </header>

        <section id="top" className="hero-photo py-10 md:py-16 [--shade:linear-gradient(90deg,color-mix(in_oklab,var(--color-navy)_92%,transparent),color-mix(in_oklab,var(--color-navy)_55%,transparent))]">
          <img src={photo("hero")} alt="" fetchPriority="high" />
          <div className="wrap grid items-center gap-10 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="font-semibold text-taxi">{PLACE.tagline}</p>
            <h1 className="mt-4 text-5xl font-extrabold leading-tight tracking-tight md:text-7xl"><Words text="Know the fare" /> <span className="text-taxi"><Words text="before you go." from={3} /></span></h1>
            <p className="mt-5 max-w-md text-lg text-white/75">Choose where you are going and which car. See the estimate, then send the booking on WhatsApp.</p>
            <p className="mt-4 text-sm text-white/75">{PLACE.hoursText}</p>
          </div>

          <form id="book" onSubmit={book} className="grid scroll-mt-4 gap-4 rounded-2xl bg-white p-5 text-ink shadow-xl sm:p-6">
            <label className="label">Going to
              <select className="field" value={routeName} onChange={(e) => setRoute(e.target.value)}>
                {PLACE.routes.map((r) => <option key={r.name} value={r.name}>{r.name} ({r.km} km)</option>)}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="label">Car
                <select className="field" value={carId} onChange={(e) => setCar(e.target.value)}>
                  {PLACE.cars.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label className="label">Trip
                <select className="field" value={round ? "round" : "one"} onChange={(e) => setRound(e.target.value === "round")}>
                  <option value="one">One way</option><option value="round">Round trip</option>
                </select>
              </label>
            </div>
            <p className="rounded-lg bg-navy px-4 py-3 text-white" aria-live="polite">
              <span className="block text-sm text-white/75">Estimated fare</span>
              <strong className="text-3xl text-taxi">{rupees(total)}</strong>
              <span className="block text-sm text-white/75">{route.km * (round ? 2 : 1)} km at Rs {car.perKm} per km. Tolls and parking extra.</span>
            </p>
            <label className="label">Your name<input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" /></label>
            <label className="label">Pickup point<input className="field" name="pickup" required maxLength={120} pattern=".*\S.*" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="label">Date<input className="field" name="date" type="date" required min={today} defaultValue={today} /></label>
              <label className="label">Time<input className="field" name="time" type="time" required defaultValue="06:00" /></label>
            </div>
            <button className="btn btn-taxi" type="submit"><MessageCircle size={18} aria-hidden />Book on WhatsApp</button>
          </form>
          </div>
        </section>
        <div className="road" aria-hidden />
      </div>

      <main>
        <section id="routes" className="wrap py-14">
          <h2 className="title" data-reveal>Popular routes</h2>
          <p className="mt-2 text-muted">One way fare in a sedan. Tap a route to use it.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PLACE.routes.map((r) => (
              <button key={r.name} data-reveal="zoom" type="button" onClick={() => pickRoute(r.name)} className="flex min-h-20 cursor-pointer items-center justify-between gap-3 rounded-xl border border-line bg-white p-5 text-left hover:border-navy">
                <span><strong className="block">Bokaro to {r.name}</strong><span className="text-sm text-muted">About {r.km} km</span></span>
                <strong className="shrink-0 text-lg">{rupees(fare(r.km, PLACE.cars[1].perKm, false))}</strong>
              </button>
            ))}
          </div>
        </section>

      <div className="py-4"><PhotoStrip names={["s1", "s2", "s3", "s4", "s5", "s6"]} /></div>

        <section id="cars" className="wrap py-14">
          <h2 className="title" data-reveal>Our cars</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PLACE.cars.map((c) => (
              <article key={c.id} data-reveal data-tilt className="rounded-xl border border-line bg-white p-5">
                <div className="ph -mx-5 -mt-5 mb-4 grid aspect-[16/9] place-items-center rounded-t-xl [--ph-a:var(--color-navy)] [--ph-b:oklch(42%_0.09_255)]"><Icon id={c.id} /></div>
                <h3 className="mt-3 text-lg font-bold">{c.name}</h3>
                <p className="flex items-center gap-2 text-sm text-muted"><Users size={16} aria-hidden />{c.seats} seats</p>
                <p className="mt-2 font-semibold">Rs {c.perKm} per km</p>
              </article>
            ))}
          </div>
        </section>
        <Steps title="How a ride works" steps={[["Check the fare","Choose the place, car and trip type."],["Send the booking","Add pickup, date and time and send on WhatsApp."],["Ride","The operator confirms and the driver picks you up."]]} />
        <Faq items={[["Is the fare final?","It is an estimate from distance and rate. Tolls and parking are extra."],["Do I pay online?","No. This website takes no payment."],["My place is not in the list.","Message on WhatsApp with the place name and ask for a fare."],["Can I book a round trip?","Yes. Choose round trip and the fare counts both directions."]]} />
        <Band image="s2" title="Where to next?"><a href="#book">Book a cab</a></Band>
      </main>

      <footer id="contact" className="bg-navy pb-24 pt-8 text-sm text-white/80 md:pb-8">
        <div className="wrap flex flex-wrap justify-between gap-3">
          <p><strong className="block text-white">{PLACE.name}</strong>{PLACE.address}</p>
          <p>Website by <a className="font-bold text-taxi underline" href={whatsappUrl(DEVELOPER.phone, `I want a website like ${PLACE.name}.`)} target="_blank" rel="noreferrer">{DEVELOPER.name}</a></p>
        </div>
      </footer>

      <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 flex gap-2 border-t border-line bg-white p-3 md:hidden">
        {PLACE.phone && <a className="btn flex-1" href={`tel:+91${PLACE.phone}`}><Phone size={18} aria-hidden />Call</a>}
        <a className="btn flex-1" href={hello} target="_blank" rel="noreferrer"><MessageCircle size={18} aria-hidden />WhatsApp</a>
        <a className="btn btn-taxi flex-1" href="#book">Book a cab</a>
      </nav>
    </>
  );
}
