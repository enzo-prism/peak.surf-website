import { hrefFor } from "@/seo/routes";
import { APP_DEVELOPER } from "@/site";
import { AppStoreBadge, AppStoreQr } from "@/components/AppStoreBadge";
import AppStoreLink from "@/components/AppStoreLink";
import { ChevronLink, DownloadBlock, PageHero, PageShell } from "@/components/Kit";

const timeline = [
  { year: "2022", detail: "Started as a senior project at Cal Poly San Luis Obispo." },
  { year: "2025", detail: "Became a web app." },
  { year: "2026", detail: "Released the iOS app." },
];

const projectImages = [
  {
    src: "https://res.cloudinary.com/dhqpqfw6w/image/upload/f_auto,q_auto,w_900/v1768584748/Frame_9_yra6b9.webp",
    alt: "Senior project board.",
    label: "Senior project, 2022",
  },
  {
    src: "https://res.cloudinary.com/dhqpqfw6w/image/upload/f_auto,q_auto,w_900/v1768584748/Frame_8_npiaty.webp",
    alt: "Initial backend architecture diagram, part one.",
    label: "Backend architecture",
  },
  {
    src: "https://res.cloudinary.com/dhqpqfw6w/image/upload/f_auto,q_auto,w_900/v1768584746/Frame_7_owtjqy.webp",
    alt: "Initial backend architecture diagram, part two.",
    label: "Backend architecture",
  },
  {
    src: "https://res.cloudinary.com/dhqpqfw6w/image/upload/f_auto,q_auto,w_900/v1768584754/Frame_13_jkc6yo.webp",
    alt: "Early logo explorations.",
    label: "Early logo concepts",
  },
  {
    src: "https://res.cloudinary.com/dhqpqfw6w/image/upload/f_auto,q_auto,w_900/v1768584750/Frame_6_x212si.webp",
    alt: "Early UI and UX concept, part one.",
    label: "Early UI and UX concepts",
  },
  {
    src: "https://res.cloudinary.com/dhqpqfw6w/image/upload/f_auto,q_auto,w_900/v1768584750/Frame_5_drfacf.webp",
    alt: "Early UI and UX concept, part two.",
    label: "Early UI and UX concepts",
  },
];

function AboutPage() {
  return (
    <PageShell
      current="about"
      cta={<AppStoreLink location="about_header" />}
      stickyBar={<AppStoreLink location="about_sticky_bar" />}
    >
      <PageHero eyebrow="About Peak" title="How Peak Surf began." />

      <section id="developer" className="wrap" style={{ paddingBottom: 96 }} aria-label="Peak’s story">
        <div className="prose t-intro" data-reveal>
          <p style={{ marginTop: 0 }}>
            <strong>Peak started in 2022 as a senior project at Cal Poly San Luis Obispo.</strong> Enzo Sison created it and
            spent his last two years at Cal Poly refining the work.
          </p>
          <p>
            While working at Apple, he partnered with a program manager, product marketing managers, and product
            designers to elevate the Peak app design and concept.
          </p>
          <p>
            Peak became a web app in 2025. The iPhone app launched in January 2026. You can find it on the App Store as peak.surf under {APP_DEVELOPER}.
          </p>
          <p>
            Peak is now a private surf journal for iPhone and iPad. You can keep a spot name to yourself, rate a surf,
            and look back at the board you rode the last time the waves were that size.
          </p>
          <ChevronLink href={hrefFor("features")}>Explore Peak Surf features</ChevronLink>
        </div>

        <h2 className="t-title" style={{ margin: "88px 0 28px" }} data-reveal>
          Timeline
        </h2>
        <ol className="timeline">
          {timeline.map((item, index) => (
            <li key={item.year} data-reveal={String(index + 1)}>
              <span className="timeline-year">{item.year}</span>
              <p className="t-body">{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section theme-dark" aria-labelledby="archive-title">
        <div className="wrap">
          <h2 id="archive-title" className="t-headline" style={{ margin: 0 }} data-reveal>
            From the project archive.
          </h2>
          <ul className="archive">
            {projectImages.map((image, index) => (
              <li key={image.src} data-reveal={String((index % 3) + 1)}>
                <figure>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <figcaption className="t-caption">{image.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <DownloadBlock
        title="Excited for the future of Peak."
        intro="Peak is free on the App Store for iPhone and iPad, with no account and no ads."
        badge={
          <AppStoreLink location="about_footer_cta" data-download-cta className="app-badge-link">
            <AppStoreBadge className="h-[54px]" />
          </AppStoreLink>
        }
        qr={<AppStoreQr />}
      />
    </PageShell>
  );
}

export default AboutPage;
