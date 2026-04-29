import React from 'react';

const testimonials = [
  {
    quote: "A complete rebuild in five days. The result outperformed everything we'd spent months building before.",
    name: "Sarah Chen",
    role: "CEO, Luminary"
  },
  {
    quote: "Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.",
    name: "Marcus Webb",
    role: "Head of Growth, Arcline"
  },
  {
    quote: "They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.",
    name: "Elena Voss",
    role: "Brand Director, Helix"
  }
];

export function Testimonials() {
  return (
    <section className="bg-transparent py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="liquid-glass inline-block rounded-full px-3.5 py-1 text-xs font-medium text-white font-body mb-4">
            What They Say
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
            Don't take our word for it.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            <div key={idx} className="liquid-glass rounded-2xl p-8 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300">
              <p className="text-white/80 font-body font-light text-sm italic mb-8 leading-relaxed">
                "{test.quote}"
              </p>
              <div>
                <p className="text-white font-body font-medium text-sm">
                  {test.name}
                </p>
                <p className="text-white/50 font-body font-light text-xs">
                  {test.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
