import { Bus, Car, CarFront, CarTaxiFront, Heart, Mountain, Plane, Route, TrainFront, Users } from "lucide-react";
import { fare } from "./logic.js";
import { PLACE } from "./site";
import { href } from "./nav";
import { MiniTaxi } from "./minitaxi";
import { TRIP_ART } from "./tripart";

const rupees = (n: number) => `Rs ${n.toLocaleString("en-IN")}`;

/** Shared by Home and About. */
export const FAQ_ITEMS: [string, string][] = [
  ["Is the fare final?", "It is an estimate from distance and rate. Tolls and parking are extra."],
  ["Do I pay online?", "No. This website takes no payment."],
  ["My place is not in the list.", "Message on WhatsApp with the place name and ask for a fare."],
  ["Can I book a round trip?", "Yes. Choose round trip and the fare counts both directions."],
];

const KINDS = [
  [TRIP_ART.Airport, Plane, "Airport drops", `${PLACE.routes[0].name}, with the fare shown first.`],
  [TRIP_ART.Station, TrainFront, "Station pickups", `${PLACE.routes[1].name} and other stations.`],
  [TRIP_ART.Wedding, Heart, "Weddings", "Cars for the family and the guests."],
  [TRIP_ART.Weekend, Mountain, "Weekend trips", `${PLACE.routes[2].name}, ${PLACE.routes[3].name} and other short breaks.`],
  [TRIP_ART.Outstation, Route, "Outstation", `${PLACE.routes[4].name} and beyond, one way or round trip.`],
] as const;

/** What the operator does, as picture cards. */
export function TripKinds() {
  return (
    <section className="wrap py-14">
      <h2 className="title" data-reveal>Trips we do</h2>
      <p className="mt-2 text-muted" data-reveal>From a quick airport drop to a weekend away.</p>
      <ul className="trips">
        {KINDS.map(([Art, Icon, title, text]) => (
          <li key={title} data-reveal data-tilt>
            <div className="trip-art"><Art /><span className="trip-badge"><Icon size={18} aria-hidden /></span></div>
            <div className="trip-body">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const icons = { hatch: Car, sedan: CarTaxiFront, suv: CarFront, van: Bus };
const BEST_FOR: Record<string, string> = { hatch: "One or two people", sedan: "A small family", suv: "Family trips with luggage", van: "Groups and tours" };

/** The four cars, each with a sample fare and a link that opens the booking form with that car chosen. */
export function Fleet({ title = "Pick your car", showAll = true }: { title?: string; showAll?: boolean }) {
  const sample = PLACE.routes[0];
  return (
    <section className="wrap py-14">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="title" data-reveal>{title}</h2>
          <p className="mt-2 text-muted" data-reveal>Same clear rate per km, whichever car you choose.</p>
        </div>
        {showAll && <a className="btn" href={href("rides/")}>All routes and cars</a>}
      </div>
      <div className="fleet-row" role="region" aria-label="Cars, swipe sideways on a phone" tabIndex={0}>
        {PLACE.cars.map((c) => {
          const Icon = icons[c.id as keyof typeof icons] ?? Car;
          return (
            <article key={c.id} className="fleet" data-reveal data-tilt>
              <div className="fleet-top"><Icon size={84} strokeWidth={1.1} className="bob" aria-hidden /></div>
              <div className="fleet-body">
                <h3 className="text-xl font-extrabold">{c.name}</h3>
                <p className="text-sm text-muted">{BEST_FOR[c.id]}</p>
                <dl className="fleet-facts">
                  <div><dt>Seats</dt><dd><Users size={14} aria-hidden /> {c.seats}</dd></div>
                  <div><dt>Rate</dt><dd>Rs {c.perKm}/km</dd></div>
                </dl>
                <p className="fleet-sample">To {sample.name}: <strong>{rupees(fare(sample.km, c.perKm, false))}</strong></p>
                <a className="btn btn-taxi w-full" href={href(`?car=${c.id}#book`)}>Book {c.name}</a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/**
 * "How a ride works". Where the browser supports scroll-driven animation (and the screen is big enough), the section pins to the
 * screen and a taxi drives along the road, lighting each step as it arrives. Everywhere else it is a plain row of three cards.
 */
export function RideJourney({ title, steps }: { title: string; steps: [string, string][] }) {
  return (
    <section className="journey">
      <div className="journey-pin wrap">
        <div>
          <h2 className="title" data-reveal>{title}</h2>
          <p className="journey-hint">Keep scrolling. The taxi shows each step.</p>
        </div>
        <div className="journey-road" aria-hidden>
          <i className="jr-line" /><i className="jr-fill" />
          <span className="jr-taxi"><MiniTaxi id="journey" /></span>
        </div>
        <ol className="steps">
          {steps.map(([head, text], i) => (
            <li key={head}>
              <span className="step-no">{i + 1}</span>
              <h3>{head}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
