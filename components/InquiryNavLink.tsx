"use client";

import Link from "next/link";
import { useInquiry } from "./InquiryProvider";

export default function InquiryNavLink({ className }: { className?: string }) {
  const { totalQty, hydrated } = useInquiry();

  return (
    <Link href="/inquiry" className={className}>
      <span>Inquiry list</span>
      {hydrated && totalQty > 0 ? (
        <span className="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[10px] font-bold text-volt">
          {totalQty}
        </span>
      ) : null}
    </Link>
  );
}
