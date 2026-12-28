import React from "react";
import Header from "./Header";

const Contact = () => {
  return (
    <>
      <Header />
      <div className="relative min-h-screen bg-[#FAF8F5] text-[#1C1917] px-6 py-16 sm:py-20 lg:px-8 overflow-hidden">
        {/* Subtle Warm Background Accents */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#2F5E4E]/8 blur-[110px]" />
        <div className="pointer-events-none absolute bottom-10 -right-24 w-[28rem] h-[28rem] rounded-full bg-[#D4A373]/15 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2F5E4E] mb-2">
            Get in Touch
          </p>
          <h2 className="font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl">
            Contact <span className="italic text-[#2F5E4E]">Us</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#57534E]">
            Questions, feedback, or partnership ideas? Send us a note.
          </p>
        </div>

        <form
          action="#"
          method="POST"
          className="relative z-10 mx-auto mt-12 max-w-xl bg-white/90 border border-[#E7E5E4] rounded-3xl p-8 sm:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="first-name"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                First name
              </label>
              <input
                id="first-name"
                type="text"
                name="first-name"
                autoComplete="given-name"
                className="block w-full rounded-xl bg-[#FAF8F5] border border-[#D6D3CD] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="last-name"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Last name
              </label>
              <input
                id="last-name"
                type="text"
                name="last-name"
                autoComplete="family-name"
                className="block w-full rounded-xl bg-[#FAF8F5] border border-[#D6D3CD] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="company"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Company
              </label>
              <input
                id="company"
                type="text"
                name="company"
                autoComplete="organization"
                className="block w-full rounded-xl bg-[#FAF8F5] border border-[#D6D3CD] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                className="block w-full rounded-xl bg-[#FAF8F5] border border-[#D6D3CD] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="phone-number"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Phone number
              </label>
              <div className="flex rounded-xl bg-[#FAF8F5] border border-[#D6D3CD] focus-within:border-[#2F5E4E] focus-within:ring-2 focus-within:ring-[#2F5E4E]/15 transition-all overflow-hidden">
                <select
                  id="country"
                  name="country"
                  autoComplete="country"
                  aria-label="Country"
                  className="bg-transparent py-2.5 px-3 text-sm text-[#57534E] focus:outline-none border-r border-[#E7E5E4]"
                >
                  <option>IND</option>
                  <option>US</option>
                  <option>CA</option>
                  <option>EU</option>
                </select>
                <input
                  id="phone-number"
                  type="text"
                  name="phone-number"
                  placeholder="123-456-7890"
                  className="block min-w-0 grow bg-transparent py-2.5 px-3 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none"
                />
              </div>
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="message"
                className="block text-xs font-semibold text-[#57534E] uppercase tracking-wider mb-2"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                className="block w-full rounded-xl bg-[#FAF8F5] border border-[#D6D3CD] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder-[#A8A29E] focus:outline-none focus:border-[#2F5E4E] focus:ring-2 focus:ring-[#2F5E4E]/15 transition-all"
              />
            </div>

            <div className="flex items-center gap-3 sm:col-span-2 pt-1">
              <input
                id="agree-to-policies"
                type="checkbox"
                name="agree-to-policies"
                className="w-4 h-4 rounded border-[#D6D3CD] accent-[#2F5E4E]"
              />
              <label htmlFor="agree-to-policies" className="text-sm text-[#57534E]">
                By selecting this, you agree to our{" "}
                <a href="#" className="font-semibold text-[#2F5E4E] hover:underline">
                  privacy policy
                </a>
                .
              </label>
            </div>
          </div>

          <div className="mt-8">
            <button
              type="submit"
              className="block w-full rounded-full bg-[#2F5E4E] hover:bg-[#244A3D] px-4 py-3 text-center text-sm font-medium text-[#FAF8F5] shadow-sm transition-colors duration-200 cursor-pointer"
            >
              Let's talk
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Contact;
