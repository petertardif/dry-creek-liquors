import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/SectionHeading";
import { Placeholder } from "@/components/Placeholder";
import { sized } from "@/sanity/image";
import type { Category, SiteSettings } from "@/sanity/types";

export function CategoryGrid({
  settings,
  categories,
}: {
  settings: SiteSettings;
  categories: Category[];
}) {
  return (
    <section aria-labelledby="categories-heading" className="bg-cream px-5 pb-10 pt-14 sm:px-8 lg:px-12 lg:pt-18">
      <div className="mb-9 lg:mb-11">
        <SectionHeading
          id="categories-heading"
          eyebrow={settings.categoriesEyebrow}
          heading={settings.categoriesHeading}
        />
      </div>

      {/* The comp had six tiles across; Tiki & Novelty was dropped, so it's five.
          2 → 3 → 5 keeps every tile above ~140px wide.

          Note this column count tracks the number of categories. If someone adds
          a sixth in Sanity it will wrap to a second row rather than break, but
          the `lg` value should be bumped to keep it on one line. */}
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-5">
        {categories.map((category) => (
          <li key={category._id}>
            <Link href={category.href} className="group block text-center">
              <div className="relative h-[130px] overflow-hidden rounded-[10px] lg:h-[150px]">
                {category.image ? (
                  <Image
                    src={sized(category.image, 400, 300)}
                    alt={category.image.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                    placeholder={category.image.blurDataURL ? "blur" : "empty"}
                    blurDataURL={category.image.blurDataURL ?? undefined}
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <Placeholder label={category.title} tone="light" className="rounded-[10px]" />
                )}
              </div>
              <p className="chrome mt-3 text-[13px] uppercase !text-espresso group-hover:!text-gold-deep lg:text-[14px]">
                {category.title}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
