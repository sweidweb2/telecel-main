"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
  type RefObject,
} from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import { submitInquiry } from "@/actions/inquiries";
import { TurnstileWidget } from "@/components/security/turnstile-widget";
import Link from "next/link";

import {
  IsoEnvelopeCheck,
  IsoReply,
  IsoRoute,
  IsoSpecialist,
} from "@/components/marketing/contact-thanks-icons";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Heading } from "@/components/ui/heading";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import {
  AREA_OF_INTEREST_OPTIONS,
  CONTACT_CONSENT_LABEL,
  CONTACT_METHODS,
  COUNTRY_OPTIONS,
  INQUIRY_INTENTS,
} from "@/constants/inquiries";
import { ROUTES } from "@/constants/routes";
import type { InquiryIntent } from "@/types/inquiry";
import {
  submitInquirySchema,
  type SubmitInquiryInput,
} from "@/validations/inquiries";
import { CONTACT, HOME } from "@/constants/text-pack";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

/** Public routes from the approved sitemap: Talk to Sales, Request a Demo. */
const PUBLIC_INTENTS = INQUIRY_INTENTS.filter(
  (option) => option.value === "sales" || option.value === "demo",
);

/** Without a site key the server rejects every submit, so block it up front. */
const TURNSTILE_ENABLED = Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY);

type ContactFormProps = {
  defaultIntent?: InquiryIntent;
  /** Pre-selected area of interest (validated by the page). */
  defaultArea?: string;
  /** Pre-filled business need (e.g. a brief from the route console). */
  defaultNeed?: string;
  /** Page the form is embedded on, stored with the inquiry. */
  sourcePath?: string;
};

export function ContactForm({
  defaultIntent = "sales",
  defaultArea,
  defaultNeed,
  sourcePath = ROUTES.contact,
}: ContactFormProps) {
  const [isPending, startTransition] = useTransition();
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [pendingValues, setPendingValues] = useState<SubmitInquiryInput | null>(
    null,
  );
  /** Bumped after a failed submit so Turnstile issues a fresh challenge. */
  const [turnstileKey, setTurnstileKey] = useState(0);
  const sentHeadingRef = useRef<HTMLHeadingElement>(null);
  const startedRef = useRef(false);

  function onFormFocus() {
    if (startedRef.current) return;
    startedRef.current = true;
    track("form_start", { form: "inquiry", location: sourcePath });
  }

  /** Field names only, never values (no PII in analytics). */
  function onInvalid(fieldErrors: Record<string, unknown>) {
    track("form_validation_error", {
      form: "inquiry",
      fields: Object.keys(fieldErrors).join(","),
    });
  }

  const {
    register,
    control,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<SubmitInquiryInput>({
    resolver: zodResolver(submitInquirySchema),
    defaultValues: {
      intent: defaultIntent,
      fullName: "",
      company: "",
      jobRole: "",
      email: "",
      countryCode: undefined,
      areaOfInterest: defaultArea as SubmitInquiryInput["areaOfInterest"],
      businessNeed: defaultNeed ?? "",
      preferredContactMethod: "email",
      consent: undefined,
      turnstileToken: "",
      sourcePath,
    },
  });

  const intent = useWatch({ control, name: "intent" });

  const handleTurnstileToken = useCallback(
    (token: string) => {
      setValue("turnstileToken", token, { shouldValidate: true });
    },
    [setValue],
  );

  const clearTurnstileToken = useCallback(() => {
    setValue("turnstileToken", "", { shouldValidate: true });
  }, [setValue]);

  /** Valid values wait here while the visitor reviews them in the dialog. */
  function onSubmit(values: SubmitInquiryInput) {
    setPendingValues(values);
  }

  function onConfirmSend() {
    const values = pendingValues;
    if (!values) return;
    startTransition(async () => {
      const result = await submitInquiry(values);
      setPendingValues(null);
      if (result.status === "error") {
        toast.error(result.message);
        clearTurnstileToken();
        setTurnstileKey((key) => key + 1);
        return;
      }
      track("generate_lead", {
        form: "inquiry",
        intent: values.intent,
        area: values.areaOfInterest,
      });
      setSentMessage(result.message ?? HOME.final.confirmation);
    });
  }

  useEffect(() => {
    if (sentMessage) sentHeadingRef.current?.focus();
  }, [sentMessage]);

  if (sentMessage) {
    return (
      <ContactThanks
        headingRef={sentHeadingRef}
        message={sentMessage}
        showHomeLink={sourcePath !== ROUTES.home}
        onSendAnother={() => {
          setSentMessage(null);
          reset();
          setTurnstileKey((key) => key + 1);
          startedRef.current = false;
        }}
      />
    );
  }

  const summary = pendingValues
    ? [
        {
          label: "Request",
          value: labelFor(PUBLIC_INTENTS, pendingValues.intent),
        },
        { label: "Name", value: pendingValues.fullName },
        { label: "Company", value: pendingValues.company },
        { label: "Email", value: pendingValues.email },
        {
          label: "Country",
          value: labelFor(COUNTRY_OPTIONS, pendingValues.countryCode),
        },
        {
          label: "Area",
          value: labelFor(
            AREA_OF_INTEREST_OPTIONS,
            pendingValues.areaOfInterest,
          ),
        },
        {
          label: "Contact by",
          value: labelFor(
            CONTACT_METHODS,
            pendingValues.preferredContactMethod,
          ),
        },
      ]
    : [];

  return (
    <>
      <AlertDialog
        open={pendingValues !== null}
        onOpenChange={(open) => {
          if (!open && !isPending) setPendingValues(null);
        }}
      >
        <AlertDialogContent className="data-[size=default]:max-w-md data-[size=default]:sm:max-w-md">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-lg">
              {CONTACT.confirm.title}
            </AlertDialogTitle>
            <AlertDialogDescription>
              {CONTACT.confirm.body}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 border-t border-hairline pt-4 text-sm">
            {summary.map((row) => (
              <div key={row.label} className="contents">
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="min-w-0 truncate font-medium">
                  {row.value || "—"}
                </dd>
              </div>
            ))}
          </dl>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isPending}>
              {CONTACT.confirm.edit}
            </AlertDialogCancel>
            <AlertDialogAction onClick={onConfirmSend} disabled={isPending}>
              {isPending ? (
                <>
                  <Spinner />
                  Sending…
                </>
              ) : (
                CONTACT.confirm.send
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
      <form
        className="grid gap-6"
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        onFocus={onFormFocus}
        noValidate
      >
        <FieldGroup>
          <Controller
            name="intent"
            control={control}
            render={({ field }) => (
              <fieldset className="grid grid-cols-2 gap-2">
                {/* The two approved contact routes (Talk to Sales, Request a Demo). */}
                <legend className="sr-only">
                  {HOME.final.primaryCta} / {HOME.final.secondaryCta}
                </legend>
                {PUBLIC_INTENTS.map((option) => {
                  const checked = field.value === option.value;
                  return (
                    <label
                      key={option.value}
                      className={cn(
                        "flex h-12 cursor-pointer items-center justify-center rounded-md border px-3 text-sm font-medium transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink",
                        checked
                          ? "border-ink bg-ink text-background"
                          : "border-input hover:border-ink",
                      )}
                    >
                      <input
                        type="radio"
                        name={field.name}
                        value={option.value}
                        checked={checked}
                        disabled={isPending}
                        onChange={() => field.onChange(option.value)}
                        className="sr-only"
                      />
                      {option.label}
                    </label>
                  );
                })}
              </fieldset>
            )}
          />

          <div className="grid gap-6 sm:grid-cols-2">
            <Field data-invalid={Boolean(errors.fullName)}>
              <FieldLabel htmlFor="contact-name">Name</FieldLabel>
              <Input
                id="contact-name"
                className="h-12 border-input px-3 text-base"
                autoComplete="name"
                disabled={isPending}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={
                  errors.fullName ? "contact-fullName-error" : undefined
                }
                {...register("fullName")}
              />
              <FieldError id="contact-fullName-error">
                {errors.fullName?.message}
              </FieldError>
            </Field>
            <Field data-invalid={Boolean(errors.company)}>
              <FieldLabel htmlFor="contact-company">Company</FieldLabel>
              <Input
                id="contact-company"
                className="h-12 border-input px-3 text-base"
                autoComplete="organization"
                disabled={isPending}
                aria-invalid={Boolean(errors.company)}
                aria-describedby={
                  errors.company ? "contact-company-error" : undefined
                }
                {...register("company")}
              />
              <FieldError id="contact-company-error">
                {errors.company?.message}
              </FieldError>
            </Field>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Field data-invalid={Boolean(errors.jobRole)}>
              <FieldLabel htmlFor="contact-role">Role</FieldLabel>
              <Input
                id="contact-role"
                className="h-12 border-input px-3 text-base"
                autoComplete="organization-title"
                disabled={isPending}
                aria-invalid={Boolean(errors.jobRole)}
                aria-describedby={
                  errors.jobRole ? "contact-jobRole-error" : undefined
                }
                {...register("jobRole")}
              />
              <FieldError id="contact-jobRole-error">
                {errors.jobRole?.message}
              </FieldError>
            </Field>
            <Field data-invalid={Boolean(errors.email)}>
              <FieldLabel htmlFor="contact-email">Email</FieldLabel>
              <Input
                id="contact-email"
                type="email"
                className="h-12 border-input px-3 text-base"
                autoComplete="email"
                disabled={isPending}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                {...register("email")}
              />
              <FieldError id="contact-email-error">
                {errors.email?.message}
              </FieldError>
            </Field>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <Controller
              name="countryCode"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={Boolean(fieldState.error)}>
                  <FieldLabel htmlFor="contact-country">Country</FieldLabel>
                  <Select
                    items={COUNTRY_OPTIONS}
                    value={field.value}
                    onValueChange={(value) => {
                      if (value) field.onChange(value);
                    }}
                    disabled={isPending}
                  >
                    <SelectTrigger
                      ref={field.ref}
                      id="contact-country"
                      className="h-12 w-full text-base data-[size=default]:h-12"
                      aria-invalid={Boolean(fieldState.error)}
                      aria-describedby={
                        fieldState.error
                          ? `contact-${field.name}-error`
                          : undefined
                      }
                    >
                      <SelectValue placeholder="Select country" />
                    </SelectTrigger>
                    <SelectContent>
                      {COUNTRY_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError id={`contact-${field.name}-error`}>
                    {fieldState.error?.message}
                  </FieldError>
                </Field>
              )}
            />

            <Controller
              name="areaOfInterest"
              control={control}
              render={({ field, fieldState }) => (
                <Field data-invalid={Boolean(fieldState.error)}>
                  <FieldLabel htmlFor="contact-area">
                    Area of interest
                  </FieldLabel>
                  <Select
                    items={AREA_OF_INTEREST_OPTIONS}
                    value={field.value}
                    onValueChange={(value) => {
                      if (value) field.onChange(value);
                    }}
                    disabled={isPending}
                  >
                    <SelectTrigger
                      ref={field.ref}
                      id="contact-area"
                      className="h-12 w-full text-base data-[size=default]:h-12"
                      aria-invalid={Boolean(fieldState.error)}
                      aria-describedby={
                        fieldState.error
                          ? `contact-${field.name}-error`
                          : undefined
                      }
                    >
                      <SelectValue placeholder="Select an area" />
                    </SelectTrigger>
                    <SelectContent>
                      {AREA_OF_INTEREST_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FieldError id={`contact-${field.name}-error`}>
                    {fieldState.error?.message}
                  </FieldError>
                </Field>
              )}
            />
          </div>

          <Field data-invalid={Boolean(errors.businessNeed)}>
            <FieldLabel htmlFor="contact-need">Business need</FieldLabel>
            <Textarea
              id="contact-need"
              className="min-h-28 border-input px-3 py-3 text-base"
              disabled={isPending}
              aria-invalid={Boolean(errors.businessNeed)}
              aria-describedby={
                errors.businessNeed ? "contact-businessNeed-error" : undefined
              }
              {...register("businessNeed")}
            />
            <FieldError id="contact-businessNeed-error">
              {errors.businessNeed?.message}
            </FieldError>
          </Field>

          <Controller
            name="preferredContactMethod"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={Boolean(fieldState.error)}>
                <FieldLabel htmlFor="contact-method">
                  Preferred contact method
                </FieldLabel>
                <Select
                  items={CONTACT_METHODS}
                  value={field.value}
                  onValueChange={(value) => {
                    if (value) field.onChange(value);
                  }}
                  disabled={isPending}
                >
                  <SelectTrigger
                    ref={field.ref}
                    id="contact-method"
                    className="h-12 w-full text-base data-[size=default]:h-12"
                    aria-invalid={Boolean(fieldState.error)}
                    aria-describedby={
                      fieldState.error
                        ? `contact-${field.name}-error`
                        : undefined
                    }
                  >
                    <SelectValue placeholder="How should we reach you?" />
                  </SelectTrigger>
                  <SelectContent>
                    {CONTACT_METHODS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FieldError id={`contact-${field.name}-error`}>
                  {fieldState.error?.message}
                </FieldError>
              </Field>
            )}
          />

          <Controller
            name="consent"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={Boolean(fieldState.error)}>
                <div className="flex items-start gap-3">
                  <Checkbox
                    ref={field.ref}
                    id="contact-consent"
                    checked={field.value === true}
                    disabled={isPending}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true ? true : undefined)
                    }
                    className="mt-0.5 size-5"
                    aria-invalid={Boolean(fieldState.error)}
                    aria-describedby={
                      fieldState.error
                        ? `contact-${field.name}-error`
                        : undefined
                    }
                  />
                  <FieldLabel
                    htmlFor="contact-consent"
                    className="font-normal leading-6 text-muted-foreground"
                  >
                    {CONTACT_CONSENT_LABEL}
                  </FieldLabel>
                </div>
                <FieldError id={`contact-${field.name}-error`}>
                  {fieldState.error?.message}
                </FieldError>
              </Field>
            )}
          />

          <Field data-invalid={Boolean(errors.turnstileToken)}>
            <TurnstileWidget
              key={turnstileKey}
              onToken={handleTurnstileToken}
              onExpire={clearTurnstileToken}
              onError={clearTurnstileToken}
            />
            <FieldError id="contact-turnstileToken-error">
              {errors.turnstileToken?.message}
            </FieldError>
          </Field>
        </FieldGroup>

        <Button
          type="submit"
          className="h-12 w-full text-[15px] disabled:bg-[#706f6f] disabled:text-white disabled:opacity-60 sm:w-auto sm:min-w-44"
          disabled={isPending || !TURNSTILE_ENABLED}
        >
          {isPending ? (
            <>
              <Spinner />
              Sending…
            </>
          ) : intent === "demo" ? (
            HOME.final.secondaryCta
          ) : (
            HOME.final.primaryCta
          )}
        </Button>
      </form>
    </>
  );
}

function labelFor(
  options: readonly { value: string; label: string }[],
  value: string | undefined,
) {
  return options.find((option) => option.value === value)?.label ?? value ?? "";
}

const STEP_ICONS = [IsoRoute, IsoSpecialist, IsoReply];

function ContactThanks({
  headingRef,
  message,
  showHomeLink,
  onSendAnother,
}: {
  headingRef: RefObject<HTMLHeadingElement | null>;
  message: string;
  showHomeLink: boolean;
  onSendAnother: () => void;
}) {
  return (
    <div
      role="status"
      className="rounded-lg border border-hairline bg-surface px-6 py-10 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 sm:px-10"
    >
      <IsoEnvelopeCheck className="size-20" />
      <p className="mt-6 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
        {CONTACT.thanks.eyebrow}
      </p>
      <Heading
        ref={headingRef}
        tabIndex={-1}
        level="section"
        className="mt-3 max-w-[24ch] outline-none"
      >
        {CONTACT.thanks.title}
      </Heading>
      <p className="mt-4 max-w-[52ch] leading-7 text-muted-foreground">
        {CONTACT.thanks.body}
      </p>
      {/* Server-supplied confirmation, kept for screen readers and context. */}
      {message !== HOME.final.confirmation ? (
        <p className="mt-2 max-w-[52ch] text-sm leading-6 text-muted-foreground">
          {message}
        </p>
      ) : null}

      <ol className="mt-8 grid gap-3 border-t border-hairline pt-6 sm:grid-cols-3">
        {CONTACT.thanks.steps.map((step, index) => {
          const Icon = STEP_ICONS[index] ?? IsoRoute;
          return (
            <li
              key={step}
              className="flex items-start gap-3 sm:flex-col sm:gap-2"
            >
              <Icon className="size-10 shrink-0" />
              <span className="text-sm leading-6">{step}</span>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 flex flex-wrap gap-3">
        {showHomeLink ? (
          <Link
            href={ROUTES.home}
            className={buttonVariants({ className: "h-11 px-5" })}
          >
            {CONTACT.thanks.home}
          </Link>
        ) : null}
        <Button
          type="button"
          variant="outline"
          className="h-11 px-5"
          onClick={onSendAnother}
        >
          {CONTACT.thanks.again}
        </Button>
      </div>
    </div>
  );
}
