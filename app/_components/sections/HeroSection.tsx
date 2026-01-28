import React from "react";
import { Section } from "../../../types/sections";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { getFileUrl } from "@/lib/utils";
import { toHtml } from "../../../lib/html";
const HeroSection = ({ section }: { section: Section }) => {
  const ctaHref =
    typeof section.config.primaryCtaUrl === "string" &&
    section.config.primaryCtaUrl.startsWith("/")
      ? section.config.primaryCtaUrl
      : "#";
  return (
    <section className="py-14 md:py-20">
      <div className="rw-container">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="rw-h1">{section.config.title}</h1>
            {section.config.description && (
              <div
                className="mt-6 max-w-xl text-base leading-relaxed text-foreground/70"
                dangerouslySetInnerHTML={toHtml(section.config.description)}
              />
            )}
            {section.config.primaryCtaUrl && section.config.primaryCta && (
              <div className="mt-8">
                <Link href={ctaHref} className="rw-btn-primary">
                  {section.config.primaryCta}
                </Link>
              </div>
            )}
          </div>

          <div className="rw-card overflow-hidden p-0">
            <div className="relative aspect-[4/3] w-full bg-muted/40">
              {section.config.image && (
                <Image
                  src={
                    getFileUrl(section.config.image.url) ||
                    section.config.image.initUrl
                  }
                  alt={section.config.title || "Hero image"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
