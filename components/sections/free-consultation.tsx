"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export default function FreeConsultation() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    platforms: "",
    objectives: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", form);
  };

  return (
    <section className="bg-[#0b0b0b] text-gray-300 py-16 px-6 lg:px-20">
      <div className=" mx-auto grid lg:grid-cols-2 gap-12 items-start">
        {/* LEFT CONTENT */}
        <div className="h-full flex justify-center items-start flex-col">
          <div className="flex items-center gap-3 mb-4">
            <Mail className="text-green-500 w-8 h-8" />
            <h2 className="text-3xl md:text-4xl font-bold">
              Get Your Free Consultation
            </h2>
          </div>
          <p className="text-gray-400 leading-relaxed">
            Fill out the form below to receive a free consultation and a
            personalized quote based on your requirements. Our team will guide
            you through our editorial and press release services and provide
            expert recommendations to help you achieve your PR goals.
          </p>
        </div>

        {/* RIGHT FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-[#111] p-6 rounded-xl shadow-lg w-full space-y-4"
        >
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 bg-transparent border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:border-green-500"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 bg-transparent border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:border-green-500"
            required
          />
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className="w-full p-3 bg-transparent border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:border-green-500"
          />

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Service of Interest <span className="text-red-500">*</span>
            </label>
            <select
              name="service"
              value={form.service}
              onChange={handleChange}
              required
              className="w-full p-3 bg-transparent border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:border-green-500"
            >
              <option value="" className="bg-[#0b0b0b]">
                Select a service
              </option>
              <option value="editorial" className="bg-[#0b0b0b]">
                Editorial Publishing
              </option>
              <option value="press" className="bg-[#0b0b0b]">
                Press Release Distribution
              </option>
              <option value="digital" className="bg-[#0b0b0b]">
                Digital PR Strategy
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Preferred Platforms
            </label>
            <input
              type="text"
              name="platforms"
              placeholder="Optional to list platforms you're interested in"
              value={form.platforms}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">
              Your Brand’s Objectives
            </label>
            <textarea
              name="objectives"
              placeholder="Brief description of goals"
              rows={4}
              value={form.objectives}
              onChange={handleChange}
              className="w-full p-3 bg-transparent border border-gray-600 rounded-md text-gray-200 focus:outline-none focus:border-green-500 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 transition-colors text-white px-6 py-3 rounded-md font-medium"
          >
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}
