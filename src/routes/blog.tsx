import type { BreadcrumbList, WithContext } from "schema-dts";
import { RiFileTextLine } from "react-icons/ri";
import { Item, Layout, Text } from "@/components";
import { PageContext } from "@/contexts";
import { Post } from "@/models/post.server";
import { jsonLd } from "@/utils";
import type { Route } from "./+types/blog";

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
        name: "Blog",
      },
    ],
  };

  return [
    {
      tagName: "link",
      rel: "canonical",
      content: `${import.meta.env.VITE_APP_URL}/blog`,
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      title: "Blog • Jan Lavička",
    },
    {
      name: "description",
      content:
        "Jan Lavička’s personal blog, where he shares what he’s working on, what he’s learning and what he’d do differently next time.",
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
      content: `${import.meta.env.VITE_APP_URL}/blog`,
    },
    {
      property: "og:title",
      content: "Blog",
    },
    {
      property: "og:description",
      content:
        "Jan Lavička’s personal blog, where he shares what he’s working on, what he’s learning and what he’d do differently next time.",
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
      content: "Blog",
    },
    {
      name: "twitter:description",
      content:
        "Jan Lavička’s personal blog, where he shares what he’s working on, what he’s learning and what he’d do differently next time.",
    },
    {
      name: "twitter:image",
      content: `${import.meta.env.VITE_APP_URL}/images/social.jpg`,
    },

    // Structured Data
    jsonLd(breadcrumbs),
  ];
}

export async function loader() {
  return {
    posts: await Post.findAll(),
  };
}

export default function Page({ loaderData }: Route.ComponentProps) {
  return (
    <PageContext.Provider value={{ fileName: "src/routes/blog.tsx", isError: false }}>
      <Layout className="flex-col space-y-6 md:space-y-8">
        <h1 className="text-2xl font-bold md:text-3xl">Blog</h1>
        <Text>
          <p>I write about what I’m working on and what I learn along the way.</p>
        </Text>
        <ul>
          {loaderData.posts.map((post) => (
            <Item
              key={post.slug}
              href={`/blog/${post.slug}`}
              title={post.title}
              icon={<RiFileTextLine className="text-neutral-500" />}
              year={post.created.slice(0, 4)}
            />
          ))}
        </ul>
      </Layout>
    </PageContext.Provider>
  );
}
