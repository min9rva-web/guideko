"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Booking = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  whatsapp: string;
  date: string;
  time: string;
  language: string;
  hike: string;
  visitors: number;
  total_price: number;
  status: string;
};

export default function AdminPage() {
  const router = useRouter();

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function checkAdmin() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      router.replace("/admin/login");
      return false;
    }

    return true;
  }

  async function loadBookings() {
    setLoading(true);
    setError("");

    const isAdmin = await checkAdmin();

    if (!isAdmin) {
      return;
    }

    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("date", { ascending: true });

    if (error) {
      console.error("ADMIN SUPABASE ERROR:", error);
      setError(error.message);
      setLoading(false);
      return;
    }

    setBookings(data || []);
    setLoading(false);
  }

  useEffect(() => {
    loadBookings();
  }, []);

  async function updateStatus(
    id: number,
    newStatus: string
  ) {
    const { error } = await supabase
      .from("bookings")
      .update({ status: newStatus })
      .eq("id", id);

    if (error) {
      alert("Erreur : " + error.message);
      return;
    }

    setBookings((currentBookings) =>
      currentBookings.map((booking) =>
        booking.id === id
          ? { ...booking, status: newStatus }
          : booking
      )
    );
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  function formatPrice(price: number) {
    return (
      new Intl.NumberFormat("fr-FR").format(price) +
      " MGA"
    );
  }

  return (
    <main className="min-h-screen bg-[#18251D] px-6 py-8 text-white md:px-12">

      <nav className="mb-12 flex items-center justify-between">

        <a
          href="/"
          className="text-2xl font-semibold tracking-wide"
        >
          guideko
        </a>

        <div className="flex items-center gap-3">

          <a
            href="/find-guide"
            className="hidden text-sm text-white/50 hover:text-white sm:block"
          >
            Booking page
          </a>

          <button
            onClick={loadBookings}
            className="rounded-full border border-white/10 px-5 py-2.5 text-sm transition hover:bg-white/10"
          >
            Refresh
          </button>

          <button
            onClick={handleLogout}
            className="rounded-full bg-[#D8C39F] px-5 py-2.5 text-sm font-medium text-[#18251D] transition hover:bg-white"
          >
            Logout
          </button>

        </div>

      </nav>

      <section className="mx-auto max-w-7xl">

        <p className="text-sm uppercase tracking-[0.3em] text-[#D8C39F]">
          Guideko
        </p>

        <div className="mt-4 flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div>

            <h1 className="text-4xl font-semibold md:text-6xl">
              Bookings
            </h1>

            <p className="mt-4 text-white/50">
              Manage your guide booking requests.
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">

            <p className="text-xs uppercase tracking-widest text-white/30">
              Total bookings
            </p>

            <p className="mt-1 text-3xl font-semibold text-[#D8C39F]">
              {bookings.length}
            </p>

          </div>

        </div>

      </section>

      <section className="mx-auto mt-10 max-w-7xl">

        {loading && (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white/50">
            Loading bookings...
          </div>
        )}

        {!loading && error && (
          <div className="rounded-3xl border border-red-400/20 bg-red-400/10 p-8">

            <h2 className="text-xl font-semibold">
              Unable to load bookings
            </h2>

            <p className="mt-3 text-sm text-white/60">
              {error}
            </p>

          </div>
        )}

        {!loading && !error && bookings.length === 0 && (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center">

            <p className="text-4xl">
              📭
            </p>

            <h2 className="mt-5 text-2xl font-semibold">
              No bookings yet
            </h2>

            <p className="mt-3 text-white/40">
              New booking requests will appear here.
            </p>

          </div>
        )}

        {!loading && !error && bookings.length > 0 && (

          <div className="space-y-5">

            {bookings.map((booking) => (

              <div
                key={booking.id}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 md:p-8"
              >

                <div className="flex flex-col justify-between gap-6 lg:flex-row">

                  <div className="min-w-[220px]">

                    <p className="text-xs uppercase tracking-widest text-white/30">
                      Client
                    </p>

                    <h2 className="mt-2 text-xl font-semibold">
                      {booking.first_name}{" "}
                      {booking.last_name}
                    </h2>

                    <p className="mt-2 text-sm text-white/50">
                      {booking.email}
                    </p>

                    <p className="mt-1 text-sm text-white/50">
                      {booking.whatsapp}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-widest text-white/30">
                      Experience
                    </p>

                    <p className="mt-2 font-semibold">
                      {booking.hike}
                    </p>

                    <p className="mt-2 text-sm text-white/50">
                      {booking.language} ·{" "}
                      {booking.visitors} visitor
                      {booking.visitors !== 1 ? "s" : ""}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-widest text-white/30">
                      Date & time
                    </p>

                    <p className="mt-2 font-semibold">
                      {booking.date}
                    </p>

                    <p className="mt-1 text-sm text-white/50">
                      {booking.time}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-widest text-white/30">
                      Total
                    </p>

                    <p className="mt-2 text-xl font-semibold text-[#D8C39F]">
                      {formatPrice(
                        Number(booking.total_price)
                      )}
                    </p>

                  </div>

                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">

                  <div>

                    <p className="text-xs uppercase tracking-widest text-white/30">
                      Status
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {booking.status}
                    </p>

                  </div>

                  <div className="flex flex-wrap gap-2">

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "pending"
                        )
                      }
                      className="rounded-full border border-white/10 px-4 py-2 text-sm transition hover:bg-white/10"
                    >
                      Pending
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "confirmed"
                        )
                      }
                      className="rounded-full bg-[#D8C39F] px-4 py-2 text-sm font-medium text-[#18251D] transition hover:bg-white"
                    >
                      Confirm
                    </button>

                    <button
                      onClick={() =>
                        updateStatus(
                          booking.id,
                          "cancelled"
                        )
                      }
                      className="rounded-full border border-white/10 px-4 py-2 text-sm transition hover:bg-white/10"
                    >
                      Cancel
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </section>

    </main>
  );
}