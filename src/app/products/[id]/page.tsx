'use client'

import { useParams } from 'next/navigation'
import { getProduct, Product } from '@/lib/products'
import Image from 'next/image'
import { addToCart } from '@/lib/cart'
import { useState, useEffect } from 'react'
import { useAuth } from '@/context/AuthProvider'

export default function ProductPage() {
    const params = useParams()
    const id = params.id as string
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()
    const [adding, setAdding] = useState(false)

    const [activeImage, setActiveImage] = useState<string>('')
    const [buttonText, setButtonText] = useState('Add to Bag')

    useEffect(() => {
        if (id) {
            getProduct(id).then(data => {
                setProduct(data)
                if (data) setActiveImage(data.image_url) // Default to main image
                setLoading(false)
            })
        }
    }, [id])

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center bg-deepBlack text-cream">Loading...</div>
    }

    if (!product) {
        return <div className="min-h-screen flex items-center justify-center bg-deepBlack text-cream">Product not found</div>
    }

    const handleAdd = async () => {
        if (!user) {
            alert('Please sign in to shop.')
            return
        }
        setAdding(true)
        try {
            await addToCart(product.id)
            setButtonText('Added to Bag ✓')
            setTimeout(() => setButtonText('Add to Bag'), 2000)
        } catch (e: any) {
            console.error('Error adding to cart:', e)
            alert(`Failed to add to bag: ${e.message || JSON.stringify(e)}`)
        }
        setAdding(false)
    }

    const getRandomSaree = (id: string) => {
        const sarees = [
            '1583333222247-48a666dd1a39',
            '1610030469983-98e550d6193c',
            '1601342654302-3837b036c342',
            '1611080696913-b855b11b5742',
            '1617627143750-d86bc21e42bb',
            '1590156206657-37c225091705',
            '1595053825031-64e7c7a52441',
            '1589139209558-76ea4c498704',
            '1611080512845-a46f6631ad22',
        ]
        const idx = Math.abs(id.split('').reduce((a, b) => a + b.charCodeAt(0), 0)) % sarees.length
        return `https://images.unsplash.com/photo-${sarees[idx]}?auto=format&fit=crop&w=1200&q=80`
    }

    const isPlaceholder = (url: string | null) => {
        if (!url) return true
        if (url.includes('placehold.co')) return true
        if (url.includes('placeholder.com')) return true
        if (url.includes('ibb.co/') && !url.match(/\.(jpg|jpeg|png|webp|gif)$/i)) return true
        return false
    }

    const finalImage = isPlaceholder(product.image_url)
        ? getRandomSaree(product.id)
        : product.image_url!

    const images = product.images && product.images.length > 0 ? product.images : [finalImage]

    return (
        <main className="min-h-screen bg-deepBlack text-cream pt-24 md:pt-32 pb-16">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
                    <div className="space-y-4">
                        <div className="relative aspect-[3/4] w-full border border-white/10">
                            <Image
                                src={activeImage || finalImage}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        {/* Thumbnail Gallery */}
                        {images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(img)}
                                        className={`relative w-20 h-24 flex-shrink-0 border ${activeImage === img ? 'border-gold-500' : 'border-white/10'} hover:border-gold-500/50 transition-colors`}
                                    >
                                        <Image src={img} alt={`${product.name} ${idx}`} fill className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="flex flex-col justify-center">
                        <p className="text-gold-500 text-xs md:text-sm uppercase tracking-[0.3em] mb-4">{product.category}</p>
                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-cream mb-6 leading-tight">{product.name}</h1>
                        <p className="text-xl md:text-2xl font-light text-cream mb-8">${product.price.toFixed(2)}</p>

                        <div className="h-px w-full bg-white/10 mb-8" />

                        <p className="text-gray-400 font-sans leading-relaxed mb-12">
                            {product.description || "Experience the finest craftsmanship with this exquisite saree, woven with precision and passion. A timeless addition to your wardrobe."}
                        </p>

                        <button
                            onClick={handleAdd}
                            disabled={adding || product.stock === 0}
                            className={`w-full md:w-auto px-12 py-5 ${buttonText.includes('✓') ? 'bg-green-600' : 'bg-gold-600'} text-deepBlack font-bold uppercase tracking-widest hover:bg-gold-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`}
                        >
                            {product.stock === 0 ? 'Out of Stock' : (adding ? 'Adding...' : buttonText)}
                        </button>
                        {product.stock !== undefined && product.stock > 0 && product.stock < 5 && (
                            <p className="text-red-400 text-sm mt-2">Only {product.stock} left!</p>
                        )}
                    </div>
                </div>
            </div>
        </main>
    )
}
