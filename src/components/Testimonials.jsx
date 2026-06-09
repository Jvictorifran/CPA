"use client";

import { useEffect, useRef } from "react";

function StarIcon({ filled }) {
  return (
    <svg
      className={`h-4 w-4 ${filled ? "text-cpa-400" : "text-gray-200"}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function Testimonials({ testimonials }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll("[data-animate]");
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="depoimentos"
      ref={sectionRef}
      className="section-padding bg-cpa-50/40"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            data-animate
            className="opacity-0 text-sm font-semibold uppercase tracking-widest text-cpa-600 mb-3"
          >
            Depoimentos
          </p>
          <h2
            data-animate
            className="opacity-0 delay-100 text-3xl font-bold text-gray-900 md:text-4xl"
          >
            O que nossos clientes dizem
          </h2>
          <p
            data-animate
            className="opacity-0 delay-200 mt-4 text-lg text-gray-500 leading-relaxed"
          >
            Resultados reais de produtores que transformaram sua gestão com o
            apoio da CPA.
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item, idx) => (
            <article
              key={item.id}
              data-animate
              className={`opacity-0 delay-${(idx + 1) * 100} group relative flex flex-col rounded-2xl bg-white p-8 shadow-sm border border-gray-100
                transition-all duration-500 hover:shadow-xl hover:shadow-cpa-500/8 hover:-translate-y-1 hover:border-cpa-200`}
            >
              {/* Quote icon */}
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-cpa-100 text-cpa-600
                transition-all duration-300 group-hover:bg-cpa-700 group-hover:text-white">
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M11.192 15.757c0-.88-.23-1.618-.69-2.217-.326-.412-.768-.683-1.327-.812-.55-.128-1.07-.137-1.54-.028-.16-.95.1-1.956.76-3.022.66-1.065 1.515-1.867 2.558-2.403L9.373 5c-.8.396-1.56.898-2.26 1.505-.71.607-1.34 1.305-1.9 2.094s-.98 1.68-1.25 2.69-.346 2.04-.217 3.1c.168 1.4.62 2.52 1.356 3.35.735.84 1.652 1.26 2.748 1.26.965 0 1.766-.29 2.4-.878.628-.576.94-1.365.94-2.368l.002.003zm9.124 0c0-.88-.23-1.618-.69-2.217-.326-.42-.77-.692-1.327-.817-.56-.124-1.074-.13-1.54-.022-.16-.94.09-1.95.75-3.02.66-1.06 1.514-1.86 2.557-2.4L18.49 5c-.8.396-1.555.898-2.26 1.505-.708.607-1.34 1.305-1.894 2.094-.556.79-.97 1.68-1.24 2.69-.273 1.01-.345 2.04-.217 3.1.168 1.4.62 2.52 1.356 3.35.735.84 1.652 1.26 2.748 1.26.965 0 1.766-.29 2.4-.878.628-.576.94-1.365.94-2.368l.002.003z" />
                </svg>
              </div>

              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon key={i} filled={i < item.rating} />
                ))}
              </div>

              {/* Quote text */}
              <p className="flex-1 text-base text-gray-500 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>

              {/* Divider */}
              <div className="mt-6 mb-5 h-px bg-gray-100" />

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-cpa-100 border border-cpa-200">
                  <span className="text-sm font-bold text-cpa-700">
                    {item.initials}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {item.author}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {item.role} &middot; {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Trust bar */}
        <div
          data-animate
          className="opacity-0 delay-500 mt-16 flex flex-col items-center justify-center gap-3 text-center"
        >
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon key={i} filled />
            ))}
          </div>
          <p className="text-sm text-gray-400">
            <span className="font-semibold text-gray-700">98% de satisfação</span>{" "}
            entre mais de 500 clientes atendidos desde 2007
          </p>
        </div>
      </div>
    </section>
  );
}
