"use client";

import type { FormEvent } from "react";
import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getSession, signIn, useSession } from "next-auth/react";
import { ArrowRight, Loader, RotateCw } from "lucide-react";
import heroDarkImage from "../../../../docs/images/hero-dark.png";
import { GoogleSignInButton } from "@/app/components/GoogleSignInButton";
import { ThemeToggle } from "@/app/components/theme/ThemeToggle";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { useGoogleClientId } from "@/app/providers";
import { getOrCreateDeviceId } from "@/lib/auth/device-id";
import {
  BackendApiError,
  resendOtp,
  sendLoginOtp,
} from "@/services/authService";

type AuthStep = "email" | "otp";
type LoadingState = "idle" | "otp" | "google" | "resend";

const OTP_RESEND_COOLDOWN_SECONDS = 30;
const DEFAULT_CREDENTIALS_ERROR = "credentials";
const GOOGLE_NOT_CONFIGURED_ERROR = "Google login is not configured";
const SESSION_SYNC_ATTEMPTS = 8;
const SESSION_SYNC_DELAY_MS = 150;

function getBackendErrorMessage(error: unknown, fallback: string) {
  if (error instanceof BackendApiError && error.message.trim()) {
    return error.message;
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return fallback;
}

function getSignInErrorMessage(code: string | undefined, fallback: string) {
  if (code && code !== DEFAULT_CREDENTIALS_ERROR) {
    return code;
  }

  return fallback;
}

function isGoogleNotConfiguredError(code: string | undefined) {
  return (
    code?.trim().toLowerCase() === GOOGLE_NOT_CONFIGURED_ERROR.toLowerCase()
  );
}

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export default function SignInPage() {
  const router = useRouter();
  const { status, update: updateSession } = useSession();
  const googleClientId = useGoogleClientId();
  const [step, setStep] = useState<AuthStep>("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loadingState, setLoadingState] = useState<LoadingState>("idle");
  const [resendCooldown, setResendCooldown] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  const normalizedEmail = email.trim();
  const isOtpLoading = loadingState === "otp";
  const isGoogleLoading = loadingState === "google";
  const isResendLoading = loadingState === "resend";
  const isPrimaryDisabled = isOtpLoading || isGoogleLoading || isResendLoading;

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [router, status]);

  useEffect(() => {
    if (resendCooldown <= 0) {
      return;
    }

    const timer = window.setTimeout(() => {
      setResendCooldown((current) => Math.max(0, current - 1));
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  const syncSession = useCallback(async () => {
    for (let attempt = 0; attempt < SESSION_SYNC_ATTEMPTS; attempt += 1) {
      const session = await getSession();

      if (session?.user) {
        await updateSession();
        return true;
      }

      await wait(SESSION_SYNC_DELAY_MS);
    }

    return false;
  }, [updateSession]);

  const completeSignIn = useCallback(async () => {
    const sessionSynced = await syncSession();

    if (!sessionSynced) {
      window.location.assign("/dashboard");
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  }, [router, syncSession]);

  const handleSendOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setStatusMessage("");

    if (!normalizedEmail) {
      setErrorMessage("Please enter your email.");
      return;
    }

    setLoadingState("otp");

    try {
      const response = await sendLoginOtp({
        email: normalizedEmail,
        device_id: await getOrCreateDeviceId(),
      });
      setStep("otp");
      setResendCooldown(OTP_RESEND_COOLDOWN_SECONDS);
      setStatusMessage(
        response.message?.trim() ||
          "OTP sent. Check your email and enter the code below."
      );
    } catch (error) {
      setErrorMessage(
        getBackendErrorMessage(error, "Unable to send OTP. Please try again.")
      );
    } finally {
      setLoadingState("idle");
    }
  };

  const handleVerifyOtp = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage("");
    setStatusMessage("");

    const normalizedOtp = otp.trim();
    if (!normalizedOtp) {
      setErrorMessage("Please enter the OTP code.");
      return;
    }

    setLoadingState("otp");

    try {
      const result = await signIn("credentials", {
        email: normalizedEmail,
        otp: normalizedOtp,
        device_id: await getOrCreateDeviceId(),
        redirect: false,
      });

      if (result?.error) {
        setErrorMessage(
          getSignInErrorMessage(
            result.code,
            "Unable to verify OTP. Please try again."
          )
        );
        return;
      }

      if (result?.ok) {
        setStatusMessage("Signed in successfully.");
        await completeSignIn();
      }
    } catch (error) {
      setErrorMessage(
        getBackendErrorMessage(error, "Unable to verify OTP. Please try again.")
      );
    } finally {
      setLoadingState("idle");
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || !normalizedEmail) {
      return;
    }

    setErrorMessage("");
    setStatusMessage("");
    setLoadingState("resend");

    try {
      const response = await resendOtp({
        email: normalizedEmail,
        device_id: await getOrCreateDeviceId(),
      });
      setResendCooldown(OTP_RESEND_COOLDOWN_SECONDS);
      setStatusMessage(response.message?.trim() || "OTP resent. Check your email.");
    } catch (error) {
      setErrorMessage(
        getBackendErrorMessage(error, "Unable to resend OTP. Please try again.")
      );
    } finally {
      setLoadingState("idle");
    }
  };

  const handleBack = () => {
    setStep("email");
    setOtp("");
    setResendCooldown(0);
    setErrorMessage("");
    setStatusMessage("");
  };

  const handleGoogleCredential = useCallback(
    async (credential: string) => {
      setErrorMessage("");
      setStatusMessage("");
      setLoadingState("google");

      try {
        const result = await signIn("google-login", {
          credential,
          device_id: await getOrCreateDeviceId(),
          redirect: false,
        });

        if (result?.error) {
          if (isGoogleNotConfiguredError(result.code)) {
            setStatusMessage("Opening Google sign-in...");
            await signIn("google", {
              redirectTo: "/dashboard",
            });
            return;
          }

          setErrorMessage(
            getSignInErrorMessage(
              result.code,
              "Unable to continue with Google. Please try again."
            )
          );
          return;
        }

        if (result?.ok) {
          setStatusMessage("Signed in successfully.");
          await completeSignIn();
          return;
        }

        setErrorMessage("Unable to continue with Google. Please try again.");
      } catch (error) {
        setErrorMessage(
          getBackendErrorMessage(
            error,
            "Unable to continue with Google. Please try again."
          )
        );
      } finally {
        setLoadingState("idle");
      }
    },
    [completeSignIn]
  );

  return (
    <div className="relative min-h-dvh bg-background lg:grid lg:grid-cols-[1.04fr_0.96fr]">
      <div className="absolute right-5 top-5 z-20 sm:right-8">
        <ThemeToggle />
      </div>

      <section className="relative hidden h-dvh overflow-hidden border-r border-border bg-card lg:flex lg:flex-col">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_16%,color-mix(in_srgb,var(--primary)_18%,transparent),transparent_30%)]" />

        <div className="relative z-10 px-8 pt-7 xl:px-12 xl:pt-8">
          <Link href="/" className="flex w-fit items-center gap-3">
            <Image
              src="/logo.png"
              alt="BrandApi"
              width={34}
              height={34}
              className="rounded-lg"
            />
            <span className="text-base font-semibold text-text-100">BrandApi</span>
          </Link>
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 px-8 pb-7 pt-9 xl:px-12 xl:pb-8 xl:pt-10">
          <div className="flex min-h-0 w-full flex-col">
            <div
              className="mb-5 inline-flex w-fit items-center rounded-full border border-accent-volt/25 bg-accent-volt/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] text-accent-volt"
              style={{ fontFamily: "var(--font-geist-mono)" }}
            >
              Developer dashboard access
            </div>
            <h1 className="max-w-[600px] text-[34px] font-semibold leading-[1.08] text-text-100 xl:text-[42px]">
              Brand data, logos, and API keys in one secure workspace.
            </h1>
            <p className="mt-4 max-w-[480px] text-sm leading-6 text-text-70 xl:text-base xl:leading-7">
              Sign in to manage API keys, explore usage, and start enriching
              products with accurate company identity data.
            </p>

            <div className="relative mt-7 w-full max-w-[520px] overflow-hidden rounded-lg border border-border bg-background shadow-2xl shadow-shadow-color/20 xl:max-w-[560px]">
              <Image
                src={heroDarkImage}
                alt="BrandApi dashboard preview"
                priority
                className="h-auto max-h-[40dvh] w-full object-contain"
                sizes="50vw"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-accent-volt/10" />
            </div>

            <div className="mt-4 grid max-w-[520px] grid-cols-3 gap-3 xl:max-w-[560px]">
              {["44M+ brands", "94ms avg", "99.9% uptime"].map((item) => (
                <div
                  key={item}
                  className="rounded-md border border-border bg-muted/60 px-4 py-3"
                >
                  <span
                    className="text-xs text-text-70"
                    style={{ fontFamily: "var(--font-geist-mono)" }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="flex min-h-dvh items-center justify-center overflow-y-auto bg-[radial-gradient(circle_at_70%_22%,color-mix(in_srgb,var(--primary)_8%,transparent),transparent_28%)] px-5 py-8 sm:px-8 lg:h-dvh lg:px-12">
        <div className="w-full max-w-[430px]">
          <Link href="/" className="mb-8 flex w-fit items-center gap-3 lg:hidden">
            <Image
              src="/logo.png"
              alt="BrandApi"
              width={36}
              height={36}
              className="rounded-lg"
            />
            <span className="text-base font-semibold text-text-100">BrandApi</span>
          </Link>

          <header className="mb-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-lg bg-primary shadow-lg shadow-primary/20">
              <span className="text-xl font-bold text-primary-foreground">B</span>
            </div>
            <h2
              className="text-[28px] font-semibold leading-tight text-text-100 sm:text-[32px]"
              style={{ fontFamily: "var(--font-geist)" }}
            >
              Welcome back
            </h2>
            <p
              className="mt-3 text-sm leading-6 text-text-70"
              style={{ fontFamily: "var(--font-geist)" }}
            >
              {step === "email"
                ? "Continue with Google or get a one-time login code by email."
                : "Enter the OTP code sent to your email to complete sign in."}
            </p>
          </header>

          <div className="space-y-6">
            <GoogleSignInButton
              clientId={googleClientId}
              disabled={isPrimaryDisabled}
              loading={isGoogleLoading}
              onCredential={handleGoogleCredential}
              onError={setErrorMessage}
            />

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span
                  className="bg-background px-3 text-text-40"
                  style={{ fontFamily: "var(--font-geist-mono)" }}
                >
                  Or one-time login
                </span>
              </div>
            </div>

            {errorMessage ? (
              <p className="rounded-md border border-destructive/20 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {errorMessage}
              </p>
            ) : null}

            {statusMessage ? (
              <p className="rounded-md border border-status-green/20 bg-status-green/10 px-3 py-2 text-sm text-text-100">
                {statusMessage}
              </p>
            ) : null}

            <form
              className="space-y-5"
              onSubmit={step === "email" ? handleSendOtp : handleVerifyOtp}
            >
              <div className="space-y-2.5">
                <Label
                  htmlFor="email"
                  className="text-text-70"
                  style={{ fontFamily: "var(--font-geist)" }}
                >
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="user@brandapi.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  readOnly={step === "otp"}
                  disabled={isPrimaryDisabled}
                  className="h-12 border-border bg-input-background px-4 text-foreground transition-colors placeholder:text-text-40 focus:border-ring"
                />
              </div>

              {step === "otp" && (
                <div className="space-y-2.5">
                  <Label
                    htmlFor="otp"
                    className="text-text-70"
                    style={{ fontFamily: "var(--font-geist)" }}
                  >
                    One-time code
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    placeholder="123456"
                    value={otp}
                    onChange={(event) =>
                      setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
                    }
                    disabled={isPrimaryDisabled}
                    className="h-12 border-border bg-input-background px-4 text-foreground transition-colors placeholder:text-text-40 focus:border-ring"
                  />
                </div>
              )}

              <div className="flex flex-col gap-4 pt-1">
                {step === "otp" && (
                  <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="flex-1 text-sm text-text-70 underline"
                    >
                      Use a different email
                    </button>
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={
                        resendCooldown > 0 || isResendLoading || isGoogleLoading
                      }
                      className="flex flex-1 items-center justify-center gap-1 text-sm font-medium text-accent-volt hover:brightness-110 disabled:opacity-50"
                    >
                      {isResendLoading ? (
                        <>
                          <Loader className="h-3 w-3 animate-spin" />
                          Resending...
                        </>
                      ) : resendCooldown > 0 ? (
                        `Resend in ${resendCooldown}s`
                      ) : (
                        <>
                          <RotateCw className="h-3 w-3" />
                          Resend OTP
                        </>
                      )}
                    </button>
                  </div>
                )}
                <Button
                  type="submit"
                  disabled={isPrimaryDisabled}
                  className="h-12 w-full bg-primary font-bold text-primary-foreground shadow-lg shadow-primary/15 hover:brightness-110 disabled:opacity-50"
                >
                  {isOtpLoading ? (
                    <>
                      <Loader className="mr-2 h-4 w-4 animate-spin" />
                      {step === "email" ? "Sending OTP..." : "Verifying..."}
                    </>
                  ) : (
                    <>
                      {step === "email" ? "Send OTP" : "Verify OTP"}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>

          <p
            className="mt-7 text-[11px] leading-5 text-text-40"
            style={{ fontFamily: "var(--font-geist)" }}
          >
            By continuing, you agree to our{" "}
            <Link href="/terms" className="underline hover:text-text-70">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline hover:text-text-70">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
