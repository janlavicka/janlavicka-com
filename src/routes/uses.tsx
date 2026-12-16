import type { BreadcrumbList, WebPage, WithContext } from "schema-dts";
import { Item, Layout, Text } from "@/components";
import { PageContext } from "@/contexts";
import { jsonLd } from "@/utils";

export function meta() {
  const webPage: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Uses",
    description: "A look at Jan Lavička’s everyday setup and the tools he uses day to day.",
    url: `${import.meta.env.VITE_APP_URL}/uses`,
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
        name: "Uses",
      },
    ],
  };

  return [
    {
      tagName: "link",
      rel: "canonical",
      content: `${import.meta.env.VITE_APP_URL}/uses`,
    },
    {
      name: "robots",
      content: "index, follow",
    },
    {
      title: "Things I Use Day to Day • Jan Lavička",
    },
    {
      name: "description",
      content: "A look at Jan Lavička’s everyday setup and the tools he uses day to day.",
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
      content: `${import.meta.env.VITE_APP_URL}/uses`,
    },
    {
      property: "og:title",
      content: "Things I Use Day to Day",
    },
    {
      property: "og:description",
      content: "A look at Jan Lavička’s everyday setup and the tools he uses day to day.",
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
      content: "Things I Use Day to Day",
    },
    {
      name: "twitter:description",
      content: "A look at Jan Lavička’s everyday setup and the tools he uses day to day.",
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
    <PageContext.Provider value={{ fileName: "src/routes/uses.tsx", isError: false }}>
      <Layout className="flex-col space-y-6 md:space-y-8">
        <h1 className="text-2xl font-bold md:text-3xl">Uses</h1>

        <Text>
          <p>These are the things I use day to day.</p>
        </Text>

        <section>
          <h2 className="mb-2 text-lg font-bold">Desktop Apps</h2>
          <ul>
            <Item
              href="https://www.google.com/chrome/?ref=janlavicka.com"
              title="Google Chrome"
              description="Browsing and debugging websites"
              icon="/images/uses/chrome.png"
            />
            <Item
              href="https://code.visualstudio.com/?ref=janlavicka.com"
              title="Visual Studio Code"
              description="My everyday code editor"
              icon="/images/uses/visual-studio-code.png"
            />
            <Item
              href="https://www.postman.com/?ref=janlavicka.com"
              title="Postman"
              description="Designing and testing APIs"
              icon="/images/uses/postman.png"
            />
            <Item
              href="https://tableplus.com/?ref=janlavicka.com"
              title="TablePlus"
              description="Working with Postgres, MySQL and SQLite"
              icon="/images/uses/tableplus.png"
            />
            <Item
              href="https://filezilla-project.org/?ref=janlavicka.com"
              title="FileZilla"
              description="FTP transfers"
              icon="/images/uses/filezilla.png"
            />
            <Item
              href="https://hyper.is/?ref=janlavicka.com"
              title="Hyper"
              description={
                <>
                  Terminal emulator with{" "}
                  <a className="relative" href="https://github.com/wesbos/hyperterm-cobalt2-theme?ref=janlavicka.com">
                    Cobalt2 theme
                  </a>
                </>
              }
              icon="/images/uses/hyper.png"
            />
            <Item
              href="https://www.loom.com/?ref=janlavicka.com"
              title="Loom"
              description="Recording demos and bugs"
              icon="/images/uses/loom.png"
            />
            <Item
              href="https://slack.com/?ref=janlavicka.com"
              title="Slack"
              description="Team chat"
              icon="/images/uses/slack.png"
            />
            <Item
              href="https://ollama.com/?ref=janlavicka.com"
              title="Ollama"
              description="Running language models locally"
              icon="/images/uses/ollama.png"
            />
            <Item
              href="https://www.sublimetext.com/3?ref=janlavicka.com"
              title="Sublime Text 3"
              description={
                <>
                  Fast text editor with{" "}
                  <a className="relative" href="https://github.com/wesbos/cobalt2?ref=janlavicka.com">
                    Cobalt2 theme
                  </a>
                </>
              }
              icon="/images/uses/sublime-text.png"
            />
            <Item
              href="https://cyberduck.io/?ref=janlavicka.com"
              title="Cyberduck"
              description="FTP, SFTP and cloud storage"
              icon="/images/uses/cyberduck.png"
            />
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold">Terminal Tools</h2>
          <ul>
            <Item
              href="https://brew.sh/?ref=janlavicka.com"
              title="Homebrew"
              description="Installing packages on macOS"
              icon="/images/uses/homebrew.png"
            />
            <Item
              href="https://github.com/nvm-sh/nvm?ref=janlavicka.com"
              title="NVM"
              description="Switching Node.js versions"
              icon="/images/uses/nvm.png"
            />
            <Item
              href="https://www.anthropic.com/claude-code?ref=janlavicka.com"
              title="Claude Code"
              description="Coding assistant in the terminal"
              icon="/images/uses/claude-code.png"
            />
          </ul>
        </section>

        <section>
          <h2 className="mb-2 text-lg font-bold">Visual Studio Code Extensions</h2>
          <ul>
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=wesbos.theme-cobalt2&ref=janlavicka.com"
              title="Cobalt2"
              description="Editor color theme"
              icon="/images/extensions/theme-cobalt2.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=GitHub.copilot&ref=janlavicka.com"
              title="GitHub Copilot"
              description="Inline code completions"
              icon="/images/extensions/copilot.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=wix.vscode-import-cost&ref=janlavicka.com"
              title="Import Cost"
              description="Bundle size of imported packages"
              icon="/images/extensions/vscode-import-cost.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=emmanuelbeziat.vscode-great-icons&ref=janlavicka.com"
              title="VSCode Great Icons"
              description="File and folder icons"
              icon="/images/extensions/vscode-great-icons.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode&ref=janlavicka.com"
              title="Prettier"
              description="Formatting code on save"
              icon="/images/extensions/prettier-vscode.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=bradlc.vscode-tailwindcss&ref=janlavicka.com"
              title="Tailwind CSS IntelliSense"
              description="Class name autocomplete and linting"
              icon="/images/extensions/vscode-tailwindcss.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=heybourn.headwind&ref=janlavicka.com"
              title="Headwind"
              description="Sorting Tailwind classes"
              icon="/images/extensions/headwind.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=steoates.autoimport&ref=janlavicka.com"
              title="Auto Import"
              description="Importing missing modules"
              icon="/images/extensions/autoimport.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=eg2.vscode-npm-script&ref=janlavicka.com"
              title="NPM"
              description="Running npm scripts"
              icon="/images/extensions/vscode-npm-script.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=mhutchie.git-graph&ref=janlavicka.com"
              title="Git Graph"
              description="Visualizing branches and commits"
              icon="/images/extensions/git-graph.png"
            />
            <Item
              href="https://marketplace.visualstudio.com/items?itemName=eamodio.gitlens&ref=janlavicka.com"
              title="GitLens"
              description="Git blame and file history"
              icon="/images/extensions/gitlens.png"
            />
          </ul>
        </section>
      </Layout>
    </PageContext.Provider>
  );
}
