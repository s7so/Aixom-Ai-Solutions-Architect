"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowUpRight,
  Check,
  Loader2,
  Mail,
  MessageSquare,
  Clock,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { services, pricingTiers } from "@/lib/data";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("A valid email is required"),
  company: z.string().optional(),
  service: z.string().min(1, "Pick a service"),
  budget: z.string().min(1, "Pick a budget range"),
  timeline: z.string().min(1, "Pick a timeline"),
  projectType: z.string().optional(),
  message: z.string().min(10, "Tell us a bit more (at least 10 characters)"),
});

type FormValues = z.infer<typeof schema>;

const budgetOptions = [
  "Under $2k",
  "$2k – $5k",
  "$5k – $15k",
  "$15k – $50k",
  "$50k+",
  "Open / Not sure yet",
];

const timelineOptions = [
  "ASAP (this week)",
  "2–4 weeks",
  "1–3 months",
  "3+ months",
  "Flexible / Exploring",
];

export function Contact() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      service: "",
      budget: "",
      timeline: "",
      projectType: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data?.error ?? "Submission failed");
      }
      setSubmitted(true);
      reset();
      toast({
        title: "Inquiry received",
        description: "Our team will reach out within one business day.",
      });
    } catch (err) {
      toast({
        title: "Something went wrong",
        description: (err as Error).message,
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32 overflow-hidden bg-foreground/[0.015]"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />

      {/* Ambient gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[40rem] w-[40rem] rounded-full bg-amber-500/8 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — Pitch + meta */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-amber-500/90 mb-5">
              <span className="h-px w-8 bg-amber-500/60" />
              Start a project
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-foreground leading-[1.05]">
              Let's architect
              <br />
              <span className="text-gradient-warm">your next visual.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Tell us about your brand, your launch, or the campaign you've been
              sketching in your head. We'll respond within one business day with
              a creative lead, a tentative scope, and a discovery call slot.
            </p>

            <div className="mt-10 space-y-4">
              {[
                { icon: Mail, label: "Email", value: "studio@aixom.ai", href: "mailto:studio@aixom.ai" },
                { icon: Clock, label: "Response time", value: "Within 1 business day" },
                { icon: MapPin, label: "Studio", value: "Remote · Global client base" },
              ].map((m) => (
                <div key={m.label} className="flex items-start gap-3">
                  <div className="h-9 w-9 rounded-lg bg-foreground/[0.04] border border-border/40 flex items-center justify-center flex-shrink-0">
                    <m.icon className="h-4 w-4 text-amber-500/80" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground mb-0.5">
                      {m.label}
                    </div>
                    {m.href ? (
                      <a href={m.href} className="text-sm text-foreground hover:text-amber-500 transition-colors">
                        {m.value}
                      </a>
                    ) : (
                      <div className="text-sm text-foreground">{m.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-5 rounded-2xl border border-border/40 bg-card/30">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <div className="text-sm font-medium text-foreground">Prefer email?</div>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Reach the founder directly at{" "}
                <a href="mailto:founder@aixom.ai" className="text-amber-500 hover:underline">
                  founder@aixom.ai
                </a>{" "}
                for Atelier-tier engagements.
              </p>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="relative rounded-3xl border border-border/40 bg-card/40 backdrop-blur-sm p-6 sm:p-8 lg:p-10 border-gradient">
              {submitted ? (
                <div className="flex flex-col items-center justify-center text-center py-16">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4, type: "spring" }}
                    className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mb-6 shadow-xl shadow-amber-500/30"
                  >
                    <Check className="h-8 w-8 text-black" strokeWidth={3} />
                  </motion.div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-3">
                    Inquiry received
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-md leading-relaxed mb-8">
                    Thank you. Our team will review your brief and respond within
                    one business day with next steps and a discovery-call slot.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => setSubmitted(false)}
                    className="bg-foreground/[0.04] border-border/60"
                  >
                    Submit another inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Your name" error={errors.name?.message} required>
                      <Input
                        {...register("name")}
                        placeholder="Alex Mercer"
                        className="h-11 bg-background/60 border-border/60"
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message} required>
                      <Input
                        {...register("email")}
                        type="email"
                        placeholder="alex@brand.com"
                        className="h-11 bg-background/60 border-border/60"
                      />
                    </Field>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Company" hint="optional">
                      <Input
                        {...register("company")}
                        placeholder="Brand Studio Inc."
                        className="h-11 bg-background/60 border-border/60"
                      />
                    </Field>
                    <Field label="Project type" hint="optional">
                      <Input
                        {...register("projectType")}
                        placeholder="Launch campaign, rebrand, ..."
                        className="h-11 bg-background/60 border-border/60"
                      />
                    </Field>
                  </div>

                  <Field label="Which service?" error={errors.service?.message} required>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {services.map((s) => (
                        <label
                          key={s.id}
                          className={cn(
                            "flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-border/40 bg-background/40 cursor-pointer transition-all hover:border-amber-500/40 hover:bg-amber-500/[0.04] has-[:checked]:border-amber-500 has-[:checked]:bg-amber-500/10"
                          )}
                        >
                          <input
                            type="radio"
                            value={s.title}
                            {...register("service")}
                            className="sr-only"
                          />
                          <s.icon className="h-4 w-4 text-amber-500/80 flex-shrink-0" />
                          <span className="text-sm text-foreground/85">{s.title}</span>
                        </label>
                      ))}
                    </div>
                  </Field>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label="Budget" error={errors.budget?.message} required>
                      <SelectPill name="budget" options={budgetOptions} register={register} />
                    </Field>
                    <Field label="Timeline" error={errors.timeline?.message} required>
                      <SelectPill name="timeline" options={timelineOptions} register={register} />
                    </Field>
                  </div>

                  <Field
                    label="Tell us about the project"
                    error={errors.message?.message}
                    required
                    hint={`${5000} char max`}
                  >
                    <Textarea
                      {...register("message")}
                      rows={5}
                      placeholder="We're launching a clean-beauty line in Q3 and need a 90-day social content system plus a 30-second brand film. Audience is Gen Z + younger Millennials in NA + EU..."
                      className="bg-background/60 border-border/60 resize-none scroll-styled"
                    />
                  </Field>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                    <div className="text-xs text-muted-foreground flex items-center gap-1.5">
                      <MessageSquare className="h-3.5 w-3.5" />
                      No spam · No newsletter · Just a reply
                    </div>
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="h-12 px-7 bg-gradient-to-br from-[#F5D061] via-[#E8B65A] to-[#FF6B4A] text-black hover:opacity-90 font-medium shadow-xl shadow-amber-500/20 disabled:opacity-60 group w-full sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit inquiry
                          <ArrowUpRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  hint,
  error,
  required,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <Label className="text-xs uppercase tracking-[0.14em] text-foreground/80">
          {label}
          {required && <span className="text-amber-500 ml-1">*</span>}
        </Label>
        {hint && (
          <span className="text-[11px] text-muted-foreground">{hint}</span>
        )}
      </div>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-rose-500">{error}</p>
      )}
    </div>
  );
}

function SelectPill({
  name,
  options,
  register,
}: {
  name: "budget" | "timeline";
  options: string[];
  register: ReturnType<typeof useForm<FormValues>>["register"];
}) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((opt) => (
        <label
          key={opt}
          className={cn(
            "px-3 py-1.5 rounded-full border border-border/40 bg-background/40 text-xs text-foreground/80 cursor-pointer transition-all hover:border-amber-500/40 hover:bg-amber-500/[0.04] has-[:checked]:border-amber-500 has-[:checked]:bg-amber-500/10 has-[:checked]:text-foreground"
          )}
        >
          <input
            type="radio"
            value={opt}
            {...register(name)}
            className="sr-only"
          />
          {opt}
        </label>
      ))}
    </div>
  );
}
