'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [razorpayLoaded, setRazorpayLoaded] = useState(false)

  useEffect(() => {
    const checkRazorpay = () => {
      if (typeof window !== 'undefined' && window.Razorpay) {
        setRazorpayLoaded(true)
      } else {
        setTimeout(checkRazorpay, 100)
      }
    }
    checkRazorpay()
  }, [])

  const productPrice = 299900 // ₹2,999 in paise
  const shippingFee = 0
  const totalAmount = productPrice + shippingFee

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!razorpayLoaded) {
      alert('Payment system is loading. Please try again in a moment.')
      return
    }

    setIsProcessing(true)

    try {
      const response = await fetch('/api/payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: totalAmount,
          currency: 'INR',
          customerDetails: formData,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create order')
      }

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: 'რემოტ',
        description: 'რემოტ Smart Universal Remote',
        order_id: data.orderId,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.phone,
        },
        theme: {
          color: '#2E5090',
        },
        handler: function (response: any) {
          alert('Payment Successful! Order ID: ' + response.razorpay_order_id)
          window.location.href = '/'
        },
        modal: {
          ondismiss: function() {
            setIsProcessing(false)
          }
        }
      }

      const razorpay = new window.Razorpay(options)
      razorpay.open()
      razorpay.on('payment.failed', function (response: any) {
        alert('Payment failed: ' + response.error.description)
        setIsProcessing(false)
      })
    } catch (error) {
      console.error('Payment error:', error)
      alert('Payment initialization failed. Please try again.')
      setIsProcessing(false)
    }
  }

  return (
    <main className="min-h-screen" style={{background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)'}}>
      {/* Simple Header */}
      <header className="py-6 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white text-lg" style={{
              background: 'linear-gradient(135deg, #2E5090, #00D9FF)'
            }}>
              R
            </div>
            <span className="text-2xl font-bold text-white">რემოტ</span>
          </Link>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Checkout Form */}
          <div className="animate-fade-in-left">
            <h1 className="text-4xl font-bold text-white mb-8">Complete Your Order</h1>
            
            <form onSubmit={handlePayment} className="space-y-6">
              <div className="p-8 rounded-3xl space-y-6" style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <h2 className="text-xl font-semibold text-white mb-4">Shipping Information</h2>
                
                <div>
                  <label className="block text-white/70 text-sm font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all"
                    style={{background: 'rgba(255, 255, 255, 0.05)'}}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all"
                      style={{background: 'rgba(255, 255, 255, 0.05)'}}
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Phone *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      pattern="[0-9]{10}"
                      className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all"
                      style={{background: 'rgba(255, 255, 255, 0.05)'}}
                      placeholder="10-digit mobile"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/70 text-sm font-medium mb-2">Address *</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all resize-none"
                    style={{background: 'rgba(255, 255, 255, 0.05)'}}
                    placeholder="Street address, apartment, suite, etc."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">City *</label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all"
                      style={{background: 'rgba(255, 255, 255, 0.05)'}}
                      placeholder="City"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">State *</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all"
                      style={{background: 'rgba(255, 255, 255, 0.05)'}}
                      placeholder="State"
                    />
                  </div>
                  <div>
                    <label className="block text-white/70 text-sm font-medium mb-2">Pincode *</label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      required
                      pattern="[0-9]{6}"
                      className="w-full px-4 py-3 rounded-xl text-white border border-white/10 focus:border-white/30 focus:outline-none transition-all"
                      style={{background: 'rgba(255, 255, 255, 0.05)'}}
                      placeholder="6 digits"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing || !razorpayLoaded}
                className="w-full py-5 rounded-xl font-bold text-white text-lg hover:scale-[1.02] hover:shadow-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                style={{background: 'linear-gradient(135deg, #2E5090, #00D9FF)'}}
              >
                {isProcessing ? 'Processing...' : `Proceed to Payment — ₹2,999`}
              </button>

              <div className="flex items-center justify-center gap-4 text-white/40 text-sm">
                <span>🔒 Secure payment via Razorpay</span>
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div className="animate-fade-in-right">
            <div className="sticky top-24">
              <div className="p-8 rounded-3xl space-y-6" style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.08)'
              }}>
                <h2 className="text-2xl font-semibold text-white mb-6">Order Summary</h2>

                <div className="flex gap-6 pb-6 border-b border-white/10">
                  <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                    <img src="/product-1.jpeg" alt="რემოტ Smart Universal Remote" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white font-semibold mb-2">რემოტ Smart Universal Remote</h3>
                    <p className="text-white/50 text-sm mb-2">Quantity: 1</p>
                    <p className="text-white font-bold">₹2,999</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-white/70">
                    <span>Subtotal</span>
                    <span>₹2,999</span>
                  </div>
                  <div className="flex items-center justify-between text-white/70">
                    <span>Shipping</span>
                    <span className="text-green-400 font-medium">FREE</span>
                  </div>
                  <div className="flex items-center justify-between text-white/70">
                    <span>Discount (25%)</span>
                    <span className="text-green-400">-₹1,000</span>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-white font-bold text-xl">Total</span>
                    <span className="text-white font-bold text-2xl" style={{color: '#00D9FF'}}>₹2,999</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10 space-y-4">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">✓</span>
                    <div>
                      <p className="text-white font-medium">2-Year Warranty</p>
                      <p className="text-white/50 text-sm">Full coverage included</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">🚚</span>
                    <div>
                      <p className="text-white font-medium">Free Delivery</p>
                      <p className="text-white/50 text-sm">Ships within 2-3 days</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">↩️</span>
                    <div>
                      <p className="text-white font-medium">7-Day Returns</p>
                      <p className="text-white/50 text-sm">Easy return policy</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-6 rounded-2xl" style={{
                background: 'rgba(0, 217, 255, 0.1)',
                border: '1px solid rgba(0, 217, 255, 0.2)'
              }}>
                <div className="flex items-center gap-3 text-white">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <p className="font-semibold">Limited Time Offer</p>
                    <p className="text-white/70 text-sm">You're saving ₹1,000 on this order!</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}