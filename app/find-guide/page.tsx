"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const GUIDEKO_COMMISSION = 0.15;

const hikes = [
  {
    name: "Easy Hike",
    duration: 2,
    price: 90000,
    type: "per hike",
  },
  {
    name: "Medium Hike",
    duration: 4,
    price: 150000,
    type: "per hike",
  },
  {
    name: "Afternoon Hike",
    duration: 3,
    price: 120000,
    type: "per hike",
  },
  {
    name: "Night Walk",
    duration: 2,
    price: 40000,
    type: "per person",
  },
];

function formatPrice(price: number) {
  return new Intl.NumberFormat("fr-FR").format(price) + " MGA";
}

function getAvailableTimes(duration: number) {
  const schedules = [
    { start: "07:00", end: "12:00" },
    { start: "08:00", end: "12:00" },
    { start: "17:00", end: "20:00" },
    { start: "18:00", end: "20:00" },
  ];

  const times: string[] = [];

  schedules.forEach((schedule) => {
    const [startHour, startMinute] = schedule.start
      .split(":")
      .map(Number);

    const [endHour, endMinute] = schedule.end
      .split(":")
      .map(Number);

    let current = startHour * 60 + startMinute;
    const end = endHour * 60 + endMinute;
    const durationMinutes = duration * 60;

    while (current + durationMinutes <= end) {
      const hour = Math.floor(current / 60);
      const minute = current % 60;

      times.push(
        `${String(hour).padStart(2, "0")}:${String(minute).padStart(
          2,
          "0"
        )}`
      );

      current += 60;
    }
  });

  return [...new Set(times)];
}

export default function FindGuide() {
  const [date, setDate] = useState("");
  const [language, setLanguage] = useState("");
  const [visitors, setVisitors] = useState(1);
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

  const hike = hikes.find((item) => item.name === hikeName);

  const availableTimes = hike
    ? getAvailableTimes(hike.duration)
    : [];

  const canSearch =
    date !== "" &&
    language !== "" &&
    hikeName !== "" &&
    time !== "";

  const basePrice =
    hike?.type === "per person"
      ? hike.price * visitors
      : hike?.price ?? 0;

  const totalPrice =
    basePrice + basePrice * GUIDEKO_COMMISSION;

  function handleSearch() {
    setSearched(true);
    setBooking(false);
  }

  function handleBook() {
    setBooking(true);
  }

  async function handleConfirm() {
    if (!firstName || !lastName || !email || !whatsapp) {
      return;
    }

    setSaving(true);

    const { error } = await supabase
      .from("bookings")
      .insert({
        first_name: firstName,
        last_name: lastName,
        email: email,
        whatsapp: whatsapp,
        date: date,
        time: time,
        language: language,
        hike: hikeName,
        visitors: visitors,
        total_price: totalPrice,
        status: "pending",
      });

    setSaving(false);

    if (error) {
      alert(
        "ERREUR SUPABASE\n\n" +
          "Message: " +
          error.message +
          "\n\n" +
          "Code: " +
          error.code +
          "\n\n" +
          "Details: " +
          error.details +
          "\n\n" +
          "Hint: " +
          error.hint
      );

      return;
    }

    setConfirmed(true);
  }

  if (confirmed) {
    return (
      <main className="min-h-screen bg-[#18251D] px-6 py-8 text-white md:px-12">

        <nav className="mb-16">
          <a href="/" className="text-2xl font-semibold">
            guideko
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

            <h2 className="mb-6 text-2xl font-semibold">
              Booking summary
            </h2>

            <div className="space-y-5 text-sm">

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">
                  Destination
                </span>
                <span>
                  Ranomafana National Park
                </span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">
                  Experience
                </span>
                <span>{hikeName}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">
                  Date
                </span>
                <span>{date}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">
                  Start time
                </span>
                <span>{time}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">
                  Language
                </span>
                <span>{language}</span>
              </div>

              <div className="flex justify-between border-b border-white/10 pb-4">
                <span className="text-white/40">
                  Visitors
                </span>
                <span>{visitors}</span>
              </div>

              <div className="border-b border-white/10 pb-4">

                <p className="text-white/40">
                  Guest
                </p>

                <p className="mt-1">
                  {firstName} {lastName}
                </p>

                <p className="text-white/50">
                  {email}
                </p>

                <p className="text-white/50">
                  {whatsapp}
                </p>

              </div>

              <div className="flex justify-between pt-2">

                <span className="text-lg font-semibold">
                  Total
                </span>

                <span className="text-2xl font-semibold text-[#D8C39F]">
                  {formatPrice(totalPrice)}
                </span>

              </div>

            </div>

          </div>

        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#18251D] px-6 py-8 text-white md:px-12">

      <nav className="mb-16 flex items-center justify-between">

        <a href="/" className="text-2xl font-semibold">
          guideko
        </a>

        <a
          href="/"
          className="text-sm text-white/50 hover:text-white"
        >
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

        {/* STEP 01 */}

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">

          <p className="text-xs uppercase tracking-[0.25em] text-white/30">
            01 — Your visit
          </p>

          <div className="mt-6 grid gap-5 md:grid-cols-3">

            <div>

              <label className="mb-2 block text-sm text-white/60">
                Date
              </label>

              <input
                type="date"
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

              <label className="mb-2 block text-sm text-white/60">
                Visitors
              </label>

              <input
                type="number"
                min="1"
                max="20"
                value={visitors}
                onChange={(e) =>
                  setVisitors(
                    Math.min(
                      20,
                      Math.max(1, Number(e.target.value))
                    )
                  )
                }
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-5 py-4 outline-none focus:border-[#D8C39F]"
              />

            </div>

            <div>

              <label className="mb-2 block text-sm text-white/60">
                Language
              </label>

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

                <option value="" className="text-black">
                  Choose language
                </option>

                <option value="English" className="text-black">
                  English
                </option>

                <option value="French" className="text-black">
                  Français
                </option>

              </select>

            </div>

          </div>

        </div>

        {/* STEP 02 */}

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">

          <p className="text-xs uppercase tracking-[0.25em] text-white/30">
            02 — Experience
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            {hikes.map((item) => {

              const price =
                item.type === "per person"
                  ? item.price * visitors
                  : item.price;

              const clientPrice =
                price + price * GUIDEKO_COMMISSION;

              return (
                <button
                  key={item.name}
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

                      <h2 className="text-xl font-semibold">
                        {item.name}
                      </h2>

                      <p className="mt-2 text-sm text-white/40">
                        {item.duration} hours
                      </p>

                    </div>

                    <p className="text-lg font-semibold text-[#D8C39F]">
                      {formatPrice(clientPrice)}
                    </p>

                  </div>

                  <p className="mt-5 text-sm text-white/40">
                    {item.type}
                  </p>

                </button>
              );
            })}

          </div>

        </div>

        {/* STEP 03 */}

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
                  onClick={() => setTime(availableTime)}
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
            onClick={handleSearch}
            disabled={!canSearch}
            className="mt-8 w-full rounded-full bg-[#D8C39F] px-8 py-4 font-semibold text-[#18251D] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-30"
          >
            Find available guide →
          </button>

        </div>

        {/* RESULT */}

        {searched && (

          <div className="mt-6 rounded-3xl border border-[#D8C39F]/30 bg-white/5 p-6 md:p-8">

            <p className="text-xs uppercase tracking-[0.25em] text-[#D8C39F]">
              04 — Available
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              We found a guide for you.
            </h2>

            <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">

              <p className="text-sm text-[#D8C39F]">
                {language}-speaking guide
              </p>

              <h3 className="mt-2 text-2xl font-semibold">
                Local guide
              </h3>

              <p className="mt-3 text-white/50">
                {hikeName} · {time}
              </p>

              <p className="mt-1 text-white/50">
                Ranomafana National Park
              </p>

              <p className="mt-6 text-2xl font-semibold text-[#D8C39F]">
                {formatPrice(totalPrice)}
              </p>

              <button
                onClick={handleBook}
                className="mt-8 w-full rounded-full bg-[#D8C39F] px-8 py-4 font-semibold text-[#18251D] transition hover:scale-[1.01]"
              >
                Book this guide →
              </button>

            </div>

          </div>

        )}

        {/* CONTACT */}

        {booking && (

          <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8">

            <p className="text-xs uppercase tracking-[0.25em] text-white/30">
              05 — Your details
            </p>

            <h2 className="mt-3 text-3xl font-semibold">
              Almost there.
            </h2>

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
              onClick={handleConfirm}
              disabled={
                saving ||
                !firstName ||
                !lastName ||
                !email ||
                !whatsapp
              }
              className="mt-8 w-full rounded-full bg-[#D8C39F] px-8 py-4 font-semibold text-[#18251D] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-30"
            >
              {saving
                ? "Sending..."
                : "Confirm booking request →"}
            </button>

          </div>

        )}

      </section>
    </main>
  );
}