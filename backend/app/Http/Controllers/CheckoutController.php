<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;
class CheckoutController extends Controller
{
    // Process a simulated supermarket purchase.
    public function store(Request $request)
    {
        // Step 1: Validate the shopping cart.
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1', 'max:50'],
            'items.*.productId' => ['required', 'integer', 'min:1', 'distinct'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:1000'],
        ]);

        $items = $validated['items'];

        // Lock products in a consistent order.
        usort($items, fn ($a, $b) => $a['productId'] <=> $b['productId']);

        // Step 2: Run all database changes together.
        $receipt = DB::connection('mysql')->transaction(function () use ($items) {
            $cashierId = 3; // Sophia Brown: demo cashier.
            $totalCents = 0;
            $purchasedItems = [];

            foreach ($items as $item) {
                // Step 3: Read and lock the real product record.
                $product = DB::connection('mysql')
                    ->table('Products')
                    ->where('ProductID', $item['productId'])
                    ->lockForUpdate()
                    ->first();

                if (!$product || !$product->IsActive) {
                    throw ValidationException::withMessages([
                        'items' => 'A selected product is no longer available.',
                    ]);
                }

                $quantity = (int) $item['quantity'];

                if ($product->StockQuantity < $quantity) {
                    throw ValidationException::withMessages([
                        'items' => "Not enough stock for {$product->ProductName}.",
                    ]);
                }

                // Use the database price, not the browser price.
                $price = (string) $product->SalePrice;
                [$euros, $cents] = array_pad(explode('.', $price, 2), 2, '0');
                $unitCents = ((int) $euros * 100)
                    + (int) str_pad($cents, 2, '0');

                $lineCents = $unitCents * $quantity;
                $totalCents += $lineCents;

                $purchasedItems[] = [
                    'productId' => $product->ProductID,
                    'productName' => $product->ProductName,
                    'quantity' => $quantity,
                    'unitCents' => $unitCents,
                    'lineCents' => $lineCents,
                    'remainingStock' => $product->StockQuantity - $quantity,
                ];
            }

            // Format euro amounts with exactly two decimal places.
            $money = fn ($cents) => sprintf(
                '%d.%02d',
                intdiv($cents, 100),
                $cents % 100
            );

            // Step 4: Create the bill.
            $billId = DB::connection('mysql')->table('Bill')->insertGetId([
                'UserID' => $cashierId,
                'TotalAmount' => $money($totalCents),
                'PaymentMethod' => 'Demo',
                'Notes' => 'Simulated website checkout - no real payment',
            ]);

            $receiptItems = [];

            foreach ($purchasedItems as $item) {
                // Step 5: Record each purchased item.
                DB::connection('mysql')->table('BillItems')->insert([
                    'BillID' => $billId,
                    'ProductID' => $item['productId'],
                    'Quantity' => $item['quantity'],
                    'UnitPrice' => $money($item['unitCents']),
                    'LineTotal' => $money($item['lineCents']),
                ]);

                // Step 6: Reduce the available stock.
                DB::connection('mysql')
                    ->table('Products')
                    ->where('ProductID', $item['productId'])
                    ->update(['StockQuantity' => $item['remainingStock']]);

                // Step 7: Record the inventory movement.
                DB::connection('mysql')->table('StockTransactions')->insert([
                    'ProductID' => $item['productId'],
                    'TransactionType' => 'SALE',
                    'Quantity' => $item['quantity'],
                    'Notes' => 'Simulated online sale',
                    'Reference' => 'BILL-' . $billId,
                    'CreatedBy' => $cashierId,
                ]);

                $receiptItems[] = [
                    'productName' => $item['productName'],
                    'quantity' => $item['quantity'],
                    'unitPrice' => $money($item['unitCents']),
                    'lineTotal' => $money($item['lineCents']),
                ];
            }

            // Step 8: Prepare the receipt.
            return [
                'billId' => $billId,
                'date' => now()->toDateTimeString(),
                'paymentMethod' => 'Demo - no payment charged',
                'items' => $receiptItems,
                'total' => $money($totalCents),
                'currency' => 'EUR',
            ];
        }, 3);

        // Send the receipt to React after successful checkout.
        return response()->json([
            'message' => 'Simulated purchase completed successfully.',
            'receipt' => $receipt,
        ], 201);
    }
}
  