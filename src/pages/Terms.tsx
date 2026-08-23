import { Link } from 'react-router-dom';

const LAST_UPDATED = 'August 2026';

/**
 * Terms of Service.
 *
 * General-purpose small-business terms for a catalogue site with no
 * accounts, checkout, or payments - not a substitute for legal advice.
 * Nawa Puspanjali should have this reviewed against Nepali law before
 * relying on it as binding terms.
 */
export function Terms() {
    return (
        <div className="min-h-screen bg-ivory pb-24">
            <section className="border-b border-border bg-paper py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center md:text-left">
                    <nav className="text-sm text-graphite mb-4" aria-label="Breadcrumb">
                        <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
                        <span className="mx-3">{'>'}</span>
                        <span className="text-charcoal font-medium">Terms of Service</span>
                    </nav>
                    <h1 className="text-3xl md:text-4xl font-bold text-ink">Terms of Service</h1>
                    <p className="mt-2 text-sm text-graphite">Last updated: {LAST_UPDATED}</p>
                </div>
            </section>

            <section className="py-12">
                <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-12 space-y-10 text-graphite leading-relaxed">
                    <p>
                        These terms cover your use of this website, operated by Nawa Puspanjali
                        Copy Tatha Stationery Udhyog Pvt. Ltd. ("Nawa Puspanjali," "we," "us"). By
                        browsing this site, you agree to them. This is a general-purpose summary
                        in plain language, not a substitute for legal advice.
                    </p>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">What this site is</h2>
                        <p>
                            This site is a catalogue of our notebook brands - Pathsala, Puspanjali,
                            Bullet Plus, and Campus Ruff. It does not process orders, payments, or
                            accounts. To order, request a bulk quote, or ask a question, use the{' '}
                            <Link to="/contact" className="font-semibold text-ink hover:text-crimson transition-colors">Contact page</Link>
                            {' '}or WhatsApp - any agreement to sell is made directly between you and
                            us at that point, not through this site.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Product information</h2>
                        <p>
                            We try to keep product descriptions, sizes, and images accurate, but
                            paper stock, cover designs, and pricing can change between when a page
                            was last updated and when you place an order. Treat everything on this
                            site as indicative; confirm current specifications and pricing with us
                            directly before ordering.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Intellectual property</h2>
                        <p>
                            The Nawa Puspanjali name, and the Pathsala, Puspanjali, Bullet Plus, and
                            Campus Ruff brand names and logos, belong to us. Site text, layout, and
                            photography are ours unless stated otherwise. You're welcome to link to
                            this site or share pages as-is; reproducing our content, branding, or
                            product photography elsewhere requires our permission.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Third-party links</h2>
                        <p>
                            Links to WhatsApp, email, or phone numbers hand off to services we don't
                            control. We aren't responsible for their content or availability.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">No warranty, limited liability</h2>
                        <p>
                            This site is provided as-is. To the extent permitted by law, we aren't
                            liable for losses arising from your use of this site or reliance on
                            information here that turned out to be outdated - product orders are
                            confirmed directly with us, where accurate current information applies.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Governing law</h2>
                        <p>
                            These terms are governed by the laws of Nepal. Our registered place of
                            business is Jyamire, Chitwan, Nepal.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Changes to these terms</h2>
                        <p>
                            We may update these terms as the site changes. The date above reflects
                            the latest revision.
                        </p>
                    </div>

                    <div>
                        <h2 className="mb-3 text-xl font-bold text-ink">Contact</h2>
                        <p>
                            Questions about these terms: <a href="mailto:pushpanjalicopy@gmail.com" className="font-semibold text-ink hover:text-crimson transition-colors">pushpanjalicopy@gmail.com</a>{' '}
                            or <a href="tel:+9779855057383" className="font-semibold text-ink hover:text-crimson transition-colors">+977&nbsp;9855057383</a>.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Terms;
