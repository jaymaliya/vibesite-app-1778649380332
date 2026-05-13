import { NextResponse } from 'next/server'
import Razorpay from 'razorpay'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || 'rzp_test_xxxxxxxxxxxxxx',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'your_test_secret_key_here',
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const { amount, currency, customerDetails } = body

    const options = {
      amount: amount,
      currency: currency || 'INR',
      receipt: `receipt_${Date.now()}`,
      notes: {
        customer_name: customerDetails.name,
        customer_email: customerDetails.email,
        customer_phone: customerDetails.phone,
      },
    }

    const order = await razorpay.orders.create(options)

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID || 'rzp_test_xxxxxxxxxxxxxx',
    })
  } catch (error) {
    console.error('Payment API Error:', error)
    return NextResponse.json(
      { error: 'Failed to create Razorpay order' },
      { status: 500 }
    )
  }
}