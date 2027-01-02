"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { TextField } from "@carebridge/ui/molecules/text-field";
import { Button } from "@carebridge/ui/atoms/index";
export function EnquiryForm() {
  const router = useRouter(),
    [error, setError] = useState("");
  return (
    <form
      className="grid max-w-2xl gap-5 rounded-xl border bg-card p-6"
      onSubmit={(e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        if (Object.values(data).some((v) => !String(v).trim()))
          return setError("Complete the required fields.");
        try {
          const drafts = JSON.parse(
            sessionStorage.getItem("cb-demo-leads") || "[]",
          );
          sessionStorage.setItem(
            "cb-demo-leads",
            JSON.stringify([
              {
                ...data,
                id: "DRAFT-" + Date.now(),
                source: "Website",
                priority: "Normal",
                coordinator: "Unassigned",
                status: "New",
                created: new Date().toISOString().slice(0, 10),
              },
              ...drafts,
            ]),
          );
          router.push("/leads");
        } catch {
          setError("Browser storage is unavailable. No enquiry was saved.");
        }
      }}
    >
      <TextField
        id="name"
        label="Fictional name"
        name="name"
        maxLength={80}
        required
      />
      <TextField
        id="country"
        label="Country"
        name="country"
        maxLength={60}
        required
      />
      <TextField
        id="treatment"
        label="Requested service"
        name="treatment"
        maxLength={80}
        required
      />
      {error && <p role="alert">{error}</p>}
      <Button type="submit">Save demo enquiry</Button>
    </form>
  );
}
