export default function Hero() {
  return (
    <header className="border-b border-wknd-teal/20 bg-wknd-cream">
      <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16 md:py-20">
        <div className="flex flex-col items-center text-center">
          <img
            src="/wknd-logo.png"
            alt="wknd Global Business Enterprises"
            className="h-20 w-20 object-contain sm:h-24 sm:w-24"
          />
          <h1 className="mt-6 text-2xl font-medium tracking-tight text-wknd-teal sm:text-3xl">
            wknd Global Business Enterprises LLC
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-wknd-teal-dark/90 sm:text-lg">
            Real estate investing and paid media consulting. I help clients grow through strategic acquisitions and data-driven advertising—no fluff, just results.
          </p>
        </div>
      </div>
    </header>
  )
}
