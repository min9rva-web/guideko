
"use client";

import { useState } from "react";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

const GUIDEKO_COMMISSION = 0.15;

const hikes = [
  {
    name: "Easy Hike",
    duration: 2,
    price: 90000,
    type: "per hike",
    description:
      "A gentle introduction to Ranomafana's rainforest, with opportunities to spot lemurs, chameleons and colourful frogs along the way.",
    times: ["07:00", "08:00", "09:00", "10:00"],
  },
  {
    name: "Medium Hike",
    duration: 4,
    price: 150000,
    type: "per hike",
    description:
      "Spend more time exploring the forest's winding trails, rich vegetation and diverse wildlife. Some sections can be hilly, making this a more immersive experience.",
    times: ["07:00", "08:00"],
  },
  {
    name: "Afternoon Hike",
    duration: 3,
    price: 120000,
    type: "per hike",
    description:
      "Head into the rainforest in the afternoon and enjoy its sounds and atmosphere while looking for wildlife among the trees.",
    times: ["13:00", "14:00"],
  },
  {
    name: "Night Walk",
    duration: 2,
    price: 40000,
    type: "per person",
    description:
      "After dark, explore the road outside the national park with a local guide. Look out for nocturnal creatures such as mouse lemurs, chameleons and frogs.",
    times: ["17:00", "18:00"],
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR").format(Math.round(price)) + " MGA";
}

function getLocalDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function FindGuide() {
  const [date, setDate] = useState("");
  const [language, setLanguage] = useState("");
  const [visitors, setVisitors] = useState("1");
  const [hikeName, setHikeName] = useState("");
  const [time, setTime] = useState("");

  const [searched, setSearched] = useState(false);
  const [booking, setBooking] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [saving, setSaving] = useState(false);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");

  const visitorCount = Math.min(20, Math.max(1, Number(visitors) || 1));

  const hike = hikes.find((item) => item.name === hikeName);
  const availableTimes = hike ? hike.times : [];

  const canSearch =
    date !== "" &&
    language !== "" &&
    hikeName !== "" &&
    time !== "" &&
    visitors !== "" &&
    Number(visitors) >= 1 &&
    Number(visitors) <= 20;

  const basePrice =
    hike?.type === "per person"
      ? hike.price * visitorCount
      : hike?.price ?? 0;

  const totalPrice = basePrice * (1 + GUIDEKO_COMMISSION);

  function updateVisitors(value: number) {
    const newValue = Math.min(20, Math.max(1, value));
    setVisitors(String(newValue));
    setSearched(false);
    setBooking(false);
  }

  function handleSearch() {
    if (!canSearch) return;
    setSearched(true);
    setBooking(false);
  }

  function handleBook() {
    setBooking(true);
  }

  async function handleConfirm() {
    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !email.trim() ||
      !whatsapp.trim()
    ) {
      alert("Please complete all contact details.");
      return;
    }

    setSaving(true);

    try {
      const { error } = await supabase.from("bookings").insert({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        whatsapp: whatsapp.trim(),
        date,
        time,
        language,
        hike: hikeName,
        visitors: visitorCount,
        total_price: Math.round(totalPrice),
        status: "pending",
      });

      if (error) {
        alert(
          "SUPABASE ERROR\n\n" +
          "Message: " + error.message +
          "\nCode: " + error.code +
          "\nDetails: " + error.details +
          "\nHint: " + error.hint
        );
        return;
      }

      setConfirmed(true);
    } catch (error) {
      console.error("Booking error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (confirmed) {
    return (
      <main className="min-h-screen bg-[#18251D] px-6 py-8 text-white md:px-12">
        <nav className="mb-16">
          <a href="/" className="inline-flex items-center">
            <Image
              src="/logo-guideko.png"
              alt="Guideko"
              width={180}
              height={60}
              priority
              className="h-12 w-auto object-contain"
            />
          </a>
        </nav>

        <section className="mx-auto max-w-2xl">
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D8C39F] text-2xl text-[#18251D]">
              ✓
            </div>

            <p className="mt-6 text-sm uppercase tracking-[0.3em] text-white/40">
              Guideko
            </p>

            <h1 className="mt-4 text-4xl font-semibold md:text-5xl">
              Booking request received.
            </h1>

            <p className="mt-5 text-white/60">
              Your request has been recorded for review.
            </p>
          </div>

          <div className="mt-10 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <h2 className="mb-6 text-2xl font-semibold">Booking summary</h2>

            <div className="space-y-5 text-sm">
              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">Destination</span>
                <span>Ranomafana National Park</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">Experience</span>
                <span>{hikeName}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">Date</span>
                <span>{date}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">Start time</span>
                <span>{time}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">Language</span>
                <span>{language}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">Visitors</span>
                <span>{visitorCount}</span>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-white/40">Guest</p>
                <p className="mt-1">{firstName} {lastName}</p>
                <p className="text-white/50">{email}</p>
                <p className="text-white/50">{whatsapp}</p>
              </div>

              <div className="flex justify-between pt-2">
                <span className="text-lg font-semibold">Total</span>
                <span className="text-2xl font-semibold text-[#D8C39F]">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <p className="text-xs leading-6 text-white/40">
                The national park entrance fee is not included in the guide price.
              </p>
            </div>
          </div>

          <a
            href="/"
            className="mt-8 block rounded-full bg-[#D8C39F] px-8 py-4 text-center font-semibold text-[#18251D]"
          >
            Back to home
          </a>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#18251D] px-6 py-8 text-white md:px-12">
      <nav className="mb-16 flex items-center justify-between">
        <a href="/" className="inline-flex items-center">
          <Image
            src="/logo-guideko.png"
            alt="Guideko"
            width={180}
            height={60}
            priority
            className="h-12 w-auto object-contain"
          />
        </a>

        <a href="/" className="text-sm text-white/50 hover:text-white">
          Back home
        </a>
      </nav>

      <section className="mx-auto max-w-4xl">
        <p className="text-sm uppercase tracking-[0.3em] text-[#D8C39F]">
          Ranomafana National Park
        </p>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-7xl">
          Find your local guide.
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-8 text-white/60">
          Choose your experience, date and preferred language.
        </p>

        <p className="mt-4 text-sm leading-6 text-white/40">
          Please note: The national park entrance fee is not included in the guide price.
        </p>

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-white/30">
            01 — Your visit
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm text-white/60">Date</label>
              <input
                type="date"
                min={getLocalDate()}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setSearched(false);
                  setBooking(false);
                  setTime("");
                }}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-[#D8C39F]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/60">Visitors</label>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => updateVisitors(visitorCount - 1)}
                  disabled={visitorCount <= 1}
                  aria-label="Decrease visitors"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-2xl transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  −
                </button>

                <input
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={visitors}
                  onChange={(e) => {
                    const value = e.target.value;

                    if (/^\d*$/.test(value) && (value === "" || Number(value) <= 20)) {
                      setVisitors(value);
                      setSearched(false);
                      setBooking(false);
                    }
                  }}
                  onBlur={() => {
                    const value = Number(visitors) || 1;
                    updateVisitors(value);
                  }}
                  className="min-w-0 w-full rounded-2xl border border-white/10 bg-white/10 px-3 py-4 text-center outline-none focus:border-[#D8C39F]"
                />

                <button
                  type="button"
                  onClick={() => updateVisitors(visitorCount + 1)}
                  disabled={visitorCount >= 20}
                  aria-label="Increase visitors"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-2xl transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  +
                </button>
              </div>

              <p className="mt-2 text-xs text-white/30">1–20 visitors</p>
            </div>

            <div>
              <label className="mb-2 block text-sm text-white/60">Language</label>
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  setSearched(false);
                  setBooking(false);
                  setTime("");
                }}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-white outline-none focus:border-[#D8C39F]"
              >
                <option value="" className="text-black">Choose language</option>
                <option value="English" className="text-black">English</option>
                <option value="French" className="text-black">Français</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-white/30">
            02 — Experience
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {hikes.map((item) => {
              const price = item.type === "per person"
                ? item.price * visitorCount
                : item.price;

              const clientPrice = price * (1 + GUIDEKO_COMMISSION);

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setHikeName(item.name);
                    setSearched(false);
                    setBooking(false);
                    setTime("");
                  }}
                  className={`rounded-3xl border p-6 text-left transition ${
                    hikeName === item.name
                      ? "border-[#D8C39F] bg-white/10"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold">{item.name}</h2>
                      <p className="mt-2 text-sm text-white/40">
                        {item.duration} hours
                      </p>
                    </div>

                    <p className="text-lg font-semibold text-[#D8C39F]">
                      {formatPrice(clientPrice)}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-white/60">
                    {item.description}
                  </p>

                  <p className="mt-4 text-xs text-white/40">{item.type}</p>

                  {item.name === "Night Walk" && (
                    <p className="mt-3 text-xs leading-5 text-white/50">
                      This experience takes place outside the national park.
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-white/30">
            03 — Time
          </p>

          <h2 className="mt-3 text-2xl font-semibold">
            When would you like to start?
          </h2>

          {!hike || !date || !language ? (
            <p className="mt-4 text-sm text-white/40">
              Select your date, language and experience first.
            </p>
          ) : (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {availableTimes.map((availableTime) => (
                <button
                  key={availableTime}
                  type="button"
                  onClick={() => {
                    setTime(availableTime);
                    setSearched(false);
                    setBooking(false);
                  }}
                  className={`rounded-2xl border px-4 py-4 transition ${
                    time === availableTime
                      ? "border-[#D8C39F] bg-[#D8C39F] text-[#18251D]"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  {availableTime}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleSearch}
            disabled={!canSearch}
            className="mt-8 w-full rounded-full bg-[#D8C39F] px-8 py-4 font-semibold text-[#18251D] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-30"
          >
            Find available guide →
          </button>
        </div>

        {searched && (
          <div className="mt-6 rounded-3xl border border-[#D8C39F]/30 bg-white/5 p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#D8C39F]">
              04 — Booking request
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Your booking request is ready.
            </h2>

            <p className="mt-3 text-sm leading-6 text-white/50">
              Your selected experience and time are ready. Your guide request will be reviewed after submission.
            </p>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
              <p className="text-sm text-[#D8C39F]">{language}-speaking guide</p>
              <h3 className="mt-2 text-2xl font-semibold">Local guide</h3>

              <p className="mt-3 text-white/50">{hikeName} · {time}</p>

              <p className="mt-1 text-white/50">
                {hikeName === "Night Walk"
                  ? "Outside Ranomafana National Park"
                  : "Ranomafana National Park"}
              </p>

              <p className="mt-6 text-2xl font-semibold text-[#D8C39F]">
                {formatPrice(totalPrice)}
              </p>

              <button
                type="button"
                onClick={handleBook}
                className="mt-8 w-full rounded-full bg-[#D8C39F] px-8 py-4 font-semibold text-[#18251D] transition hover:scale-[1.01]"
              >
                Continue booking →
              </button>
            </div>
          </div>
        )}

        {booking && (
          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-white/30">
              05 — Your details
            </p>

            <h2 className="mt-3 text-3xl font-semibold">Almost there.</h2>

            <p className="mt-3 text-white/50">
              How can we contact you about your booking?
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <input
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-white/30"
              />

              <input
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-white/30"
              />
            </div>

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-white/30"
            />

            <input
              type="tel"
              placeholder="WhatsApp / Phone"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="mt-5 w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none placeholder:text-white/30"
            />

            <button
              type="button"
              onClick={handleConfirm}
              disabled={
                saving ||
                !firstName.trim() ||
                !lastName.trim() ||
                !email.trim() ||
                !whatsapp.trim()
              }
              className="mt-8 w-full rounded-full bg-[#D8C39F] px-8 py-4 font-semibold text-[#18251D] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-30"
            >
              {saving ? "Sending..." : "Confirm booking request →"}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
