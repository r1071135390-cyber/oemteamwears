import { SITE } from "@/lib/site";

const waHref = `${SITE.whatsappHref}?text=${encodeURIComponent(
  "Hi! I'd like a quote for custom team uniforms."
)}`;

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" className="h-6 w-6">
      <path d="M16.004 3C8.832 3 3 8.83 3 16c0 2.29.6 4.53 1.744 6.5L3 29l6.674-1.75A12.94 12.94 0 0 0 16.004 29C23.176 29 29 23.17 29 16s-5.824-13-12.996-13Zm0 23.5c-1.98 0-3.924-.53-5.62-1.54l-.404-.24-3.96 1.04 1.056-3.86-.264-.42A10.44 10.44 0 0 1 5.5 16c0-5.79 4.712-10.5 10.504-10.5S27 10.21 27 16s-4.704 10.5-10.996 10.5Zm5.76-7.86c-.316-.158-1.86-.917-2.148-1.022-.288-.105-.498-.158-.708.158-.21.316-.814 1.022-1 1.232-.184.21-.368.237-.684.08a8.66 8.66 0 0 1-2.548-1.573c-.94-.84-1.573-1.869-1.757-2.185-.184-.316-.02-.487.138-.645.142-.14.316-.368.474-.553.158-.184.21-.316.316-.527.105-.21.052-.395-.026-.553-.08-.158-.71-1.7-.97-2.328-.256-.612-.516-.53-.71-.537l-.604-.01c-.21 0-.553.078-.842.394-.288.316-1.1 1.075-1.1 2.622s1.126 3.04 1.284 3.25c.158.21 2.216 3.382 5.368 4.742.75.324 1.336.517 1.792.662.753.24 1.438.206 1.98.125.603-.09 1.86-.759 2.122-1.492.262-.732.262-1.36.184-1.492-.078-.132-.288-.21-.604-.368Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className="h-6 w-6">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export default function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 print:hidden">
      <a
        href={`mailto:${SITE.email}?subject=${encodeURIComponent("Custom uniform inquiry")}`}
        aria-label={`Email us at ${SITE.email}`}
        className="group flex items-center gap-0 overflow-hidden rounded-full bg-slate-800 text-white shadow-lg transition-all duration-200 hover:gap-2 hover:pl-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-slate-800"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center">
          <EmailIcon />
        </span>
        <span className="max-w-0 whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-200 group-hover:max-w-[10rem] group-hover:opacity-100">
          Email us
        </span>
        <span className="w-2 shrink-0" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] text-white shadow-lg transition-all duration-200 hover:gap-2 hover:pl-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#25D366]"
      >
        <span className="flex h-12 w-12 shrink-0 items-center justify-center">
          <WhatsAppIcon />
        </span>
        <span className="max-w-0 whitespace-nowrap text-sm font-medium opacity-0 transition-all duration-200 group-hover:max-w-[10rem] group-hover:opacity-100">
          WhatsApp us
        </span>
        <span className="w-2 shrink-0" />
      </a>
    </div>
  );
}
