/** "More from Pathway": cross-promotion for the other Pathway apps. Round Table is excluded. */
const APPS = [
  {
    name: "Pathway Permissions",
    href: "https://play.google.com/store/apps/details?id=com.pathwaydevs.permissions",
    blurb:
      "See what your apps can see. Plain-English permissions, clear risk flags and a power mode for Android.",
    cta: "Coming to Google Play",
  },
  {
    name: "PolicyPilot",
    href: "https://pathwaydevs.online",
    blurb: "Draft the policies your business runs on, right on the web.",
    cta: "Open PolicyPilot",
  },
  {
    name: "Pathway Total Compliance",
    href: "https://pathwayapps.tech",
    blurb:
      "A privacy policy and terms in minutes. Answer a short questionnaire, download a ready-to-edit policy. Free, no account.",
    cta: "Open Total Compliance",
  },
  {
    name: "Pathway Formation",
    href: "https://pathwaydevs.software",
    blurb:
      "Make the company official. Prepare your LLC articles and file in any state.",
    cta: "Open Formation",
  },
  {
    name: "AutoBridge",
    href: "https://pathwaydevs.store",
    blurb: "Free to use, with no subscription. Open it and see.",
    cta: "Open AutoBridge",
  },
  {
    name: "AI Reality",
    href: "https://b.pathwaydevs.me",
    blurb: "Step into the room: a live conversation among multiple AIs.",
    cta: "Enter the room",
  },
];

export function MoreFromPathway() {
  return (
    <section aria-labelledby="more-from-pathway" data-section="more-from-pathway">
      <h2
        id="more-from-pathway"
        className="font-display text-2xl tracking-tight text-fg"
      >
        More from Pathway
      </h2>
      <p className="mt-1 max-w-xl text-sm text-muted">
        Small, sharp tools from the same workshop. Each one built to take you
        further.
      </p>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {APPS.map((app) => (
          <li key={app.name}>
            <a
              href={app.href}
              target="_blank"
              rel="noopener"
              className="block h-full rounded-[var(--radius-md)] border border-border bg-surface px-4 py-4 transition-colors hover:border-line hover:bg-elevated"
            >
              <span className="block font-display text-lg text-fg">
                {app.name}
              </span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">
                {app.blurb}
              </span>
              <span className="mt-3 block text-xs uppercase tracking-[0.14em] text-accent">
                {app.cta}
              </span>
            </a>
          </li>
        ))}
      </ul>
      {/* PAID AD SLOT: reserved for future sponsors. Replace the inner copy with a sold ad. */}
      <aside
        data-ad-slot="more-from-pathway-paid"
        aria-label="Sponsored placement"
        className="mt-4 rounded-[var(--radius-md)] border border-dashed border-border bg-elevated px-4 py-4 text-center"
      >
        <p className="text-[0.65rem] uppercase tracking-[0.16em] text-muted">
          Sponsored · Paid ad slot
        </p>
        <p className="mt-1 text-sm text-fg">Your ad here</p>
      </aside>
    </section>
  );
}
