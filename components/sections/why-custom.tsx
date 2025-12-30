"use client";

export default function WhyCustom() {
  return (
    <section className="text-gray-800 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* LEFT TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-300">
            Why Custom Pricing?
          </h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            At{" "}
            <span className="font-semibold text-gray-300">
              Hyper Frame Media
            </span>
            , we know every brand has its own story, audience, and marketing
            goals. That’s why our pricing for editorial publishing and press
            release distribution isn’t one-size-fits-all — it’s tailored.
          </p>
          <p className="text-gray-300 leading-relaxed mb-4">
            We design custom packages around your campaign scope, selected
            platforms, and distribution goals to deliver the best value and
            maximum exposure. Our editorial publishing network spans{" "}
            <span className="font-semibold">600+ high-authority platforms</span>
            , and our press release distribution reaches{" "}
            <span className="font-semibold">300+ global media outlets</span>.
            Pricing varies based on a few key factors:
          </p>
          <ul className="text-gray-300 list-disc list-inside mb-4 space-y-2">
            <li>
              <span className="font-semibold">Platform Choice:</span> Some
              platforms offer greater visibility or niche audiences, which can
              affect costs.
            </li>
            <li>
              <span className="font-semibold">Content Development:</span> The
              level of research, writing, and creative direction needed for your
              piece influences pricing.
            </li>
            <li>
              <span className="font-semibold">Target Reach:</span> Whether
              you’re going global or focusing on specific regions, your
              geographic reach shapes the strategy.
            </li>
            <li>
              <span className="font-semibold">Urgency & Timelines:</span>{" "}
              Fast-tracked or guaranteed publication timelines may include rush
              fees.
            </li>
          </ul>

          <h3 className="text-2xl font-semibold text-gray-300 mb-3">
            How Our Pricing Works
          </h3>
          <p className="text-gray-300 leading-relaxed mb-4">
            We don’t believe in preset packages. Instead, we begin with a free
            consultation to understand your brand, objectives, and preferred
            media reach.
          </p>
          <p className="text-gray-300 leading-relaxed">
            After evaluating your needs, we’ll craft a personalized proposal
            designed to meet your campaign goals with transparency, flexibility,
            and measurable impact.
          </p>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <img
            src="./custom-price.jpg"
            alt="Who We Are"
            className="rounded-xl shadow-lg w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
