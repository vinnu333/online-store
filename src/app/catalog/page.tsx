'use client'

import ProductCard from '@/components/ProductCard'
import { getProducts, Product } from '@/lib/products'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function CatalogPage() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getProducts().then(data => {
            setProducts(data || [])
            setLoading(false)
        })
    }, [])

    return (
        <main className="min-h-screen bg-deepBlack text-cream pt-24">
            <section className="container mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-serif text-gold-500 mb-4 uppercase tracking-widest">
                            The Collection
                        </h1>
                        <p className="text-gray-400 font-sans tracking-wide max-w-xl">
                            Explore our complete range of handwoven masterpieces.
                        </p>
                    </div>

                    <div className="mt-8 md:mt-0 text-gray-500 text-sm tracking-widest uppercase">
                        {loading ? 'Loading collection...' : `Showing ${products.length} exquisite pieces`}
                    </div>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12 animate-pulse">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="aspect-[3/4] bg-white/5 border border-white/10" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                {!loading && products.length === 0 && (
                    <div className="text-center py-24 text-gray-500">
                        <p>No products found.</p>
                    </div>
                )}
            </section>
        </main>
    );
}
