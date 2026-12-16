import {
  RiBlueskyLine,
  RiGithubLine,
  RiLinkedinBoxLine,
  RiMailLine,
  RiMastodonLine,
  RiProductHuntLine,
  RiTwitterXLine,
} from "react-icons/ri";
import { Link } from "react-router";
import type { Person, WithContext } from "schema-dts";
import { Layout } from "@/components";
import { PageContext } from "@/contexts";
import { jsonLd } from "@/utils";

export function meta() {
  const person: WithContext<Person> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jan Lavička",
    url: import.meta.env.VITE_APP_URL,
    image: `${import.meta.env.VITE_APP_URL}/images/me.jpg`,
    jobTitle: "Full-Stack Software Developer",
    sameAs: [
      "https://twitter.com/janlavicka",
      "https://mastodon.world/@janlavicka",
      "https://producthunt.com/@janlavicka",
      "https://bsky.app/profile/janlavicka.com",
      "https://github.com/janlavicka",
      "https://www.linkedin.com/in/janlavicka/",
    ],
  };

  return [
    {
      tagName: "link",
      rel: "canonical",
      content: import.meta.env.VITE_APP_URL,
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      title: "Full-Stack Developer and Indie Hacker • Jan Lavička",
    },
    {
      name: "description",
      content:
        "Jan Lavička builds web apps and writes about running them. Explore his side projects, developer tools, and guides to self-hosting and npm updates.",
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
      content: import.meta.env.VITE_APP_URL,
    },
    {
      property: "og:title",
      content: "Full-Stack Developer and Indie Hacker • Jan Lavička",
    },
    {
      property: "og:description",
      content:
        "Jan Lavička builds web apps and writes about running them. Explore his side projects, developer tools, and guides to self-hosting and npm updates.",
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
      content: "Full-Stack Developer and Indie Hacker • Jan Lavička",
    },
    {
      name: "twitter:description",
      content:
        "Jan Lavička builds web apps and writes about running them. Explore his side projects, developer tools, and guides to self-hosting and npm updates.",
    },
    {
      name: "twitter:image",
      content: `${import.meta.env.VITE_APP_URL}/images/social.jpg`,
    },

    // Structured Data
    jsonLd(person),
  ];
}

export default function Page() {
  return (
    <PageContext.Provider value={{ fileName: "src/routes/_index.tsx", isError: false }}>
      <Layout className="items-center justify-center">
        <div className="flex flex-col items-center text-center">
          <img src="/images/me.jpg" alt="" width="96" height="96" className="mb-5 rounded-full" />

          <h1 className="text-3xl font-extrabold md:text-4xl">Jan Lavička</h1>

          <p className="prose mt-3.5 max-w-[450px] text-lg text-balance text-neutral-600">
            I’m a full-stack developer. I build <Link to="/projects">web apps</Link> and <Link to="/blog">write</Link>{" "}
            about how I keep them running.
          </p>

          <div className="mt-4.5 flex flex-wrap justify-center text-neutral-600">
            <a
              href="mailto:info@janlavicka.com"
              title="Email"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiMailLine className="size-5" />
            </a>
            <a
              href="https://github.com/janlavicka"
              title="GitHub"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiGithubLine className="size-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/janlavicka/"
              title="LinkedIn"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiLinkedinBoxLine className="size-5" />
            </a>
            <a
              href="https://twitter.com/janlavicka"
              title="X"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiTwitterXLine className="size-5" />
            </a>
            <a
              href="https://bsky.app/profile/janlavicka.com"
              title="Bluesky"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiBlueskyLine className="size-5" />
            </a>
            <a
              href="https://mastodon.world/@janlavicka"
              rel="me"
              title="Mastodon"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiMastodonLine className="size-5" />
            </a>
            <a
              href="https://producthunt.com/@janlavicka"
              title="Product Hunt"
              className="grid h-11 w-10 place-items-center rounded-lg hover:bg-neutral-100 hover:text-neutral-900"
            >
              <RiProductHuntLine className="size-5" />
            </a>
          </div>
        </div>
      </Layout>
    </PageContext.Provider>
  );
}
