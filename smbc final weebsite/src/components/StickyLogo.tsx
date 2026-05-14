"use client";

import Image from "next/image";
import Link from "next/link";

export default function StickyLogo() {
  return (
    <div
      className="fixed top-4 left-1/2 -translate-x-1/2 pointer-events-none"
      style={{ zIndex: 9999 }}
    >
      <Link href="/" className="pointer-events-auto block">
        <Image
          src="/logo.png"
          alt="SMBC - Sitti Medical and Business College"
          width={180}
          height={90}
          priority
          className="object-contain drop-shadow-2xl"
          style={{ maxHeight: "90px", width: "auto" }}
        />
      </Link>
    </div>
  );
}
