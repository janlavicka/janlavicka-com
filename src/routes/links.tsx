import type { BreadcrumbList, WebPage, WithContext } from "schema-dts";
import { Item, Layout, Text } from "@/components";
import { PageContext } from "@/contexts";
import { jsonLd } from "@/utils";

export function meta() {
  const webPage: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Links",
    description:
      "Curated articles, books, podcasts, and resources Jan Lavička keeps coming back to, mostly about building software and running a business.",
    url: `${import.meta.env.VITE_APP_URL}/links`,
  };

  const breadcrumbs: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: import.meta.env.VITE_APP_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Links",
      },
    ],
  };

  return [
    {
      tagName: "link",
      rel: "canonical",
      content: `${import.meta.env.VITE_APP_URL}/links`,
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      title: "Links • Jan Lavička",
    },
    {
      name: "description",
      content:
        "Curated articles, books, podcasts, and resources Jan Lavička keeps coming back to, mostly about building software and running a business.",
    },

    // Open Graph
    {
      property: "og:type",
      content: "website",
    },
    {
      property: "og:locale",
      content: "en_US",
    },
    {
      property: "og:site_name",
      content: "Jan Lavička",
    },
    {
      property: "og:url",
      content: `${import.meta.env.VITE_APP_URL}/links`,
    },
    {
      property: "og:title",
      content: "Links",
    },
    {
      property: "og:description",
      content:
        "Curated articles, books, podcasts, and resources Jan Lavička keeps coming back to, mostly about building software and running a business.",
    },
    {
      property: "og:image",
      content: `${import.meta.env.VITE_APP_URL}/images/social.jpg`,
    },

    // Twitter
    {
      name: "twitter:card",
      content: "summary_large_image",
    },
    {
      name: "twitter:site",
      content: "@janlavicka",
    },
    {
      name: "twitter:title",
      content: "Links",
    },
    {
      name: "twitter:description",
      content:
        "Curated articles, books, podcasts, and resources Jan Lavička keeps coming back to, mostly about building software and running a business.",
    },
    {
      name: "twitter:image",
      content: `${import.meta.env.VITE_APP_URL}/images/social.jpg`,
    },

    // Structured Data
    jsonLd(webPage),
    jsonLd(breadcrumbs),
  ];
}

export default function Page() {
  return (
    <PageContext.Provider value={{ fileName: "src/routes/links.tsx", isError: false }}>
      <Layout className="flex-col space-y-6 md:space-y-8">
        <h1 className="text-2xl font-bold md:text-3xl">Links</h1>
        <Text>
          <p>Things I’ve bookmarked and keep recommending to friends.</p>
        </Text>
        <section>
          <h2 className="mb-2 text-lg font-bold">Posts</h2>
          <ul>
            <Item
              href="http://www.paulgraham.com/makersschedule.html?ref=janlavicka.com"
              title="Maker's Schedule, Manager's Schedule"
              description="Paul Graham"
              icon="/images/links/paulgraham.png"
            />
            <Item
              href="https://m.signalvnoise.com/its-always-your-fault/?ref=janlavicka.com"
              title="It’s always your fault"
              description="David Heinemeier Hansson"
              icon="/images/links/signalvnoise.png"
            />
            <Item
              href="https://m.signalvnoise.com/ive-never-had-a-goal/?ref=janlavicka.com"
              title="I’ve never had a goal"
              description="Jason Fried"
              icon="/images/links/signalvnoise.png"
            />
            <Item
              href="http://paulgraham.com/ds.html?ref=janlavicka.com"
              title="Do Things that Don't Scale"
              description="Paul Graham"
              icon="/images/links/paulgraham.png"
            />
          </ul>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-bold">Podcasts</h2>
          <ul>
            <Item
              href="https://www.indiehackers.com/podcasts?ref=janlavicka.com"
              title="Indie Hackers"
              icon="/images/links/indie-hackers.png"
            />
            <Item
              href="https://thehustle.co/my-first-million-podcast/?ref=janlavicka.com"
              title="My First Million"
              icon="/images/links/my-first-million.png"
            />
            <Item
              href="https://podcasts.apple.com/us/podcast/product-journey/id1477619025?ref=janlavicka.com"
              title="Product Journey"
              icon="/images/links/product-journey.png"
            />
            <Item
              href="https://frontendfirst.fm?ref=janlavicka.com"
              title="Frontend First"
              icon="/images/links/frontend-first.png"
            />
            <Item
              href="https://fullstackradio.com?ref=janlavicka.com"
              title="Full Stack Radio"
              icon="/images/links/full-stack-radio.png"
            />
            <Item
              href="https://www.dancarlin.com/hardcore-history-series?ref=janlavicka.com"
              title="Hardcore History"
              icon="/images/links/hardcore-history.png"
            />
            <Item
              href="https://www.startupsfortherestofus.com?ref=janlavicka.com"
              title="Startups For the Rest Of Us"
              icon="/images/links/startups-for-the-rest-of-us.png"
            />
            <Item
              href="https://open.spotify.com/show/5SSYyVWm0FaY8as96gE3EM?ref=janlavicka.com"
              title="The Chernobyl Podcast"
              icon="/images/links/chernobyl-podcast.png"
            />
          </ul>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-bold">Books</h2>
          <ul>
            <Item
              href="https://basecamp.com/books/remote?ref=janlavicka.com"
              title="REMOTE: Office Not Required"
              description="Jason Fried and David Heinemeier Hansson"
              icon="/images/sites/basecamp.png"
            />
            <Item
              href="https://sbigrowth.com/hubfs/PI-Anatomy-of-SaaS-Pricing-Strategy.pdf?ref=janlavicka.com"
              title="The Anatomy of SaaS Pricing Strategy"
              description="Price Intelligently"
              icon="/images/sites/sbigrowth.png"
            />
            <Item
              href="https://basecamp.com/books/calme?ref=janlavicka.com"
              title="It Doesn't Have to Be Crazy at Work"
              description="Jason Fried and David Heinemeier Hansson"
              icon="/images/sites/basecamp.png"
            />
            <Item
              href="https://www.amazon.com/dp/B01CYKUC9C?ref=janlavicka.com"
              title="Deep Work"
              description="Cal Newport"
              icon="/images/sites/amazon.png"
            />
            <Item
              href="https://www.amazon.com/dp/B00SHL3V8M?ref=janlavicka.com"
              title="Getting Things Done"
              description="David Allen"
              icon="/images/sites/amazon.png"
            />
            <Item
              href="https://www.amazon.com/dp/0374533555?ref=janlavicka.com"
              title="Thinking, Fast and Slow"
              description="Daniel Kahneman"
              icon="/images/sites/amazon.png"
            />
            <Item
              href="https://basecamp.com/books/getting-real?ref=janlavicka.com"
              title="Getting Real"
              description="Basecamp"
              icon="/images/sites/basecamp.png"
            />
            <Item
              href="https://basecamp.com/books/rework?ref=janlavicka.com"
              title="Rework"
              description="Jason Fried and David Heinemeier Hansson"
              icon="/images/sites/basecamp.png"
            />
          </ul>
        </section>
      </Layout>
    </PageContext.Provider>
  );
}
