
import { useState } from 'react';

// Structure of each purchased product on the receipt.
type ReceiptItem = {
    productName: string;
    quantity: number;
    unitPrice: string;
    lineTotal: string;
};

// Structure of the receipt returned by Laravel.
type Receipt = {
    billId: number;
    date: string;
    paymentMethod: string;
    items: ReceiptItem[];
    total: string;
    currency: string;
};

export default function ReceiptPage() {
    // Restore the last successful checkout receipt.
    const [receipt] = useState<Receipt | null>(() => {
        try {
            const savedReceipt = sessionStorage.getItem('avisGreenBasketReceipt');
            return savedReceipt ? JSON.parse(savedReceipt) as Receipt : null;
        } catch {
            return null;
        }
    });

    // Handle a missing receipt without showing incorrect purchase details.
    if (!receipt) {
        return (
            <main className="min-h-screen bg-slate-100 p-8 text-center">
                <h1 className="mb-4 text-2xl font-bold text-slate-900">No receipt found</h1>
                <p className="mb-6 text-slate-600">Complete a purchase to view your receipt.</p>
                <a href="/home" className="rounded-lg bg-green-700 px-5 py-3 text-white">
                    Continue Shopping
                </a>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-100 px-4 py-12">
            
        <section className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-slate-900 shadow-lg">
                <div className="mb-6 text-center">
                    <h1 className="text-3xl font-bold text-green-800">
                        Avi's Green Basket 🌿
                    </h1>
                    <h2 className="mt-4 text-2xl font-semibold text-green-700">
                        ✓ Purchase Successful!
                    </h2>
                    <p className="mt-2 text-sm text-slate-500">
                        Demo purchase — no real payment charged
                    </p>
                </div>

                <div className="mb-6 space-y-2 border-y py-4">
                    <p><strong>Receipt Number:</strong> #{receipt.billId}</p>
                    <p><strong>Date:</strong> {receipt.date}</p>
                    <p><strong>Payment:</strong> {receipt.paymentMethod}</p>
                </div>

                <h3 className="mb-4 text-xl font-bold">Purchased Products</h3>

                <div className="space-y-3">
                    {receipt.items.map((item, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-between gap-4 border-b pb-3"
                        >
                            <div>
                                <p className="font-medium">{item.productName}</p>
                                <p className="text-sm text-slate-500">
                                    {item.quantity} × €{item.unitPrice}
                                </p>
                            </div>
                            <p className="font-semibold">€{item.lineTotal}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-6 flex justify-between border-t pt-4 text-xl font-bold">
                    <span>Grand Total</span>
                    <span>€{receipt.total}</span>
                </div>

                <p className="mt-8 text-center text-sm text-slate-500">
                    Thank you for shopping with us!
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="rounded-lg bg-slate-700 px-5 py-3 font-semibold text-white hover:bg-slate-800"
                    >
                        Print Receipt
                    </button>

                    <a
                        href="/home"
                        className="rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800"
                    >
                        Continue Shopping
                    </a>
                </div>
            </section>
        </main>
    );
}
  