import { useCallback, useEffect, useState } from "react";

const GRENZE_GOTISCH = { fontFamily: "'Grenze Gotisch', serif" };
const ROBOTO_SERIF = { fontFamily: "'Roboto Serif', serif" };

const FFTFH_IMAGES = [
  {
    src: "/images/FFTFH-1.JPG",
    alt: "Fables from the Frost Hag resting atop a stack of mythology books",
  },
  {
    src: "/images/FFTFH-2.JPG",
    alt: "Fables from the Frost Hag open to an illustrated page, resting atop mythology books",
  },
  {
    src: "/images/FFTFH-layout.jpg",
    alt: "Five copies of Fables from the Frost Hag, each with a different leather cover color",
  },
  {
    src: "/images/FFTFH-page.jpg",
    alt: "An illustrated spread from Fables from the Frost Hag, featuring the Cailleach, Queen of Winter",
  },
];

const FablesZineCarousel = () => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setCurrent((i) => (i + 1) % FFTFH_IMAGES.length),
    [],
  );
  const prev = useCallback(
    () => setCurrent((i) => (i - 1 + FFTFH_IMAGES.length) % FFTFH_IMAGES.length),
    [],
  );

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  return (
    <div
      className="sm:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative overflow-hidden rounded-lg bg-black/20 h-[320px] sm:h-[440px]">
        <img
          src={FFTFH_IMAGES[current].src}
          alt={FFTFH_IMAGES[current].alt}
          className="w-full h-full object-contain object-center"
        />
        <button
          type="button"
          onClick={prev}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 -translate-y-1/2 text-3xl leading-none opacity-70 hover:opacity-100 transition-opacity cursor-pointer [text-shadow:0_2px_6px_rgba(0,0,0,0.6)]"
          style={{ color: "var(--text)" }}
        >
          ‹
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next image"
          className="absolute right-2 top-1/2 -translate-y-1/2 text-3xl leading-none opacity-70 hover:opacity-100 transition-opacity cursor-pointer [text-shadow:0_2px_6px_rgba(0,0,0,0.6)]"
          style={{ color: "var(--text)" }}
        >
          ›
        </button>
      </div>

      <div className="flex gap-2 justify-center mt-4">
        {FFTFH_IMAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setCurrent(i)}
            aria-label={`Go to image ${i + 1}`}
            className="w-2 h-2 rounded-full transition-opacity cursor-pointer"
            style={{
              backgroundColor: "var(--text)",
              opacity: i === current ? 1 : 0.35,
            }}
          />
        ))}
      </div>
    </div>
  );
};

type PurchaseOption = {
  id: string;
  name: string;
  price: string;
  note?: string;
  description: string;
  link: string;
};

const PURCHASE_OPTIONS: PurchaseOption[] = [
  {
    id: "leather",
    name: "Leather-Bound Limited Edition",
    price: "$25",
    note: "Only 10 made.",
    description:
      "Hand-stitched by Niki in her Toronto studio and wrapped in a cover of upcycled leather scraps. No two covers are alike. A small heirloom for your shelf, or a gift for someone who keeps the old stories alive.",
    link: "https://buy.stripe.com/eVq7sK4K7faVfiI5GV7Zu0c",
  },
  {
    id: "handbound",
    name: "Hand-Bound Edition",
    price: "$20",
    description:
      "The same pages and illustrations, stitched by hand with waxed thread and left without a cover. Made to order.",
    link: "https://buy.stripe.com/dRmfZgfoLbYJ9Yo2uJ7Zu0d",
  },
  {
    id: "print-at-home",
    name: "Print-at-Home Bundle",
    price: "$10",
    description:
      "A PDF booklet plus a one-page fold zine, ready to print, fold, and share. Delivered to your inbox after purchase. For personal use only.",
    link: "https://buy.stripe.com/dRm7sK4K73sd1rS1qF7Zu0e",
  },
];

const FablesZine = () => {
  return (
    <div className="flex flex-col gap-16">
      <div className="relative left-1/2 right-1/2 -mx-[50vw] w-screen overflow-hidden flex items-end justify-center aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] pb-10 px-6">
        <img
          src="/images/FablesFromTheFrostHag.jpg"
          alt="Fables from the Frost Hag, two hand-bound leather zines"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="relative z-10 text-center max-w-2xl [text-shadow:0_2px_8px_rgba(0,0,0,0.8)]">
          <h2 className="mt-0 mb-0 text-6xl" style={GRENZE_GOTISCH}>
            Fables from the Frost Hag
          </h2>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("purchase")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="block w-64 mx-auto mt-8 border-2 border-[#fd7e01] bg-[#fd7e01]/25 text-[#fd7e01] rounded-xl font-bold py-3 hover:opacity-90 transition-opacity cursor-pointer [filter:drop-shadow(0_2px_8px_rgba(0,0,0,0.6))]"
          >
            Purchase
          </button>
        </div>
      </div>

      <div>
        <h3 className="mt-0" style={GRENZE_GOTISCH}>
          Gather round, children...
        </h3>
        <p className="italic" style={ROBOTO_SERIF}>
          "As the Northern night descends upon us, we turn towards the tales
          that gather dust in the sunlight. For winter comes with the wisdom
          of the ancient."
        </p>
        <p>
          Written by Clementina Consens, Illustrated and hand-bound by Niki
          McFadden, <strong><em>Fables from the Frost Hag</em></strong> is a
          zine dedicated to the folklore associated with the winter months.
          Gathered from Gaelic, Anishinaabe, Slavic, and Scandinavian stories,
          these tales share a common thread: that winter is a time for
          reflection, respect, and reciprocity with the land and the beings
          we share it with.
        </p>
        <h4 className="mt-6">Materials</h4>
        <ul>
          <li>100g acid-free paper</li>
          <li>Upcycled leather scraps (Limited Edition only)</li>
          <li>Waxed thread</li>
        </ul>
      </div>

      <FablesZineCarousel />

      <div id="purchase" className="sm:scroll-mt-28">
        <h3 className="mt-0">Purchase</h3>
        <div className="flex flex-col gap-6">
          {PURCHASE_OPTIONS.map((option) => (
            <div
              key={option.id}
              className="flex flex-col gap-2 p-6 rounded-xl border-2 border-[--text]/30"
            >
              <div className="flex items-baseline justify-between gap-4 flex-wrap">
                <h4 className="mt-0 mb-0">{option.name}</h4>
                <span className="text-xl font-bold">{option.price}</span>
              </div>
              {option.note && (
                <p className="italic mb-0 opacity-80">{option.note}</p>
              )}
              <p className="mb-2">{option.description}</p>
              <a
                href={option.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-64 text-center bg-[#fd7e01] text-[--background] rounded-xl font-bold py-3 hover:opacity-90 transition-opacity cursor-pointer !no-underline"
              >
                Purchase
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FablesZine;
