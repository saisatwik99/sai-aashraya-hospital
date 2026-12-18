import Image from "next/image";
import corridor from "@/assets/gallery/corridor.webp";
import dining from "@/assets/gallery/dining.webp";
import facade from "@/assets/gallery/facade.webp";
import paediatricICU from "@/assets/gallery/paediatric-icu.webp";
import theatre from "@/assets/gallery/theatre.webp";
import ward from "@/assets/gallery/ward.webp";
import { sectionGap } from "../styles";

// SASSH presentation, April 2026, slide 23. These are progress photographs, not operational wards.
const photographs = [
  { image: facade, title: "Front façade", alt: "The hospital entrance and grounds seen from above." },
  { image: corridor, title: "Hospital corridor", alt: "Daylight at the end of a corridor lined with patient rooms." },
  { image: ward, title: "Ward", alt: "Beds arranged along the two walls of a sunlit ward." },
  { image: paediatricICU, title: "Paediatric intensive care unit", alt: "Rows of cots beneath the wall-mounted service panels." },
  { image: theatre, title: "Operation theatre", alt: "Theatre equipment still in protective wrapping during installation." },
  { image: dining, title: "Dining area", alt: "Long tables and benches being set up in the dining hall." },
];

export function Gallery() {
  return (
    <section className="wrap pb-20 sm:pb-28" aria-labelledby="gallery-title" id="gallery">
      <div className="split border-t border-line pt-12">
        <div>
          <p className="label">Photo gallery · January 2026</p>
          <h2 id="gallery-title" className="display-l mt-4">Inside the hospital</h2>
        </div>
        <p className="lead muted max-w-[30rem]">
          A glimpse of the hospital as the wards, theatres and spaces for families were being prepared in Vemagal.
        </p>
      </div>
      <div className={`${sectionGap} grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3`}>
        {photographs.map(({ image, title, alt }) => (
          <figure key={title}>
            <Image src={image} alt={alt} unoptimized className="aspect-video w-full rounded-sm object-cover" />
            <figcaption className="small mt-3">{title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
