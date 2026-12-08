import { buttonVariants } from "@/components/ui/button";
import { GITHUB_URL } from "@/lib/github";
import { IconBrandGithub } from "@tabler/icons-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Section } from "./landing-shell";

export function CtaSection() {
  return (
    <Section innerClassName="px-5 py-24 sm:px-8 sm:py-28">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Bring your business workflow into focus.
        </h2>

        <p className="text-muted-foreground mt-5 text-base leading-relaxed text-pretty">
          Open the SavlyOS workspace to explore the current application
          foundation and its available tools.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className={buttonVariants({
              size: "lg",
              className: "w-full sm:w-auto",
            })}
          >
            Open workspace
            <ArrowRight className="size-4" />
          </Link>

          <Link
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({
              size: "lg",
              variant: "outline",
              className: "w-full sm:w-auto",
            })}
          >
            <IconBrandGithub className="size-4" />
            View source on GitHub
          </Link>
        </div>
      </div>
    </Section>
  );
}
