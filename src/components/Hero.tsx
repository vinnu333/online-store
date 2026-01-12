import Link from 'next/link'

export default function Hero() {
    return (
        <div className="relative h-screen w-full bg-deepBlack flex items-center justify-center overflow-hidden">
            {/* Placeholder for Hero Image */}
            <div className="absolute inset-0 bg-gradient-to-r from-deepBlack/80 via-transparent to-deepBlack/80 z-10" />
            {/* Use a placeholder background */}
            <div
                className="absolute inset-0 bg-cover bg-center opacity-40 scale-105 animate-pulse-slow"
                style={{ backgroundImage: "url('https://placehold.co/1920x1080/1a1a1a/D4AF37?text=Imperial+Silk+Sarees')" }}
            />

            <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                <h1 className="text-6xl md:text-8xl font-serif text-gold-500 mb-6 drop-shadow-2xl opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
                    SUV
                </h1>
                <div className="h-px w-24 bg-gold-600 mx-auto mb-8 opacity-0 animate-fade-in-scale" style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }} />
                <p className="text-xl md:text-2xl text-cream font-sans tracking-[0.3em] uppercase mb-10 drop-shadow-lg opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
                    Timeless Elegance | Handwoven Perfection
                </p>
                <Link
                    href="/catalog"
                    className="inline-block px-12 py-4 border border-gold-500 text-gold-500 font-sans uppercase tracking-widest hover:bg-gold-500 hover:text-deepBlack transition-all duration-500 opacity-0 animate-fade-in-up"
                    style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
                >
                    Explore Collection
                </Link>
            </div>
        </div>
    )
}
