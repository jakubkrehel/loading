import { SPINNERS } from "loading-dev";
import Link from "next/link";
import { Text } from "@/components/ui/text";
import type { SpinnerItem } from "@/lib/catalog";

export default function SpinnerCard({ item }: { item: SpinnerItem }) {
  const Spinner = SPINNERS[item.slug];

  return (
    <Link className="group rounded-3xl" href={item.href} prefetch={false}>
      <div className="relative flex h-52 [content-visibility:auto] flex-col items-center justify-center rounded-3xl border border-border bg-background-subtle p-1 transition-colors duration-200 ease-out hover-hover:group-hover:bg-background">
        <div className="mt-4 flex size-full items-center justify-center">
          <Spinner size={24} />
        </div>
        <div className="w-full px-2 py-1.5 text-center">
          <Text as="span" color="content-subtle" size="sm" weight="semimedium">
            {item.name}
          </Text>
        </div>
      </div>
    </Link>
  );
}
