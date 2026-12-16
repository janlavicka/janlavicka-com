import type { BreadcrumbList, WithContext } from "schema-dts";
import { Item, Layout, Text } from "@/components";
import { PageContext } from "@/contexts";
import { jsonLd } from "@/utils";

export function meta() {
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
        name: "Projects",
      },
    ],
  };

  return [
    {
      tagName: "link",
      rel: "canonical",
      content: `${import.meta.env.VITE_APP_URL}/projects`,
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      title: "Projects • Jan Lavička",
    },
    {
      name: "description",
      content:
        "Explore Jan Lavička’s side projects: Jobs for Developers for remote work, refer.is for short links, Toplistly for software, and Trip Cutters for travel.",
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
      content: `${import.meta.env.VITE_APP_URL}/projects`,
    },
    {
      property: "og:title",
      content: "Projects",
    },
    {
      property: "og:description",
      content:
        "Explore Jan Lavička’s side projects: Jobs for Developers for remote work, refer.is for short links, Toplistly for software, and Trip Cutters for travel.",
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
      content: "Projects",
    },
    {
      name: "twitter:description",
      content:
        "Explore Jan Lavička’s side projects: Jobs for Developers for remote work, refer.is for short links, Toplistly for software, and Trip Cutters for travel.",
    },
    {
      name: "twitter:image",
      content: `${import.meta.env.VITE_APP_URL}/images/social.jpg`,
    },

    // Structured Data
    jsonLd(breadcrumbs),
  ];
}

export default function Page() {
  return (
    <PageContext.Provider value={{ fileName: "src/routes/projects.tsx", isError: false }}>
      <Layout className="flex-col space-y-6 md:space-y-8">
        <h1 className="text-2xl font-bold md:text-3xl">Projects</h1>
        <Text>
          <p>A few things I’ve built over the years, including projects I still work on.</p>
        </Text>
        <ul>
          <Item
            href="https://jobsfordevelopers.com?ref=janlavicka.com"
            title="Jobs for Developers"
            description="Remote jobs for software engineers"
            icon="/images/projects/jobsfordevelopers.com.png"
          />
          <Item
            href="https://refer.is?ref=janlavicka.com"
            title="refer.is"
            description="Short links, QR codes and click tracking"
            icon="/images/projects/refer.is.png"
          />
          <Item
            href="https://toplistly.com?ref=janlavicka.com"
            title="Toplistly"
            description="A directory of business software"
            icon="/images/projects/toplistly.com.png"
          />
          <Item
            href="https://tripcutters.com?ref=janlavicka.com"
            title="Trip Cutters"
            description="Travel guides for Europe"
            icon="/images/projects/tripcutters.com.png"
          />
        </ul>
      </Layout>
    </PageContext.Provider>
  );
}
