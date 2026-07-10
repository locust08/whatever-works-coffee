import Head from 'next/head';
import { ArrowRight, MapPin, MessageCircle, Phone } from 'lucide-react';

const whatsappLink =
  'https://wa.me/601170073191?text=Hi%20Whatever%20Works%20Coffee%2C%20I%20want%20to%20ask%20about%20your%20menu.';

const topSellers = [
  {
    name: 'Piccolo',
    description: 'Stronger latte with a smooth, balanced espresso taste.',
    price: 'RM11',
    image:
      'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-9.png',
  },
  {
    name: 'Paris Brest',
    description: 'Crispy choux pastry ring with rich hazelnut and almond praline cream.',
    price: 'RM16',
    image:
      'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-8.png',
  },
  {
    name: 'Fruit Punch',
    description: 'A refreshing fruity drink for a light and cheerful pick-me-up.',
    price: 'RM12',
    image:
      'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/ChatGPT-Image-Jul-9-2026-10-50-59-AM.png',
  },
  {
    name: 'Chocolate Batik Indulgence',
    description: 'Chocolate kek batik layered with cream cheese.',
    price: 'RM15',
    image:
      'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-27.png',
  },
];

const menuGroups = [
  {
    title: 'Coffee',
    items: [
      ['Piccolo', 'RM11', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-9.png'],
      ['Latte', 'RM12', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-19.png'],
      ['Americano', 'RM9', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-20.png'],
      ['Mocha', 'RM14', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-19.png'],
    ],
  },
  {
    title: 'Bakes',
    items: [
      ['Paris Brest', 'RM16', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-8.png'],
      ['Burnt Cheesecake', 'RM16', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-25.png'],
      ['Matcha Batik Cake', 'RM15', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-26.png'],
      ['Chocolate Batik Indulgence', 'RM15', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-27.png'],
    ],
  },
  {
    title: 'Non-Coffee & Refreshers',
    items: [
      ['Chocolate', 'RM14', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-16.png'],
      ['Matcha', 'RM12', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-15.png'],
      ['Fruit Punch', 'RM12', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/ChatGPT-Image-Jul-9-2026-10-50-59-AM.png'],
      ['Lemonade', 'RM11', 'https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/image-removebg-preview-29.png'],
    ],
  },
];

export async function getStaticProps() {
  return { props: { bodyClasses: 'bg-background text-foreground' } };
}

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Whatever Works Coffee</title>
        <meta
          name="description"
          content="Whatever Works Coffee in Datuk Keramat with best sellers, menu highlights, and WhatsApp enquiry."
        />
      </Head>

      <div className="min-h-screen bg-[#f7f3ed] text-slate-900">
        <header className="sticky top-0 z-30 border-b border-black/5 bg-white/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <a href="#top" className="flex items-center">
              <img
                src="https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/Generated-image-1-removebg-preview.png"
                alt="Whatever Works Coffee logo"
                className="h-16 w-16 rounded-full object-contain sm:h-20 sm:w-20"
              />
            </a>
            <nav className="hidden items-center gap-10 text-sm font-medium text-[#4d6792] md:flex">
              <a href="#top" className="transition hover:text-slate-900">
                Home
              </a>
              <a href="#top-sellers" className="transition hover:text-slate-900">
                Best Sellers
              </a>
              <a href="#menu" className="transition hover:text-slate-900">
                Menu
              </a>
              <a href="#enquiry" className="transition hover:text-slate-900">
                Enquiry
              </a>
            </nav>
            <div className="w-16 sm:w-20" />
          </div>
        </header>

        <main id="top">
          <section className="px-4 pb-12 pt-8 sm:px-6 lg:px-8 lg:pt-10">
            <div className="mx-auto max-w-5xl rounded-[34px] bg-[#f3ede4] px-6 pb-0 pt-14 text-center shadow-sm sm:px-10 md:px-16">
              <h1 className="text-4xl font-semibold tracking-tight text-slate-800 sm:text-5xl lg:text-6xl">
                Friends, Art &amp; Coffee!
              </h1>
              <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#4d6792] sm:text-2xl sm:leading-10">
                A cozy family-run cafe in Datuk Keramat, known for coffee, bakes and a warm bohemian-kampung vibe.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={whatsappLink}
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                >
                  WhatsApp Enquiry
                  <ArrowRight className="ml-2 size-4" />
                </a>
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                >
                  View Menu
                </a>
              </div>
              <div className="mx-auto mt-10 max-w-4xl overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-lg">
                <img
                  src="https://static.shuffle.dev/uploads/files/75/756c3da9197c0d60416f3e8588bc9676f62a57fb/Screenshot-2026-07-08-080150.png"
                  alt="Whatever Works Coffee"
                  className="h-[300px] w-full object-cover sm:h-[420px]"
                />
              </div>
            </div>
          </section>

          <section id="top-sellers" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-[#0B254F] md:text-4xl">Best Sellers!</h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {topSellers.map((item) => (
                <article
                  key={item.name}
                  className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex min-h-[330px] flex-col items-center text-center">
                    <div className="flex h-32 w-32 items-center justify-center">
                      <img src={item.image} alt={item.name} className="h-28 w-28 rounded-full object-cover" />
                    </div>
                    <div className="mt-5 flex flex-1 flex-col justify-start">
                      <div>
                        <h3 className="text-2xl font-medium tracking-tight text-[#0B254F]">{item.name}</h3>
                        <p className="mt-4 text-base leading-8 text-slate-500">{item.description}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="menu" className="border-y border-black/5 bg-white/70">
            <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
              <div className="mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Catalogue</p>
                <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">Menu &amp; product catalogue</h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">
                  Coffee, bakes, and refreshing drinks at Whatever Works Coffee.
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-3">
                {menuGroups.map((group) => (
                  <div key={group.title} className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm">
                    <h3 className="text-xl font-semibold text-slate-950">{group.title}</h3>
                    <div className="mt-5 grid gap-4">
                      {group.items.map(([name, price, image]) => (
                        <div
                          key={name}
                          className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-3"
                        >
                          <img
                            src={image}
                            alt={name}
                            className="h-16 w-16 rounded-2xl object-cover bg-white"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-slate-900">{name}</p>
                          </div>
                          <span className="text-sm font-semibold text-slate-700">{price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="delivery" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[28px] border border-slate-200 bg-slate-950 p-8 text-white shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">Delivery & pickup</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight">Need help with delivery or pickup?</h2>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Use WhatsApp to ask about today's availability, delivery coverage, pickup timing, and item confirmation.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 text-slate-400" />
                    Datuk Keramat, Kuala Lumpur
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 size-4 text-slate-400" />
                    Enquiries handled through WhatsApp
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 size-4 text-slate-400" />
                    Best for bookings, delivery follow-up, and menu questions
                  </li>
                </ul>
              </div>

              <div id="enquiry" className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Enquiry</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">Message the cafe directly</h2>
                <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-500">
                  Ask about menu items, whole cakes, reservations, or delivery and pickup details.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={whatsappLink}
                    className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-slate-800"
                  >
                    WhatsApp Us
                  </a>
                  <a
                    href="#top-sellers"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
                  >
                    Back to top sellers
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-black/5 bg-white/80">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-slate-500 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
            <div>
              <p className="font-medium text-slate-800">Whatever Works Coffee</p>
              <p className="mt-1">Datuk Keramat, Kuala Lumpur</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#menu" className="transition hover:text-slate-900">
                Menu
              </a>
              <a href="#delivery" className="transition hover:text-slate-900">
                Delivery
              </a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
