'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal } = useCart();

  const subtotal = getCartTotal();
  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

        {cartItems.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-100 border-b">
                      <tr>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Product
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Price
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Quantity
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Total
                        </th>
                        <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {cartItems.map((item) => (
                        <tr key={item._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              {item.image && (
                                <img
                                  src={item.image}
                                  alt={item.tittle}
                                  className="w-12 h-12 rounded mr-3 object-cover"
                                />
                              )}
                              <span className="font-medium text-gray-900">{item.tittle}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-gray-700">
                            ${item.price.toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center">
                              <button
                                onClick={() => updateQuantity(item._id, item.quantity - 1)}
                                className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
                              >
                                -
                              </button>
                              <input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateQuantity(item._id, parseInt(e.target.value) || 1)
                                }
                                className="w-12 px-2 py-1 border border-gray-300 rounded mx-2 text-center"
                              />
                              <button
                                onClick={() => updateQuantity(item._id, item.quantity + 1)}
                                className="bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="px-6 py-4 font-semibold text-gray-900">
                            ${(item.price * item.quantity).toFixed(2)}
                          </td>
                          <td className="px-6 py-4">
                            <button
                              onClick={() => removeFromCart(item._id)}
                              className="text-red-600 hover:text-red-700 font-medium text-sm"
                            >
                              Remove
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Continue Shopping */}
                <div className="px-6 py-4 border-t bg-gray-50">
                  <Link
                    href="/"
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    ← Continue Shopping
                  </Link>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Tax (10%)</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg text-center transition duration-200"
                >
                  Proceed to Checkout
                </Link>

                <button className="w-full mt-3 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 px-4 rounded-lg transition duration-200">
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-gray-600 mb-4 text-lg">Your cart is empty</p>
            <Link
              href="/"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
            >
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
