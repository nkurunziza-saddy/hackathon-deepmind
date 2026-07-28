import * as LucideIcons from "lucide-react";
import React from "react";

export interface IconPlaceholderProps extends React.SVGProps<SVGSVGElement> {
  lucide?: string;
  tabler?: string;
  hugeicons?: string;
  phosphor?: string;
  remixicon?: string;
}

export function IconPlaceholder({
  lucide,
  tabler,
  hugeicons,
  phosphor,
  remixicon,
  ...props
}: IconPlaceholderProps) {
  // Map "Loader2Icon" -> "Loader2"
  const iconName = lucide?.replace("Icon", "") || "HelpCircle";
  const Icon = (LucideIcons as any)[iconName] || LucideIcons.HelpCircle;
  return <Icon {...props as any} />;
}
