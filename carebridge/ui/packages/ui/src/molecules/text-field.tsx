import type { ComponentProps } from "react";
import { Input, Label } from "../atoms/index";
export function TextField({
  label,
  id,
  hint,
  ...props
}: ComponentProps<"input"> & { id: string; label: string; hint?: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>
        {label}
        {props.required ? " *" : ""}
      </Label>
      <Input
        {...props}
        id={id}
        aria-describedby={hint ? id + "-hint" : undefined}
      />
      {hint && (
        <small id={id + "-hint"} className="text-muted-foreground">
          {hint}
        </small>
      )}
    </div>
  );
}
