const services = [
  {
    title: 'Real Estate Investing',
    description: 'Acquisition strategy, deal analysis, and portfolio growth for investors who want clarity and execution.',
  },
  {
    title: 'Paid Media Consulting',
    description: 'Campaign strategy and optimization across paid channels so your spend drives measurable outcomes.',
  },
]

export default function Services() {
  return (
    <section className="border-b border-wknd-teal/20 bg-wknd-cream">
      <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
        <h2 className="text-center text-lg font-medium uppercase tracking-widest text-wknd-teal">
          Services
        </h2>
        <ul className="mt-10 space-y-10 sm:space-y-12">
          {services.map((service) => (
            <li key={service.title} className="border-l-2 border-wknd-teal/40 pl-6">
              <h3 className="text-lg font-medium text-wknd-teal-dark">
                {service.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-wknd-teal-dark/85">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
