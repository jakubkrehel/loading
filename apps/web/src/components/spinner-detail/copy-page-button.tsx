"use client";

import { ChevronDownIcon, CopyIcon } from "@radix-ui/react-icons";
import { track } from "@vercel/analytics";
import { useFramework } from "@/components/code/framework-provider";
import { FIELD_BUTTON } from "@/components/ui/button-styles";
import CopyAnnouncement from "@/components/ui/copy-announcement";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Text } from "@/components/ui/text";
import ClaudeIcon from "@/icons/claude-icon";
import MarkdownIcon from "@/icons/markdown-icon";
import OpenaiIcon from "@/icons/openai-icon";
import { markdownHref } from "@/lib/catalog";
import { DOMAIN } from "@/lib/constants";
import { useCopy } from "@/lib/use-copy";
import { cn } from "@/lib/utils";

function assistantPrompt(markdownUrl: string) {
  return encodeURIComponent(
    `Read ${markdownUrl} so I can ask questions about it.`
  );
}

export default function CopyPageButton({ slug }: { slug: string }) {
  const { framework } = useFramework();
  const markdownPath = markdownHref(slug, framework);
  return (
    <CopyPageMenu key={markdownPath} markdownPath={markdownPath} slug={slug} />
  );
}

function CopyPageMenu({
  markdownPath,
  slug,
}: {
  markdownPath: string;
  slug: string;
}) {
  const { announcement, copy, status } = useCopy("Page copied as Markdown");
  const markdownUrl = `${DOMAIN}${markdownPath}`;

  async function readMarkdown(signal: AbortSignal) {
    const response = await fetch(markdownPath, { signal });
    if (!response.ok) {
      throw new Error(`Could not load ${markdownPath}`);
    }
    return response.text();
  }

  return (
    <div className="flex flex-col gap-1.5">
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            FIELD_BUTTON,
            "bg-background px-3 hover-hover:hover:bg-modal-hovered"
          )}
        >
          <Text
            as="span"
            className="flex-1"
            color="content"
            size="sm"
            weight="medium"
          >
            {status === "copied" ? "Copied" : "Copy page"}
          </Text>
          <ChevronDownIcon className="size-4 text-content-subtle transition-transform duration-200 ease-out group-data-popup-open:rotate-180" />
        </DropdownMenuTrigger>

        <DropdownMenuContent align="start" className="w-(--anchor-width)">
          <DropdownMenuItem
            onClick={async () => {
              if (await copy(readMarkdown)) {
                track("Page Exported", { spinner: slug, target: "clipboard" });
              }
            }}
          >
            <CopyIcon />
            Copy to clipboard
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              track("Page Exported", { spinner: slug, target: "markdown" })
            }
            render={<a href={markdownPath} rel="noreferrer" target="_blank" />}
          >
            <MarkdownIcon />
            View as markdown
          </DropdownMenuItem>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onClick={() =>
              track("Page Exported", { spinner: slug, target: "chatgpt" })
            }
            render={
              <a
                href={`https://chatgpt.com/?hints=search&q=${assistantPrompt(markdownUrl)}`}
                rel="noreferrer"
                target="_blank"
              />
            }
          >
            <OpenaiIcon />
            Open in ChatGPT
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() =>
              track("Page Exported", { spinner: slug, target: "claude" })
            }
            render={
              <a
                href={`https://claude.ai/new?q=${assistantPrompt(markdownUrl)}`}
                rel="noreferrer"
                target="_blank"
              />
            }
          >
            <ClaudeIcon />
            Open in Claude
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {status === "failed" && (
        <Text as="p" className="mx-2" color="content-subtle" size="sm">
          {announcement}
        </Text>
      )}
      <CopyAnnouncement>{announcement}</CopyAnnouncement>
    </div>
  );
}
