import CopyButton from "@/components/ui/copy-button";
import { Text } from "@/components/ui/text";

const PACKAGE = "loading-dev";

export default function InstallCommand() {
  return (
    <div className="flex h-12 w-full items-center gap-2 rounded-2xl border border-border bg-background-subtle pe-1 ps-4">
      <Text as="span" color="content-subtle" font="mono" size="sm">
        $
      </Text>
      <Text
        as="span"
        className="min-w-px flex-1"
        color="content-subtle"
        font="mono"
        size="sm"
      >
        npm install <span className="text-orange">{PACKAGE}</span>
      </Text>
      <CopyButton
        event={{ name: "Install Copied" }}
        size="lg"
        text={`npm install ${PACKAGE}`}
      />
    </div>
  );
}
