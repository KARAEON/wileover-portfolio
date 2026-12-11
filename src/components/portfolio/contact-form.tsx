"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, ExternalLink, SendHorizonal } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { portfolioContent } from "@/content/portfolio";
import { contactSchema, type ContactFormValues } from "@/lib/validation/contact";

export function ContactForm({ onSuccess }: { onSuccess?: () => void }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = handleSubmit((values) => {
    toast.success(`Thanks, ${values.name}!`, {
      description: "Your message was submitted. This demo does not send or store messages.",
      icon: (
        <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-3.5" strokeWidth={3} />
        </span>
      ),
      className:
        "!w-[min(26rem,calc(100vw-2rem))] !items-start !gap-3 !rounded-md !border-primary/35 !bg-card !px-4 !py-4 !text-card-foreground !shadow-[var(--shadow-premium)]",
      classNames: {
        title: "!text-sm !font-semibold !leading-5",
        description: "!mt-1 !text-[13px] !leading-5 !text-muted-foreground",
        icon: "!mt-0.5 !size-5",
      },
      duration: 5000,
    });

    reset();
    onSuccess?.();
  });

  return (
    <form className="grid gap-5" onSubmit={onSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2.5">
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Your name" {...register("name")} />
          {errors.name ? (
            <p className="text-sm text-rose-500">{errors.name.message}</p>
          ) : null}
        </div>

        <div className="grid gap-2.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
          {errors.email ? (
            <p className="text-sm text-rose-500">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-2.5">
        <Label htmlFor="subject">Service / Subject</Label>
        <Input
          id="subject"
          placeholder="What service, project, or opportunity is this about?"
          {...register("subject")}
        />
        {errors.subject ? (
          <p className="text-sm text-rose-500">{errors.subject.message}</p>
        ) : null}
      </div>

      <div className="grid gap-2.5">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          placeholder="Share some context about your project, opportunity, or idea."
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-sm text-rose-500">{errors.message.message}</p>
        ) : null}
      </div>

      <Button
        type="submit"
        size="lg"
        className="group mt-2 w-full sm:w-fit"
      >
        Submit Message
        <SendHorizonal className="transition-transform duration-300 group-hover:translate-x-0.5" />
      </Button>

      <p className="text-sm text-muted-foreground">
        Prefer direct contact? Email{" "}
        <a
          href={`mailto:${portfolioContent.email}`}
          className="inline-flex items-center gap-1 font-medium text-foreground transition-colors hover:text-primary"
        >
          {portfolioContent.email}
          <ExternalLink className="size-3.5" />
        </a>
        .
      </p>
    </form>
  );
}
