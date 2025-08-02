import Link from "next/link";
import { HOMEPAGE_CONTENT, FEATURE_CARDS } from "../constants/homepage";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          {HOMEPAGE_CONTENT.title}
        </h1>
        <p className="text-xl text-red-600 mb-8 max-w-2xl mx-auto">
          {HOMEPAGE_CONTENT.subtitle}
        </p>

        <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
          <Link
            href="/posts"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            {HOMEPAGE_CONTENT.buttons.explorePosts}
          </Link>
        </div>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-8">
        {FEATURE_CARDS.map((feature) => (
          <div
            key={feature.id}
            className="text-center p-6 bg-white rounded-lg shadow-md"
          >
            <div
              className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mx-auto mb-4`}
            >
              <svg
                className={`w-6 h-6 ${feature.iconColor}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={feature.icon}
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
