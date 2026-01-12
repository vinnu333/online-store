'use client'

import { useEffect, useState } from 'react'
import { getCart, removeFromCart } from '@/lib/cart'
import { useAuth } from '@/context/AuthProvider'
import Image from 'next/image'
import Link from 'next/link'

// Define type based on the query structure
type CartItem = {
    id: string
    quantity: number
    products: {
        id: string
        name: string
        price: number
        image_url: string
        category: string
    } | null // Could be null if product deleted
}

export default function CartPage() {
    const [cartItems, setCartItems] = useState<CartItem[]>([])
    const [loading, setLoading] = useState(true)
    const { user } = useAuth()

    useEffect(() => {
        if (user) {
            getCart().then((data) => {
                // Cast data to CartItem[] as Supabase types might be inferred loosely
                setCartItems(data as unknown as CartItem[])
                setLoading(false)
            })
        } else {
            setLoading(false)
        }
    }, [user])

    const handleRemove = async (id: string) => {
        await removeFromCart(id)
        setCartItems(items => items.filter(item => item.id !== id))
    }

    if (!user && !loading) return (
        <div className="min-h-screen bg-deepBlack text-cream flex flex-col items-center justify-center p-4">
            <h2 className="text-2xl font-serif text-gold-500 mb-4">Your Shopping Bag</h2>
            <p className="mb-8 font-sans">Please sign in to view your bag.</p>
            <Link href="/login" className="px-8 py-3 bg-gold-600 text-deepBlack font-bold uppercase tracking-wider">Sign In</Link>
        </div>
    )

    if (loading) return (
        <div className="min-h-screen bg-deepBlack text-cream flex items-center justify-center">
            <div className="animate-pulse text-gold-500 font-serif text-xl">Loading...</div>
        </div>
    )

    const total = cartItems.reduce((sum, item) => sum + (item.products?.price || 0) * item.quantity, 0)

    return (
        <main className="min-h-screen bg-deepBlack text-cream pt-32 pb-16 px-6">
            <div className="container mx-auto max-w-4xl">
                <h1 className="text-4xl font-serif text-gold-500 mb-12 text-center uppercase tracking-widest">Shopping Bag</h1>

                {cartItems.length === 0 ? (
                    <div className="text-center">
                        <p className="text-gray-400 mb-8">Your bag is currently empty.</p>
                        <Link href="/" className="inline-block border-b border-gold-500 text-gold-500 pb-1">Continue Shopping</Link>
                    </div>
                ) : (
                    <div className="bg-white/5 border border-white/10 p-6 md:p-8">
                        <div className="space-y-8">
                            {cartItems.map((item) => (
                                item.products && (
                                    <div key={item.id} className="flex flex-col md:flex-row gap-6 items-center border-b border-white/10 pb-8 last:border-0 last:pb-0">
                                        <div className="relative w-24 h-32 md:w-32 md:h-40 shrink-0">
                                            <Image
                                                src={item.products.image_url || 'https://placehold.co/100x150'}
                                                alt={item.products.name}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                        <div className="flex-grow text-center md:text-left">
                                            <p className="text-xs text-gold-500 uppercase tracking-widest mb-1">{item.products.category}</p>
                                            <h3 className="text-xl font-serif mb-2">{item.products.name}</h3>
                                            <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                                        </div>
                                        <div className="text-center md:text-right">
                                            <p className="text-lg font-light tracking-wide mb-2">${(item.products.price * item.quantity).toFixed(2)}</p>
                                            <button
                                                onClick={() => handleRemove(item.id)}
                                                className="text-xs text-red-400 hover:text-red-300 underline underline-offset-4"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                )
                            ))}
                        </div>

                        <div className="mt-12 border-t border-white/20 pt-8 flex flex-col items-end">
                            <div className="flex justify-between w-full max-w-sm text-xl mb-8">
                                <span className="uppercase tracking-widest font-sans text-sm">Total</span>
                                <span className="font-serif text-gold-500">${total.toFixed(2)}</span>
                            </div>
                            <button className="w-full md:w-auto px-12 py-4 bg-gold-600 text-deepBlack font-bold uppercase tracking-widest hover:bg-gold-500 transition-colors">
                                Checkout
                            </button>
                        </div>
                    </div>
                )}
            </div>


        </main>
    )
}
