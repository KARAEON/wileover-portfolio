"use client";

import { Mail, MessageSquareText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { portfolioContent } from "@/content/portfolio";
import { ContactForm } from "./contact-form";

type ContactModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ContactModal({ open, onOpenChange }: ContactModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-2xl bg-secondary p-5">
            <DialogHeader>
              <DialogTitle>Send a message</DialogTitle>
              <DialogDescription>
                Fill out the form to see a submission confirmation. This demo does not send or store
                messages; you can email me directly using the address below.
              </DialogDescription>
            </DialogHeader>

            <Separator className="my-5" />

            <div className="space-y-4 text-sm leading-7 text-muted-foreground">
              <div className="flex items-start gap-3">
                <span className="mt-1 flex size-9 items-center justify-center rounded-md bg-card text-foreground">
                  <Mail className="size-4" />
                </span>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p>{portfolioContent.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-1 flex size-9 items-center justify-center rounded-md bg-card text-foreground">
                  <MessageSquareText className="size-4" />
                </span>
                <div>
                  <p className="font-medium text-foreground">Response window</p>
                  <p>{portfolioContent.contact.responseTime}</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ContactForm onSuccess={() => onOpenChange(false)} />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
