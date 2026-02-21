export default function Contact() {
  return (
    <footer className="bg-wknd-cream">
      <div className="mx-auto max-w-2xl px-6 py-12 sm:py-16">
        <h2 className="text-center text-lg font-medium uppercase tracking-widest text-wknd-teal">
          Contact
        </h2>
        <p className="mt-6 text-center text-base text-wknd-teal-dark/90">
          Reach out to discuss real estate or paid media projects.
        </p>
        <p className="mt-4 text-center">
          <a
            href="mailto:hello@wkndglobal.com"
            className="font-medium text-wknd-teal underline decoration-wknd-teal/50 underline-offset-2 hover:decoration-wknd-teal"
          >
            hello@wkndglobal.com
          </a>
        </p>
        <p className="mt-8 text-center text-sm text-wknd-teal-dark/70">
          © {new Date().getFullYear()} wknd Global Business Enterprises LLC
        </p>
      </div>
    </footer>
  )
}
