'use client'

import { useState, useEffect, useRef } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/context/AuthProvider'
import { Product } from '@/lib/products'
import {
    TrashIcon,
    ArrowUpIcon,
    ArrowDownIcon,
    PhotoIcon,
    PlusIcon,
    CameraIcon,
    XMarkIcon
} from '@heroicons/react/24/outline'

export default function AdminPage() {
    const { user } = useAuth()
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [formData, setFormData] = useState<Partial<Product> & { images: string[] }>({
        name: '',
        price: 0,
        category: '',
        image_url: '',
        description: '',
        stock: 1,
        images: []
    })
    const [newImageUrl, setNewImageUrl] = useState('')
    const [isEditing, setIsEditing] = useState<string | null>(null)
    const fileInputRef = useRef<HTMLInputElement>(null)

    const supabase = createClient()

    useEffect(() => {
        if (user) {
            fetchProducts()
        }
    }, [user])

    const fetchProducts = async () => {
        const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: false })
        if (data) setProducts(data)
        setLoading(false)
    }

    const addImageUrl = () => {
        if (!newImageUrl.trim()) return
        setFormData(prev => ({
            ...prev,
            images: [...(prev.images || []), newImageUrl.trim()]
        }))
        setNewImageUrl('')
    }

    const removeImage = (index: number) => {
        setFormData(prev => ({
            ...prev,
            images: (prev.images || []).filter((_, i) => i !== index)
        }))
    }

    const moveImage = (index: number, direction: 'up' | 'down') => {
        const images = [...(formData.images || [])]
        const newIndex = direction === 'up' ? index - 1 : index + 1
        if (newIndex < 0 || newIndex >= images.length) return

        [images[index], images[newIndex]] = [images[newIndex], images[index]]
        setFormData(prev => ({ ...prev, images }))
    }

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files
        if (files && files.length > 0) {
            // In a real app, you would upload to Supabase Storage here.
            // For now, we'll use ObjectURLs for preview or Base64 for a "mock" persistence.
            // Using ObjectURLs means they won't persist after refresh unless uploaded.
            Array.from(files).forEach(file => {
                const url = URL.createObjectURL(file)
                setFormData(prev => ({
                    ...prev,
                    images: [...(prev.images || []), url]
                }))
            })
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user) return

        if (!formData.name || !formData.price || !formData.category) {
            alert('Please fill in required fields')
            return
        }

        const imagesArray = formData.images || []
        const primaryImage = imagesArray.length > 0 ? imagesArray[0] : (formData.image_url || '')

        const payload = {
            name: formData.name,
            price: formData.price,
            category: formData.category,
            description: formData.description,
            stock: formData.stock,
            images: imagesArray,
            image_url: primaryImage
        }

        try {
            if (isEditing) {
                const { error } = await supabase
                    .from('products')
                    .update(payload)
                    .eq('id', isEditing)

                if (error) throw error
                alert('Product updated!')
            } else {
                const newId = crypto.randomUUID()
                const { error } = await supabase
                    .from('products')
                    .insert([{
                        id: newId,
                        ...payload
                    }])

                if (error) throw error
                alert('Product created!')
            }

            resetForm()
            fetchProducts()
        } catch (e: any) {
            alert('Error saving product: ' + e.message)
            console.error(e)
        }
    }

    const resetForm = () => {
        setFormData({ name: '', price: 0, category: '', image_url: '', description: '', stock: 1, images: [] })
        setIsEditing(null)
        setNewImageUrl('')
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return

        try {
            const { error } = await supabase.from('products').delete().eq('id', id)
            if (error) throw error
            fetchProducts()
        } catch (e: any) {
            alert('Error deleting: ' + e.message)
        }
    }

    const handleEdit = (product: Product) => {
        setIsEditing(product.id)
        setFormData({
            ...product,
            images: product.images || (product.image_url ? [product.image_url] : [])
        })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    const [pin, setPin] = useState('')
    const [isAuthenticated, setIsAuthenticated] = useState(false)

    if (!user) {
        return (
            <div className="min-h-screen bg-deepBlack text-cream flex items-center justify-center">
                <p>Please sign in to access Admin Dashboard.</p>
            </div>
        )
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-deepBlack text-cream flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-serif text-gold-500">Admin Access</h1>
                <input
                    type="password"
                    placeholder="Enter Admin PIN"
                    className="p-2 bg-white/10 border border-white/20 rounded text-center tracking-widest outline-none focus:border-gold-500"
                    value={pin}
                    onChange={e => setPin(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && pin === (process.env.NEXT_PUBLIC_ADMIN_PIN || '1234') && setIsAuthenticated(true)}
                />
                <button
                    onClick={() => {
                        if (pin === (process.env.NEXT_PUBLIC_ADMIN_PIN || '1234')) setIsAuthenticated(true)
                        else alert('Incorrect PIN')
                    }}
                    className="px-8 py-3 bg-gold-600 text-deepBlack font-bold uppercase tracking-widest hover:bg-gold-500 transition-all"
                >
                    Enter
                </button>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-deepBlack text-cream pt-32 pb-20 px-6">
            <div className="container mx-auto max-w-5xl">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h1 className="text-4xl font-serif text-gold-500 mb-2">Admin Dashboard</h1>
                        <p className="text-gray-400">Manage your luxury saree collection</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs uppercase tracking-widest text-gold-500/60 mb-1">Status</p>
                        <p className="text-green-500 font-bold tracking-widest">AUTHORIZED</p>
                    </div>
                </div>

                {/* Product Form */}
                <div className="bg-white/5 p-10 rounded-2xl border border-white/10 mb-16 shadow-2xl backdrop-blur-sm">
                    <h2 className="text-2xl font-serif mb-8 flex items-center gap-3">
                        <span className="w-8 h-px bg-gold-500"></span>
                        {isEditing ? 'Edit Masterpiece' : 'Introduce New Saree'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-2">Product Name *</label>
                                    <input
                                        type="text"
                                        value={formData.name || ''}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-gold-500/50 outline-none transition-all"
                                        placeholder="e.g. Royal Blue Silk"
                                        required
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-2">Price ($) *</label>
                                        <input
                                            type="number"
                                            value={formData.price || ''}
                                            onChange={e => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                                            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-gold-500/50 outline-none transition-all"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-2">Stock</label>
                                        <input
                                            type="number"
                                            value={formData.stock || 0}
                                            onChange={e => setFormData({ ...formData, stock: parseInt(e.target.value) })}
                                            className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-gold-500/50 outline-none transition-all"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-2">Category *</label>
                                    <input
                                        type="text"
                                        value={formData.category || ''}
                                        onChange={e => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-gold-500/50 outline-none transition-all"
                                        placeholder="e.g. Banarasi"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-2">Description</label>
                                    <textarea
                                        value={formData.description || ''}
                                        onChange={e => setFormData({ ...formData, description: e.target.value })}
                                        className="w-full bg-black/40 border border-white/10 p-4 rounded-xl focus:border-gold-500/50 outline-none h-40 resize-none transition-all"
                                        placeholder="Describe the elegance..."
                                    />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <label className="block text-[10px] uppercase tracking-[0.2em] text-gold-500/80 mb-2">Image Management</label>

                                {/* Image Gallery Grid */}
                                <div className="grid grid-cols-3 gap-3 mb-4">
                                    {(formData.images || []).map((url, idx) => (
                                        <div key={idx} className="relative aspect-[3/4] bg-black/60 rounded-lg group border border-white/5 overflow-hidden">
                                            <img src={url} alt="" className="w-full h-full object-cover" />
                                            {idx === 0 && (
                                                <div className="absolute top-0 inset-x-0 bg-gold-600 text-[8px] font-bold text-black uppercase py-0.5 text-center tracking-tighter">
                                                    Cover
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                                <div className="flex gap-1">
                                                    <button type="button" onClick={() => moveImage(idx, 'up')} className="p-1.5 bg-white/10 hover:bg-gold-500/50 rounded transition-colors disabled:opacity-30" disabled={idx === 0}>
                                                        <ArrowUpIcon className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button type="button" onClick={() => moveImage(idx, 'down')} className="p-1.5 bg-white/10 hover:bg-gold-500/50 rounded transition-colors disabled:opacity-30" disabled={idx === (formData.images?.length || 0) - 1}>
                                                        <ArrowDownIcon className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                                <button type="button" onClick={() => removeImage(idx)} className="p-1.5 bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white rounded transition-colors">
                                                    <TrashIcon className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    {(formData.images?.length || 0) < 6 && (
                                        <button
                                            type="button"
                                            onClick={() => fileInputRef.current?.click()}
                                            className="aspect-[3/4] border-2 border-dashed border-white/10 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-gold-500/50 hover:bg-gold-500/5 transition-all text-gray-500 hover:text-gold-500"
                                        >
                                            <CameraIcon className="w-8 h-8 opacity-50" />
                                            <span className="text-[8px] uppercase tracking-widest font-bold">Add Photo</span>
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            value={newImageUrl}
                                            onChange={e => setNewImageUrl(e.target.value)}
                                            placeholder="Paste Image URL"
                                            className="flex-grow bg-black/40 border border-white/10 p-3 rounded-xl focus:border-gold-500/50 outline-none text-xs"
                                        />
                                        <button
                                            type="button"
                                            onClick={addImageUrl}
                                            className="px-4 py-2 bg-white/10 hover:bg-gold-500/50 rounded-xl transition-all"
                                        >
                                            <PlusIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        onChange={handleFileUpload}
                                        multiple
                                        accept="image/*"
                                        className="hidden"
                                    />
                                    <p className="text-[10px] text-gray-500 italic">Drag images to reorder (Coming soon). First image is the card cover.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-6 pt-4 border-t border-white/10">
                            <button
                                type="submit"
                                className="px-12 py-4 bg-gold-600 text-black font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-gold-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all flex items-center gap-3"
                            >
                                {isEditing ? 'Update Collection' : 'Confirm & Add Saree'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="px-12 py-4 border border-white/10 text-white font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-white/5 transition-all"
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Product List */}
                <div className="flex items-center gap-4 mb-8">
                    <h2 className="text-2xl font-serif">Curated Inventory</h2>
                    <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-gold-500">
                        {products.length} Items
                    </span>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    {loading ? (
                        <div className="py-20 text-center animate-pulse text-gold-500 tracking-widest uppercase text-xs">Loading Treasures...</div>
                    ) : (
                        products.map(product => (
                            <div key={product.id} className="group flex flex-col md:flex-row items-center justify-between bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-gold-500/30 transition-all gap-8">
                                <div className="flex items-center gap-6 w-full">
                                    <div className="relative w-24 h-32 bg-black/50 overflow-hidden rounded-xl border border-white/10 shadow-xl group-hover:scale-105 transition-transform duration-500">
                                        <img src={product.image_url} alt="" className="object-cover w-full h-full" />
                                        {(product.images?.length || 0) > 1 && (
                                            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-white text-[8px] font-bold rounded">
                                                +{product.images!.length - 1}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-grow">
                                        <div className="flex items-center gap-3 mb-1">
                                            <p className="text-[10px] uppercase tracking-widest text-gold-500/80">{product.category}</p>
                                            <span className={`px-2 py-0.5 rounded-full text-[8px] uppercase font-bold tracking-tighter ${product.stock === 0 ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'}`}>
                                                {product.stock === 0 ? 'Depleted' : `Stock: ${product.stock}`}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-serif text-cream group-hover:text-gold-500 transition-colors">{product.name}</h3>
                                        <p className="text-gold-500 font-medium tracking-wider mt-1 text-lg">${product.price?.toFixed(2)}</p>
                                    </div>
                                </div>
                                <div className="flex gap-4 w-full md:w-auto">
                                    <button
                                        onClick={() => handleEdit(product)}
                                        className="flex-1 px-6 py-3 bg-white/5 hover:bg-gold-500/10 text-gold-500 border border-gold-500/20 rounded-xl text-xs uppercase tracking-[0.2em] font-bold transition-all"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(product.id)}
                                        className="p-3 bg-white/5 hover:bg-red-500/10 text-red-500 border border-red-500/20 rounded-xl transition-all"
                                        title="Delete Permanently"
                                    >
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        )
                        ))}
                </div>
            </div>
        </main>
    )
}

