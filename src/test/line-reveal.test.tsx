import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import HeroSection from "@/components/wedding/HeroSection";
import { InvitationLanguageProvider, InvitationLanguageSwitch } from "@/components/wedding/InvitationLanguage";
import id from "@/components/wedding/locales/id";

const { motionPreference } = vi.hoisted(() => ({ motionPreference: { reduced: false } }));
vi.mock("framer-motion", async (original) => ({
  ...await original<typeof import("framer-motion")>(),
  useReducedMotion: () => motionPreference.reduced,
}));

afterEach(() => {
  cleanup();
  localStorage.clear();
  motionPreference.reduced = false;
  vi.useRealTimers();
});

it("turns the same outgoing bubble into the card after a mid-chat language change", () => {
  vi.useFakeTimers();
  render(<InvitationLanguageProvider><InvitationLanguageSwitch /><HeroSection /></InvitationLanguageProvider>);
  const bubble = screen.getByText("Hello!").parentElement;
  act(() => vi.advanceTimersByTime(2400));
  const language = screen.getByRole("button", { name: "Bahasa Indonesia" });
  language.focus();
  fireEvent.click(language);
  expect(bubble).toContainElement(screen.getByText(id.privateMessages[1]));
  act(() => vi.advanceTimersByTime(3200));
  expect(bubble).toContainElement(screen.getByRole("heading", { name: id.from }));
  expect(language).toHaveFocus();
});

it("shows the invitation immediately for reduced motion", () => {
  motionPreference.reduced = true;
  render(<HeroSection />);
  expect(screen.getByRole("heading", { name: "Anthon & Melisa" })).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Skip to invitation" })).toBeNull();
});
