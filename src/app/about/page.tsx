import Image from 'next/image'
import Link from 'next/link'

export default function AtelierPage() {
    return (
        <main className="min-h-screen bg-deepBlack text-cream pt-32 pb-20 overflow-hidden">
            {/* Hero Section */}
            <section className="container mx-auto px-6 mb-24 relative">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <p className="text-gold-500 uppercase tracking-[0.4em] text-xs mb-6 animate-fade-in">Heritage & Craft</p>
                    <h1 className="text-5xl md:text-7xl font-serif mb-8 leading-tight animate-slide-up">
                        The Soul of our <br />
                        <span className="italic text-gold-500">Atelier</span>
                    </h1>
                    <div className="h-px w-24 bg-gold-500/50 mx-auto mb-12" />
                    <p className="text-xl font-light text-cream/70 leading-relaxed max-w-2xl mx-auto">
                        Where centuries of tradition meet modern elegance. We don't just sell sarees; we preserve the rhythmic heartbeat of Indian craftsmanship.
                    </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] aspect-square bg-gold-500/5 blur-[120px] -z-10 rounded-full" />
            </section>

            {/* Storytelling Section 1: The Loom */}
            <section className="container mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
                        <Image
                            src="/images/atelier/workshop.png"
                            alt="The Atelier Loft"
                            width={800}
                            height={600}
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-serif mb-6 text-gold-500">A Sanctuary of Silence</h2>
                        <p className="text-cream/80 leading-relaxed mb-6 font-light">
                            In the quiet corners of our atelier, the steady click-clack of the manual loom is the only music. Here, master weavers spend hundreds of hours on a single masterpiece, ensuring every thread of zari and every ounce of silk is perfectly placed.
                        </p>
                        <p className="text-cream/80 leading-relaxed font-light">
                            Each SUV saree is a result of collaboration—designers sketching the future, and heritage weavers honoring the past.
                        </p>
                    </div>
                </div>
            </section>

            {/* Quote Section */}
            <section className="bg-white/5 py-24 mb-32 relative">
                <div className="container mx-auto px-6 text-center">
                    <span className="text-6xl font-serif text-gold-500/20 absolute top-12 left-1/2 -translate-x-1/2 select-none">"</span>
                    <h3 className="text-2xl md:text-4xl font-serif italic max-w-3xl mx-auto leading-relaxed mb-8">
                        The saree is not just a garment; it is a canvas of memories, a legacy passed from grandmother to granddaughter.
                    </h3>
                    <p className="text-gold-500 uppercase tracking-widest text-xs font-bold">— Our Founding Philosophy</p>
                </div>
            </section>

            {/* Storytelling Section 2: The Craft */}
            <section className="container mx-auto px-6 mb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center md:flex-row-reverse">
                    <div className="md:order-2 relative group overflow-hidden rounded-2xl shadow-2xl">
                        <Image
                            src="/images/atelier/craft.png"
                            alt="Intricate Weaving"
                            width={800}
                            height={600}
                            className="object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="md:order-1">
                        <h2 className="text-3xl font-serif mb-6 text-gold-500">The Zari Detail</h2>
                        <p className="text-cream/80 leading-relaxed mb-6 font-light">
                            Our zari is made of genuine gold and silver threads, meticulously woven to create patterns that shimmer differently under the sun and the stars.
                        </p>
                        <p className="text-cream/80 leading-relaxed font-light">
                            From the intricate floral motifs of Banaras to the majestic borders of Kanchipuram, our craft is a tribute to the diversity of the Indian subcontinent.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="container mx-auto px-6 py-24 text-center">
                <div className="bg-gradient-to-br from-gold-600/10 to-transparent p-12 md:p-24 rounded-3xl border border-gold-500/20">
                    <h2 className="text-4xl font-serif mb-8 mb-8 leading-tight">Begin Your <span className="text-gold-500">Legacy</span></h2>
                    <p className="text-cream/60 mb-12 max-w-xl mx-auto font-light">Explore our curated collection of artisanal masterpieces and find the saree that tells your story.</p>
                    <Link
                        href="/catalog"
                        className="inline-block px-12 py-5 bg-gold-600 text-deepBlack font-bold uppercase tracking-[0.2em] hover:bg-gold-500 hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all duration-500 rounded-lg"
                    >
                        Browse Collection
                    </Link>
                </div>
            </section>
        </main>
    )
}
