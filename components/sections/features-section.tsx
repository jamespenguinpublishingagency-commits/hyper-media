"use client";

import {
  Clapperboard,
  BookText,
  Newspaper,
  Facebook,
  Megaphone,
  MonitorSmartphone,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function FeaturesSection() {
  const iconColor = "#535353"; // Yellow-400
  const iconSize = 48;

  const services = [
    {
      title: "IMDb Services",
      description:
        "List and update IMDb pages for actors, filmmakers, and creatives.",
      icon: <Clapperboard size={iconSize} color={iconColor} />,
    },
    {
      title: "Wikipedia",
      description:
        "Create and manage Wikipedia entries with adherence to guidelines.",
      icon: <BookText size={iconSize} color={iconColor} />,
    },
    {
      title: "High and LowTier Publications",
      description: "Feature in top media outlets and niche platforms.",
      icon: <Newspaper size={iconSize} color={iconColor} />,
    },
    {
      title: "Marketing (Facebook and Instagram)",
      description: "Develop and execute effective advertising campaigns.",
      icon: <Facebook size={iconSize} color={iconColor} />,
    },
    {
      title: "PR Releases",
      description: "Craft and distribute public relations content.",
      icon: <Megaphone size={iconSize} color={iconColor} />,
    },
    {
      title: "Website Development",
      description: "Design and build professional, responsive websites.",
      icon: <MonitorSmartphone size={iconSize} color={iconColor} />,
    },
  ];

  return (
    <section className="bg-muted/30  py-20 px-4 w-full">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-white text-4xl font-bold text-center mb-4">
          Grow Your Online Presence with Hyperframe Media
        </h2>
        <p className="text-gray-400 text-center text-lg max-w-2xl mx-auto mb-12">
          IMDb, Wikipedia, PR, Marketing & More Everything you need to build
          credibility and visibility.
        </p>

        {/* Grid */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <div
              key={i}
              className="dark:bg-black/40 border border-gray-200/30 rounded-xl p-6 text-center shadow-md hover:shadow-gray-200/30 transition-all"
            >
              <div className="mb-4 flex justify-center">{service.icon}</div>
              <h3 className="text-white text-xl font-semibold mb-2">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm">{service.description}</p>
            </div>
          ))}
        </div> */}

        {/* Button */}
        <div className="text-center mt-14">
          <Link href="/contact">
            <button className="bg-gray-200/30  hover:bg-gray-200/50 text-white font-semibold px-8 py-3 rounded-md transition-all shadow-md border border-white">
              Get Started Today
            </button>
          </Link>
        </div>
      </div>
      <h3 className="mt-20 text-white text-4xl font-bold text-center mb-4">
        Editorial platforms with a 100% publication guarantee.
      </h3>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto ">
        {data.map((item, index) => (
          <div className="flex flex-col items-center">
            <a
              href={item.link}
              target="_blank"
              key={index}
              className="relative w-full h-16 mt-14 rounded overflow-hidden bg-slate-50 border border-gray-200/30 p-6"
            >
              <Image
                src={item.image}
                alt="brands"
                fill
                className="object-contain"
              />
            </a>
            <p className="text-center bg-gray-200/30 w-full text-sm ">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

const data = [
  {
    image: "./c/c-1.jpeg",
    label: "Fast Company",
    link: "https://www.fastcompany.com/",
  },
  {
    image: "./c/c-2.jpeg",
    label: "Forbes",
    link: "https://www.forbes.com/",
  },
  {
    image: "./c/c-3.jpeg",
    label: "Business Insider",
    link: "https://www.businessinsider.com/",
  },
  {
    image: "./c/c-4.webp",
    link: "https://www.entrepreneur.com/",
    label: "Entrepreneur",
  },
  {
    image: "./c/c-5.jpg",
    label: "Benzinga",
    link: "https://www.benzinga.com/",
  },
  {
    image: "./c/c-6.png",
    label: "Apnews",
    link: "https://apnews.com/",
  },
  {
    image: "./c/c-7.jpg",
    label: "Village Voice",
    link: "https://www.villagevoice.com/",
  },
  {
    image: "./c/c-8.png",
    label: "Mashable",
    link: "https://mashable.com/",
  },
  {
    image: "./c/c-9.png",
    label: "Ms Now",
    link: "https://www.ms.now/",
  },
  {
    image: "./c/c-10.jpg",
    label: "Lawweekly",
    link: "https://www.laweekly.com/",
  },
  {
    image: "./c/c-11.jpg",
    label: "Marie Claire",
    link: "https://www.marieclaire.com/",
  },
  {
    image: "./c/c-12.jpg",
    label: "Lofficielusa",
    link: "https://www.lofficielusa.com/",
  },
  {
    image: "./c/c-13.jpg",
    label: "FT",
    link: "https://www.ft.com/",
  },
  {
    image: "./c/c-14.webp",
    label: "Vogue",
    link: "https://www.vogue.com/",
  },
  {
    image: "./c/c-15.png",
    label: "Elle",
    link: "https://www.elle.com/",
  },
  {
    image: "./c/c-16.png",
    label: "Internation Bussiness Times",
    link: "https://www.ibtimes.com/could-cask-whisky-lift-investors-spirits-3679424",
  },
];
