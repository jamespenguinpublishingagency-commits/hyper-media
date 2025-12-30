"use client";

export default function WhatHappensNext() {
  return (
    <section className="text-gray-800 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT TEXT */}
        <div>
          {/* Heading 1 */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-300">
            What Happens Next
          </h2>
          <p className="text-gray-300 leading-relaxed mb-10">
            After you submit the form, a PR strategist from{" "}
            <span className="font-semibold text-gray-300">
              Hyper Frame Media
            </span>{" "}
            will connect with you to understand your goals, audience, and
            campaign objectives. We’ll then craft a personalized PR strategy
            that includes tailored platform recommendations and pricing aligned
            with your brand’s vision. Our mission is to help you achieve maximum
            visibility and meaningful media coverage through strategic,
            results-driven campaigns.
          </p>

          {/* Heading 2 */}
          <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-300">
            Pricing Transparency
          </h3>
          <p className="text-gray-300 leading-relaxed">
            At{" "}
            <span className="font-semibold text-gray-300">
              Hyper Frame Media
            </span>
            , we believe in complete transparency — no hidden costs, no surprise
            charges. Your quoted price includes everything required to execute
            your campaign, from strategy development and content creation to
            media outreach and performance reporting. What you see is exactly
            what you get: clear, honest pricing that reflects our commitment to
            trust and integrity.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src="./pricing-transparency.jpg"
            alt="What Happens Next"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
