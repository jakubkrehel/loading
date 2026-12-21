import type { MDXContent } from "mdx/types";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ExamplesProvider } from "@/components/code/examples-provider";
import CodePanel from "@/components/mdx/code-panel";
import Demo from "@/components/mdx/demo";
import LiveSnippet from "@/components/spinner-detail/live-snippet";
import PrevNext from "@/components/spinner-detail/prev-next";
import { CustomizationProvider } from "@/components/spinner-detail/spinner-customization";
import SpinnerPreview from "@/components/spinner-detail/spinner-preview";
import PageHeader from "@/components/ui/page-header";
import Separator from "@/components/ui/separator";
import {
  getAdjacentSpinners,
  getSpinner,
  type SpinnerParams,
  spinnerParams,
} from "@/lib/catalog";
import { PROSE_SECTION_ID, SITE_DESCRIPTION } from "@/lib/constants";
import { documentParts } from "@/lib/content";
import { highlight } from "@/lib/highlight";
import artwork from "../../../../../build/html.json";

const SNIPPET_HEIGHT_BY_OPTION_COUNT = ["min-h-51", "min-h-66", "min-h-71"];

export const generateStaticParams = spinnerParams;

export async function generateMetadata({
  params,
}: {
  params: Promise<SpinnerParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getSpinner(slug);
  return {
    description: item?.description ?? SITE_DESCRIPTION,
    title: item?.name ?? "Spinners",
  };
}

export default async function SpinnerPage({
  params,
}: {
  params: Promise<SpinnerParams>;
}) {
  const { slug } = await params;
  const item = getSpinner(slug);

  if (!item) {
    notFound();
  }

  const drawing = artwork[item.slug];
  const { next, previous } = getAdjacentSpinners(slug);

  const sections = await Promise.all(
    documentParts(item).map(async (part) => {
      const { default: Content }: { default: MDXContent } = await import(
        `@/content/${part}.mdx`
      );
      return { Content, part };
    })
  );

  const components = {
    Demo: (props: { name: string }) => <Demo {...props} item={item} />,
  };

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        description={item.description}
        eyebrow="Component/"
        title={item.name}
      />
      <ExamplesProvider
        artwork={drawing}
        item={item}
        key={slug}
        react={highlight(item, "react")}
      >
        <div className="flex flex-col">
          <CodePanel className="@container">
            <CustomizationProvider item={item}>
              <SpinnerPreview />
              <div
                className={
                  SNIPPET_HEIGHT_BY_OPTION_COUNT[item.options?.length ?? 0]
                }
              >
                <LiveSnippet />
              </div>
            </CustomizationProvider>
          </CodePanel>
          <div className="flex flex-col [&>figure]:mt-6" id={PROSE_SECTION_ID}>
            {sections.map(({ Content, part }) => (
              <Content components={components} key={part} />
            ))}
          </div>
        </div>
      </ExamplesProvider>
      {(previous || next) && (
        <>
          <Separator />
          <PrevNext next={next} previous={previous} />
        </>
      )}
    </div>
  );
}
