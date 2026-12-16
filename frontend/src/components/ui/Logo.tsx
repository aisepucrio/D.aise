"use client";

import Link from "next/link";

export type LogoProps = {
  href?: string;
  as?: "span" | "h1";
  className?: string;
};

export function Logo({ href, as = "span", className = "" }: LogoProps) {
  const classes = `texto-logo inline-block text-foreground ${className}`;
  const marca = (
    <>
      D<span className="text-brand">.</span>aise
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {marca}
      </Link>
    );
  }

  if (as === "h1") {
    return <h1 className={classes}>{marca}</h1>;
  }

  return <span className={classes}>{marca}</span>;
}
