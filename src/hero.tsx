import { useState, type FormEvent } from "react";
import { BadgeCheck, Bus, Car, CarFront, CarTaxiFront, MapPin, MessageCircle, Phone, ShieldCheck, Users } from "lucide-react";
import { bookingMessage, fare, whatsappUrl } from "./logic.js";
import { PLACE } from "./site";
import { photo, Words } from "./fx";

const hello = whatsappUrl(PLACE.phone, `Hello ${PLACE.name}, I have a question.`);
const rupees = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;
const carIcon = { hatch: Car, sedan: CarTaxiFront, suv: CarFront, van: Bus };
// A route link from the Rides page opens Home with that route already chosen.
const initialRoute = PLACE.routes.find((r) => r.name === new URLSearchParams(location.search).get("route"))?.name ?? PLACE.routes[0].name;

const initialCar = PLACE.cars.find((c) => c.id === new URLSearchParams(location.search).get("car"))?.id ?? "sedan";

const TRUST = [
  [BadgeCheck, "Fare shown before you book"],
  [MessageCircle, "Booking goes to WhatsApp"],
  [ShieldCheck, "No online payment"],
  [MapPin, "Drivers who know Bokaro roads"],
] as const;

/** Home hero: promise, quick route picks and the fare and booking card. */
export function Hero() {
  const [routeName, setRoute] = useState(initialRoute);
  const [carId, setCar] = useState(initialCar);
  const [round, setRound] = useState(false);
  const route = PLACE.routes.find((r) => r.name === routeName) ?? PLACE.routes[0];
  const car = PLACE.cars.find((c) => c.id === carId) ?? PLACE.cars[0];
  const total = fare(route.km, car.perKm, round);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

  const book = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget)) as { name: string; pickup: string; date: string; time: string };
    window.open(whatsappUrl(PLACE.phone, bookingMessage(PLACE.name, { route: route.name, car: car.name, round, total }, v)), "_blank", "noopener");
  };

  return (
    <div className="bg-navy text-white">
      <section className="hero-photo hero2 py-10 md:py-16 [--shade:linear-gradient(100deg,color-mix(in_oklab,var(--color-navy)_94%,transparent),color-mix(in_oklab,var(--color-navy)_62%,transparent)_60%,color-mix(in_oklab,var(--color-navy)_45%,transparent))]">
        <img src={photo("hero")} alt="" width={1600} height={1067} fetchPriority="high" />
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          <div>
            <p className="live-pill"><span className="live-dot" aria-hidden />{PLACE.hoursText}</p>
            <p className="mt-5 font-semibold text-taxi">{PLACE.tagline}</p>
            <h1 className="mt-3 text-5xl font-extrabold leading-tight tracking-tight md:text-7xl"><Words text="Know the fare" /> <span className="text-taxi"><Words text="before you go." from={3} /></span></h1>
            <p className="mt-5 max-w-lg text-lg text-white/80">Choose where you are going and which car. See the estimate, then send the booking on WhatsApp.</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-taxi" href="#book">Check my fare</a>
              <a className="btn btn-ghost" href={PLACE.phone ? `tel:+91${PLACE.phone}` : hello} {...(PLACE.phone ? {} : { target: "_blank", rel: "noreferrer" })}>
                {PLACE.phone ? <Phone size={18} aria-hidden /> : <MessageCircle size={18} aria-hidden />}{PLACE.phone ? "Call us" : "Ask on WhatsApp"}
                {!PLACE.phone && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </div>

            <div className="mt-8" role="group" aria-label="Popular destinations">
              <p className="text-sm font-semibold text-white/75">Popular trips from Bokaro</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {PLACE.routes.map((r) => (
                  <button key={r.name} type="button" className="hchip" aria-pressed={r.name === routeName} onClick={() => setRoute(r.name)}>{r.name}</button>
                ))}
              </div>
            </div>

            <ul className="trust mt-8">
              {TRUST.map(([Icon, text]) => <li key={text}><Icon size={18} aria-hidden />{text}</li>)}
            </ul>
          </div>

          <form id="book" aria-label="Book a cab" onSubmit={book} className="hcard scroll-mt-20 text-ink">
            <div>
              <h2 className="text-2xl font-extrabold">Plan your ride</h2>
              <p className="text-sm text-muted">Fare first. Booking goes to WhatsApp.</p>
            </div>

            <label className="label">Going to
              <select className="field" value={routeName} onChange={(e) => setRoute(e.target.value)}>
                {PLACE.routes.map((r) => <option key={r.name} value={r.name}>{r.name} ({r.km} km)</option>)}
              </select>
            </label>

            <fieldset className="grid gap-2">
              <legend className="mb-1 text-sm font-semibold">Car</legend>
              <div className="opt-grid">
                {PLACE.cars.map((c) => {
                  const Icon = carIcon[c.id as keyof typeof carIcon] ?? Car;
                  return (
                    <label key={c.id} className="opt">
                      <input type="radio" name="car" value={c.id} checked={c.id === carId} onChange={() => setCar(c.id)} />
                      <Icon size={22} aria-hidden />
                      <span className="font-bold">{c.name}</span>
                      <span className="text-xs text-muted"><Users size={12} className="inline" aria-hidden /> {c.seats} seats · Rs {c.perKm}/km</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <fieldset>
              <legend className="mb-1 text-sm font-semibold">Trip</legend>
              <div className="seg">
                {[["One way", false], ["Round trip", true]].map(([label, value]) => (
                  <label key={String(label)}><input type="radio" name="trip" checked={round === value} onChange={() => setRound(value as boolean)} /><span>{label}</span></label>
                ))}
              </div>
            </fieldset>

            <p className="fare-box" aria-live="polite" aria-atomic="true">
              <span className="block text-sm text-white/75">Estimated fare</span>
              <strong key={total} className="fare-num">{rupees(total)}</strong>
              <span className="block text-sm text-white/75">{route.km * (round ? 2 : 1)} km at Rs {car.perKm} per km. Tolls and parking extra.</span>
            </p>

            <label className="label">Your name<input className="field" name="name" required maxLength={60} pattern=".*\S.*" autoComplete="name" /></label>
            <label className="label">Pickup point<input className="field" name="pickup" required maxLength={120} pattern=".*\S.*" /></label>
            <div className="grid grid-cols-2 gap-3">
              <label className="label">Date<input className="field" name="date" type="date" required min={today} defaultValue={today} /></label>
              <label className="label">Time<input className="field" name="time" type="time" required defaultValue="06:00" /></label>
            </div>
            <button className="btn btn-taxi" type="submit"><MessageCircle size={18} aria-hidden />Book on WhatsApp<span className="sr-only"> (opens in a new tab)</span></button>
          </form>
        </div>
      </section>
      <div className="road" aria-hidden />
    </div>
  );
}
