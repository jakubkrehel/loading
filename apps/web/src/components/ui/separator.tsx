import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "@/lib/utils";

export default function Separator({ className }: { className?: string }) {
  return <SeparatorPrimitive className={cn("h-px bg-border", className)} />;
}
