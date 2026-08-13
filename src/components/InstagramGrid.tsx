import Image from "next/image";

import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";
import type { InstagramPost } from "@/lib/instagram";

export function InstagramGrid({ posts }: { posts: InstagramPost[] }) {
  return (
    <section
      aria-labelledby="instagram-heading"
      className="bg-cream px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="mb-8 lg:mb-9">
        <SectionHeading
          id="instagram-heading"
          eyebrow={site.instagram.handle}
          heading="Follow along — live from the shop floor"
          size="md"
        />
      </div>

      {posts.length > 0 ? (
        <ul className="grid grid-cols-3 gap-3 lg:grid-cols-6 lg:gap-3.5">
          {posts.map((post) => (
            <li key={post.id}>
              <a
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-[110px] overflow-hidden lg:h-[150px]"
              >
                <Image
                  src={post.imageUrl}
                  alt={post.alt}
                  fill
                  sizes="(max-width: 1024px) 33vw, 16vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </a>
            </li>
          ))}
        </ul>
      ) : (
        /* Shown when the token is missing or expired. Six empty grey squares
           would read as a broken page; one honest link does not. */
        <div className="mx-auto max-w-lg rounded-md border border-dashed border-[color:rgba(138,109,29,0.3)] bg-[#efe6d2] px-6 py-10 text-center">
          <p className="text-[15px] text-mud">
            The live feed is taking a break. See the latest from the shop floor on Instagram.
          </p>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="chrome mt-5 inline-block rounded-[2px] bg-ink px-6 py-3 text-[13px] font-bold uppercase !text-gold hover:!text-gold-hi"
          >
            {site.instagram.handle}
          </a>
        </div>
      )}
    </section>
  );
}
