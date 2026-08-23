import { Link } from 'react-router-dom';

const LAST_UPDATED = 'August 2026';

/**
 * Privacy Policy.
 *
 * Describes what this site actually does: no accounts, no analytics/tracking
 * scripts, no cookies - the only personal data collected is what a visitor
 * types into the contact form, which EmailJS delivers straight to our inbox.
 * General-purpose language, not a substitute for legal advice; should be
 * reviewed against Nepali data protection law before being relied on.
 */
export function Privacy() {
    return (
        <div className="min-h-screen bg-ivory pb-24">
            <section className="border-b border-border bg-paper py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center md:text-left">
                    <nav className="text-sm text-graphite mb-4" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">Privacy Policy</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-ink">Privacy Policy</h1>
                    <p className="mt-2 text-sm text-graphite">Last updated: {LAST_UPDATED}</p>
                </div>
            </section>

            <section className="py-12">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-12 space-y-10 text-graphite leading-relaxed">
                    <p>
                        This page explains what happens to your information when you use this
                        site, operated by Nawa Puspanjali Copy Tatha Stationery Udhyog Pvt. Ltd.
                        The short version: this site has no accounts, no analytics, no advertising
                        trackers, and no cookies. The only personal data it handles is whatever you
                        choose to type into the contact form.
                    </p>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">What we collect</h2>
                        <p>
                            If you use the <Link to="/contact" className="font-semibold text-ink hover:text-crimson transition-colors">contact form</Link>,
                            we receive whatever you enter: your name, email, phone number, a subject,
                            and your message. That's it - browsing the rest of the site (products,
                            about, this page) doesn't send us anything.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">How it's sent and who sees it</h2>
                        <p>
                            The contact form is delivered using EmailJS, a third-party service that
                            sends the form contents directly to our email inbox from your browser -
                            there is no database on our side storing submissions independently of
                            that email. See{' '}
                            <a href="https://www.emailjs.com/legal/privacy-policy/" target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-crimson transition-colors">
                                EmailJS's own privacy policy
                            </a>{' '}
                            for how they handle data in transit.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">What we use it for</h2>
                        <p>
                            Only to respond to your enquiry - a product question, a bulk order
                            request, or general feedback. We don't sell, rent, or use it for
                            marketing you didn't ask for.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Cookies and tracking</h2>
                        <p>
                            None. This site doesn't run analytics, advertising pixels, or any
                            cookie-based tracking.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Your choices</h2>
                        <p>
                            To ask what we hold about you, or to have a message you sent deleted,
                            email or call us using the details below.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Changes to this policy</h2>
                        <p>
                            If how this site handles data changes, we'll update this page. The date
                            above reflects the latest revision.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Contact</h2>
                        <p>
                            Questions about this policy: <a href="mailto:pushpanjalicopy@gmail.com" className="font-semibold text-ink hover:text-crimson transition-colors">pushpanjalicopy@gmail.com</a>{' '}
                            or <a href="tel:+9779855057383" className="font-semibold text-ink hover:text-crimson transition-colors">+977&nbsp;9855057383</a>.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Privacy;
