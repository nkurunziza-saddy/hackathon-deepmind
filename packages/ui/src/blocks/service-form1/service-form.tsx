"use client";

import type React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@hackathon-deepmind/ui/components/card";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@hackathon-deepmind/ui/components/field";
import { Input } from "@hackathon-deepmind/ui/components/input";

export interface FormFieldItem {
  id: string;
  label: string;
  placeholder?: string;
  type?: string;
  description?: string;
  signText: string;
}

export interface ServiceForm1Props {
  title: string;
  description?: string;
  fields: FormFieldItem[];
  submitText?: string;
  footerInfo?: React.ReactNode;
  onSubmit?: (e: React.FormEvent) => void;
  renderSignButton?: (text: string) => React.ReactNode;
}

export function ServiceForm1({
  title,
  description,
  fields,
  submitText = "Submit",
  footerInfo,
  onSubmit,
  renderSignButton,
}: ServiceForm1Props) {
  return (
    <Card className="border shadow-xs">
      <CardHeader className="border-b bg-muted/20 p-4">
        <div className="typeset">
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <form onSubmit={onSubmit}>
          <FieldGroup className="space-y-4">
            {fields.map((f) => (
              <Field key={f.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <FieldLabel htmlFor={f.id} className="text-xs font-semibold">
                    {f.label}
                  </FieldLabel>
                  {renderSignButton && renderSignButton(f.signText)}
                </div>
                <Input
                  id={f.id}
                  type={f.type || "text"}
                  placeholder={f.placeholder}
                  className="bg-background h-9 text-xs"
                />
                {f.description && (
                  <FieldDescription className="text-[11px] text-muted-foreground">
                    {f.description}
                  </FieldDescription>
                )}
              </Field>
            ))}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-3 border-t bg-muted/10 p-4">
        {footerInfo ? footerInfo : <div />}
        <Button size="sm" type="button" onClick={(e) => onSubmit?.(e)}>
          {submitText}
        </Button>
      </CardFooter>
    </Card>
  );
}
