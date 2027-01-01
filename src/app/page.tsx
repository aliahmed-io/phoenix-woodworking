import Image from 'next/image';
import Link from 'next/link';
import { HOME_QUALITY_CARDS } from '@/lib/catalog';
import { SITE_INFO } from '@/lib/tokens';
import { HomeGalleryCarousel } from '@/components/HomeGalleryCarousel';
import { HomeContactSection } from '@/components/HomeContactSection';

export default function HomePage() {
  return (
    <div>
      {/* 1. Split Hero Banner */}
      <section className="bg-[#161616] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-2">
          {/* Hero Text Panel */}
          <div className="flex flex-col justify-center px-6 py-12 text-center lg:px-14 lg:py-[72px] lg:text-left xl:px-20">
            <h1 className="text-[31px] font-bold uppercase leading-[1.2] tracking-normal text-white md:text-[36px] xl:text-[42px] 2xl:text-[46px]">
              {SITE_INFO.tagline}
            </h1>
            <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-[#a9a9a9] lg:mx-0">
              {SITE_INFO.subTagline}
            </p>
            <div className="mt-8">
              <Link href="/shop" className="pw-btn-primary text-[12px]">
                Place your order
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#161616] lg:aspect-auto lg:min-h-[480px]">
            <Image
              src="/images/20200925_093601.jpg"
              alt="Classic Elite 2 gold in Pauduk."
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. Welcome / About Section */}
      <section className="bg-white py-14 lg:py-[72px]">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mb-10 text-center">
            <h2 className="text-[29px] font-bold leading-tight text-[#1b1b1b] md:text-[31px] xl:text-[34px]">
              Welcome to Phoenix Woodworking
            </h2>
            <div className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* About Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f6f6f6]">
                <Image
                  src="/images/20201112_154331.jpg"
                  alt="Hand-turned turquoise swirl twist pen with chrome crystal clip."
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover"
                />
              </div>
              <p className="mt-2 text-center text-xs text-[#575757]">
                Hand-turned turquoise swirl twist pen with chrome crystal clip.
              </p>
            </div>

            {/* About Copy */}
            <div className="space-y-5 text-[16px] leading-[1.6] text-[#5e5e5e] lg:col-span-7">
              <h3 className="text-[21px] font-bold leading-snug text-[#1b1b1b]">
                We&apos;re Glad You&apos;re Here!
              </h3>

              <p>
                I am currently a one man shop who has found a passion for woodworking over the
                years. I finally decided to take the plunge and start my own side hustle! I
                specialize in custom pen turning as well as other small woodworking crafts.
              </p>

              <p>
                I am presently taking custom orders. Email me at{' '}
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="text-[#02537e] underline hover:text-[#036ca2]"
                >
                  {SITE_INFO.email}
                </a>{' '}
                and we can set something up. It takes a few weeks for me to complete most orders so
                keep that in mind if ordering gifts for your friends and family. Can&apos;t decide,
                or out of time? I offer{' '}
                <Link
                  href="/gift-cards"
                  className="text-[#02537e] underline hover:text-[#036ca2]"
                >
                  e-gift cards
                </Link>{' '}
                for that special someone. As I complete extra projects, I will list them here for
                sale. So check back often.
              </p>

              <p>
                I am also planning a few fundraisers through out the year.{' '}
                <Link
                  href="/m/create-account"
                  className="text-[#02537e] underline hover:text-[#036ca2]"
                >
                  Create an account
                </Link>{' '}
                so we will have your contact info to learn about up coming specials and fundraisers.
              </p>

              <p>
                <strong className="text-[#1b1b1b]">Mission statement</strong> – Small local online
                business with a passion for quality products that are handcrafted, beautiful and
                unique. The only thing that makes me happier than making my items, is the joy it
                brings to those who receive them. Specializing in pen turning, small woodworking
                products and some small furniture items. Open to custom designs and ideas.
                Don&apos;t see what you&apos;re looking for? Contact me. I might be able and willing
                to accommodate your needs. Purchased something from us and not happy? I want to know
                about it! I will do what I can to make you happy.
              </p>

              <p>
                <strong className="text-[#1b1b1b]">Chuck Marino- Owner:</strong> I have spent many
                years as a casual hobbyist woodworker. I have completed small projects from picture
                frames, shelves and small tables up to book cases and even some light carpentry
                construction like wall framing, trim, cabinet making and sheet rocking. Turning wood
                is something I&apos;ve been drawn to since the first time I turned a stool in middle
                school wood shop. All these years later I finally have the tools to pursue this
                interest. I look forward to turning your next pen or building your next piece.
                I&apos;m sure you will enjoy it for years to come!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Examples of the Fine Quality You Will Receive — Premium Editorial Showcase */}
      <section className="border-y border-[#e2e2e2] bg-[#f6f6f6] py-16 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#02537e]">
              The Phoenix Standard
            </p>
            <h2 className="mt-3 text-[29px] font-bold leading-tight text-[#1b1b1b] md:text-[34px] xl:text-[38px]">
              Examples of the Fine Quality You Will Receive
            </h2>
            <div className="mx-auto mt-4 h-[2px] w-14 bg-[#02537e]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {HOME_QUALITY_CARDS.map((card, idx) => (
              <article
                key={card.title}
                className="group relative flex flex-col border border-[#e2e2e2] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#02537e]/40 hover:shadow-[0_14px_32px_rgba(2,83,126,0.12)]"
              >
                <div className="h-[3px] w-full bg-transparent transition-colors duration-300 group-hover:bg-[#02537e]" />
                <div className="p-2.5 pb-0">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#161616]">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 300px"
                      className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-3 top-3 bg-black/75 px-2 py-0.5 text-[10px] font-bold tracking-[0.16em] text-white">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col px-6 pb-7 pt-5 text-center">
                  <h3 className="text-[20px] font-bold leading-snug text-[#151515]">
                    {card.title}
                  </h3>
                  <div className="mx-auto my-3 h-[1px] w-8 bg-[#dadada] transition-colors duration-300 group-hover:bg-[#02537e]" />
                  <p className="text-[14px] leading-[1.65] text-[#5e5e5e]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop/ols/all?sortOption=descend_by_created_at"
              className="pw-btn-primary pw-btn-light-shadow text-[12px]"
            >
              Order Now
            </Link>
            <Link
              href="/custom-order"
              className="inline-flex min-h-[56px] items-center justify-center border border-[#02537e] bg-white px-8 text-[12px] font-bold uppercase tracking-[0.063em] text-[#02537e] transition-colors hover:bg-[#02537e] hover:text-white"
            >
              Design a Custom Pen
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Photo Gallery Carousel */}
      <HomeGalleryCarousel />

      {/* 5. Gift Cards Split Section */}
      <section className="bg-[#f6f6f6] py-14 lg:py-[72px]">
        <div className="mx-auto max-w-[1280px] px-6">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="relative mx-auto aspect-[1.08/1] w-full max-w-[460px] overflow-hidden bg-white shadow-sm">
              <Image
                src="/images/Untitled.png"
                alt="Phoenix Woodworking e-Gift Cards"
                fill
                sizes="(max-width: 1024px) 100vw, 460px"
                className="object-contain p-4"
              />
            </div>

            <div className="text-center lg:text-left">
              <h2 className="text-[29px] font-bold leading-tight text-[#1b1b1b] md:text-[31px] xl:text-[34px]">
                Gift Cards
              </h2>
              <div
                className="mx-auto mt-3 h-[2px] w-12 bg-[#02537e] lg:mx-0"
                aria-hidden="true"
              />
              <p className="mt-5 text-[16px] leading-relaxed text-[#5e5e5e]">
                Send a gift card to friends and family or buy it now for your future use.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                <a
                  href={SITE_INFO.squareGiftCardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pw-btn-primary pw-btn-light-shadow text-[12px]"
                >
                  Buy Now
                </a>
                <Link
                  href="/gift-cards"
                  className="inline-flex min-h-[56px] items-center justify-center border border-[#02537e] px-8 text-[12px] font-bold uppercase tracking-[0.063em] text-[#02537e] transition-colors hover:bg-[#02537e] hover:text-white"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Questions or Concerns? / Contact */}
      <HomeContactSection />
    </div>
  );
}
