"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { savePageModule } from "@/actions/page-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTENT_FIELD_MAX,
  type ContentField,
  type ContentOverrides,
} from "@/constants/page-content";

/**
 * One page module. Each field starts from the approved text; changed
 * fields are marked, and "Reset to approved" restores the text pack wording.
 */
export function PageModuleForm({
  moduleKey,
  fields,
  stored,
}: {
  moduleKey: string;
  fields: readonly ContentField[];
  stored: ContentOverrides;
}) {
  const initial = Object.fromEntries(
    fields.map((f) => [f.path, stored[f.path] ?? f.approved]),
  );
  const [values, setValues] = useState<Record<string, string>>(initial);
  const [saved, setSaved] = useState<Record<string, string>>(initial);
  const [pending, startTransition] = useTransition();

  const dirty = fields.some((f) => values[f.path] !== saved[f.path]);

  function save(next: Record<string, string>) {
    startTransition(async () => {
      const result = await savePageModule(moduleKey, next);
      if (result.status === "error") {
        toast.error(result.message);
        return;
      }
      setValues(next);
      setSaved(next);
      toast.success(result.message);
    });
  }

  const approvedAll = Object.fromEntries(
    fields.map((f) => [f.path, f.approved]),
  );

  return (
    <form
      className="grid gap-5"
      onSubmit={(e) => {
        e.preventDefault();
        save(values);
      }}
    >
      {fields.map((f) => {
        const id = `${moduleKey}-${f.path}`;
        const changed = values[f.path].trim() !== f.approved;
        const Field = f.multiline ? Textarea : Input;
        return (
          <div key={f.path} className="grid gap-1.5">
            <div className="flex items-center gap-2">
              <Label htmlFor={id}>{f.label}</Label>
              {changed ? <Badge variant="secondary">Changed</Badge> : null}
              {changed ? (
                <button
                  type="button"
                  className="ml-auto text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                  onClick={() =>
                    setValues((v) => ({ ...v, [f.path]: f.approved }))
                  }
                >
                  Reset to approved
                </button>
              ) : null}
            </div>
            {f.choices ? (
              <select
                id={id}
                className="min-h-11 w-full rounded-md border bg-background p-2"
                value={values[f.path]}
                onChange={(e) =>
                  setValues({ ...values, [f.path]: e.target.value })
                }
              >
                {f.choices.map((src) => (
                  <option key={src} value={src}>
                    {src.split("/").pop()}
                  </option>
                ))}
              </select>
            ) : (
              <Field
                id={id}
                value={values[f.path]}
                maxLength={CONTENT_FIELD_MAX}
                rows={f.multiline ? 3 : undefined}
                onChange={(e) =>
                  setValues((v) => ({ ...v, [f.path]: e.target.value }))
                }
              />
            )}
            {changed ? (
              <p className="text-xs text-muted-foreground">
                Approved: {f.approved}
              </p>
            ) : null}
          </div>
        );
      })}
      <div className="flex flex-wrap gap-3">
        <Button type="submit" disabled={pending || !dirty}>
          {pending ? "Saving…" : "Save section"}
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={pending}
          onClick={() => save(approvedAll)}
        >
          Reset section to approved
        </Button>
      </div>
    </form>
  );
}
