"use client";

import { Button } from "@hackathon-deepmind/ui/components/button";
import { Hand } from "lucide-react";

export function SignTextButton({
  text,
  label = "Sign",
}: {
  text: string;
  label?: string;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={() => {
        window.dispatchEvent(
          new CustomEvent("ikiraro:sign", {
            detail: { text },
          })
        );
      }}
    >
      <Hand data-icon="inline-start" />
      {label}
    </Button>
  );
}

