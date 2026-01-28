import { Button } from "@/components/ui/button";
import React from "react";
import Image from "next/image";
import { Section } from "../../../types/sections";
import { getFileUrl } from "@/lib/utils";
import { toHtml } from "../../../lib/html";
import Link from "next/link";

const AboutSection = ({ section }: { section: Section }) => {
  const isImageLeft = section.config.imagePosition === "left";
  const ctaHref =
    typeof section.config.primaryCtaUrl === "string" &&
    section.config.primaryCtaUrl.startsWith("/")
      ? section.config.primaryCtaUrl
      : "#";

  return (
    <section id="about" className="py-14 md:py-20">
      <div className="rw-container">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {isImageLeft && (
            <div className="rw-card overflow-hidden p-0">
              <div className="relative aspect-[4/3] w-full bg-muted/40">
                {section.config.image && (
                  <Image
                    src={
                      getFileUrl(section.config.image.url) ||
                      section.config.image.initUrl
                    }
                    alt={section.config.title || "About image"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>
            </div>
          )}

          <div className={isImageLeft ? "md:pl-8" : "md:pr-8"}>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {section.config.title}
            </h2>
            {section.config.description && (
              <div
                className="mt-5 text-base leading-relaxed text-foreground/70"
                dangerouslySetInnerHTML={toHtml(section.config.description)}
              />
            )}
            {section.config.primaryCtaUrl && section.config.primaryCta && (
              <div className="mt-7">
                <Link href={ctaHref} className="rw-btn-primary">
                  {section.config.primaryCta}
                </Link>
              </div>
            )}
          </div>

          {!isImageLeft && (
            <div className="rw-card overflow-hidden p-0">
              <div className="relative aspect-[4/3] w-full bg-muted/40">
                {section.config.image && (
                  <Image
                    src={
                      getFileUrl(section.config.image.url) ||
                      section.config.image.initUrl
                    }
                    alt={section.config.title || "About image"}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
