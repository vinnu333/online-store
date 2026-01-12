export default function Footer() {
    return (
        <footer className="bg-deepBlack border-t border-white/5 py-12 text-center">
            <h2 className="text-2xl font-serif text-gold-500 mb-4">SUV</h2>
            <p className="text-gray-500 text-sm font-sans tracking-wider uppercase mb-8">Elegance Woven in Tradition</p>
            <div className="text-gray-600 text-xs">
                &copy; {new Date().getFullYear()} SUV Boutique. All Rights Reserved.
            </div>
        </footer>
    )
}
