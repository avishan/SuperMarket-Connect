import { useEffect, useState } from 'react';

type Product = {
    ProductID: number;
    ProductName: string;
    SalePrice: string;
    CategoryID: number;
    StockQuantity: number;
};


// Define a cart item as a product with a selected quantity.
type CartItem = Product & {
    quantity: number;
};



export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    // Store the products selected by the customer in the shopping cart.
   // Restore the customer's previously saved cart when the page loads.
    const [cart, setCart] = useState<CartItem[]>(() => {
        try {
            const savedCart = localStorage.getItem('avisGreenBasketCart');
            return savedCart ? JSON.parse(savedCart) as CartItem[] : [];
        } catch {
            return [];
        }
    });

   // Remember which product was most recently added to the cart.
const [addedProductId, setAddedProductId] = useState<number | null>(null);

    // adding search box
const [search, setSearch] = useState('');

// Prevent duplicate checkout requests and display errors.
const [isCheckingOut, setIsCheckingOut] = useState(false);
const [checkoutError, setCheckoutError] = useState('');
    
    // Read the selected category ID from the URL to display products from that category.
const categoryId = new URLSearchParams(window.location.search).get('category');
//
    // Match the selected category ID with its display name.
const categoryNames: Record<number, string> = {
    1: 'Dairy & Eggs',
    2: 'Bakery',
    3: 'Beverages',
    4: 'Snacks',
    5: 'Meat & Poultry',
    6: 'Fruits & Vegetables',
    7: 'Frozen Foods',
    8: 'Personal Care',
    9: 'Household',
    10: 'Pantry & Groceries',
};

const categoryName = categoryId
    ? categoryNames[Number(categoryId)]
    : 'All Products';
//
 // Match each category ID with its banner image file from public/images.
const categoryImages: { [key: number]: string } = {
    1: '/images/EggAndDairy.png',
    2: '/images/Bakery.png',
    3: '/images/Beverages.png',
    4: '/images/Snacks.png',
    5: '/images/MeatAndPoultry.png',
    6: '/images/FruitsAndVegetables.png',
    7: '/images/FrozenFoods.png',
    8: '/images/PersonalCare.png',
    9: '/images/Household.png',
    10: '/images/PantryAndGroceries.png',
};

// Get the correct banner image for the selected category.
const categoryImage = categoryId
    ? categoryImages[Number(categoryId)]
    : '';

//
    // Keep only products matching the selected category and search text.
    const filteredProducts = products.filter((product) =>
        (!categoryId || product.CategoryID === Number(categoryId)) &&
        product.ProductName.toLowerCase().includes(search.toLowerCase())
    );

//

    useEffect(() => {
        fetch('/products')
            .then((response) => response.json())
            .then((data: Product[]) => setProducts(data))
            .catch((error) => console.error('Error loading products:', error));
    }, []);
    // Save the shopping cart in browser storage whenever its contents change.
        useEffect(() => {
            localStorage.setItem('avisGreenBasketCart', JSON.stringify(cart));
        }, [cart]);

  // Add a product to the cart or increase its quantity if already selected.
const addToCart = (product: Product) => {
    setCart((currentCart) => {
        const existingItem = currentCart.find(
            (item) => item.ProductID === product.ProductID
        );

        if (existingItem) {
            return currentCart.map((item) =>
                item.ProductID === product.ProductID
                    ? { ...item, quantity: Math.min(item.quantity + 1, product.StockQuantity) }
                    : item
            );
        }

        if (product.StockQuantity <= 0) {
            return currentCart;
        }

        return [...currentCart, { ...product, quantity: 1 }];
    });
};

// Increase or decrease a cart item's quantity without exceeding available stock.
// Update product quantity; remove the item completely when it reaches zero.
const updateQuantity = (productId: number, change: number) => {
    setCart((currentCart) =>
        currentCart
            .map((item) => {
                if (item.ProductID !== productId) return item;

                const newQuantity = Math.max(
                    0,
                    Math.min(item.StockQuantity, item.quantity + change)
                );

                return { ...item, quantity: newQuantity };
            })
            .filter((item) => item.quantity > 0)
    );
};

// Remove the selected product completely from the shopping cart.
const removeFromCart = (productId: number) => {
    setCart((currentCart) =>
        currentCart.filter((item) => item.ProductID !== productId)
    );
};

// Ask for confirmation before removing all products from the shopping cart.
const clearCart = () => {
    if (window.confirm('Are you sure you want to empty your shopping cart?')) {
        setCart([]);
        setAddedProductId(null);
    }
};


// Send the shopping cart to Laravel for a simulated purchase.
const handleCheckout = async () => {
    if (cart.length === 0 || isCheckingOut) return;

    setIsCheckingOut(true);
    setCheckoutError('');

    try {
        // Read Laravel's CSRF cookie for a secure POST request.
        const csrfCookie = document.cookie
            .split('; ')
            .find((cookie) => cookie.startsWith('XSRF-TOKEN='));

        const csrfToken = csrfCookie
            ? decodeURIComponent(csrfCookie.split('=').slice(1).join('='))
            : '';

        const response = await fetch('/checkout', {
            method: 'POST',
            credentials: 'same-origin',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-XSRF-TOKEN': csrfToken,
            },
            body: JSON.stringify({
                items: cart.map((item) => ({
                    productId: item.ProductID,
                    quantity: item.quantity,
                })),
            }),
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.errors?.items?.[0] ??
                result.message ??
                'Checkout failed.'
            );
        }

        //

// Save the successful purchase receipt for the receipt page.
sessionStorage.setItem(
    'avisGreenBasketReceipt',
    JSON.stringify(result.receipt)
);

// Clear the shopping cart after successful checkout.
        setCart([]);
        setAddedProductId(null);

        // Navigate to the receipt page.
        window.location.href = '/receipt';
        
        //

        // Refresh stock quantities after the purchase.
        const productsResponse = await fetch('/products');
        if (productsResponse.ok) {
            const updatedProducts: Product[] = await productsResponse.json();
            setProducts(updatedProducts);
        }
    } catch (error) {
        setCheckoutError(
            error instanceof Error ? error.message : 'Checkout failed.'
        );
    } finally {
        setIsCheckingOut(false);
    }
};
  
    // begin of return

    return (
    <div className="min-h-screen bg-slate-100 p-8 text-slate-900">
        <div className="mx-auto max-w-5xl">
                {/* Return to the homepage to choose another category */}
                    <a
                        href="/home"
                        className="mb-6 inline-block font-medium text-green-700 hover:underline"
                    >
                        ← Back to Categories
                    </a>
            <h1 className="mb-2 text-3xl font-bold">
                    Avi's Green Basket — {categoryName}
             </h1>
            <p className="mb-6 text-slate-600">
                Product Inventory — {filteredProducts.length} products
            </p>

                {/* Display the selected category picture above the products table. */}
                    {categoryId && categoryImage && (
                        <div className="relative mb-6 overflow-hidden rounded-xl shadow-md">
                            <img
                                src={categoryImage}
                                alt={categoryName}
                                className="h-56 w-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/25"></div>
                            <div className="absolute bottom-4 left-6 text-white">
                                <h2 className="text-3xl font-bold">{categoryName}</h2>
                                <p className="text-sm">Browse products in this category</p>
                            </div>
                        </div>
                )}

            {/* Add search input */}
         <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="mb-4 w-full rounded-lg border border-slate-300 bg-white p-3 text-slate-900"
        />


            <div className="overflow-hidden rounded-xl bg-white shadow">
                <table className="w-full text-left">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="p-4">Product</th>
                            <th className="p-4">Price (€)</th>
                            <th className="p-4">Stock</th>
                            <th className="p-4">Action</th>
                        </tr>
                    </thead>
                   <tbody>
                        {filteredProducts.map((product) => (
                            <tr
                                key={product.ProductID}
                                className="border-b border-slate-200 hover:bg-slate-50"
                            >
                                <td className="p-4">{product.ProductName}</td>
                                <td className="p-4">€{product.SalePrice}</td>
                                <td className="p-4">{product.StockQuantity}</td>
                                    {/* Add the selected product to the shopping cart */}
                                <td className="p-4">
                                    <button
                                            type="button"
                                            className={`rounded-lg px-4 py-2 text-sm font-semibold text-white transition-colors ${
                                                addedProductId === product.ProductID
                                                    ? 'bg-green-600'
                                                    : 'bg-[#405b24] hover:bg-[#30451b]'
                                            }`}
                                            onClick={() => {
                                                addToCart(product);
                                                setAddedProductId(product.ProductID);
                                            }}
                                            disabled={product.StockQuantity <= 0}
                                        >
                                            {addedProductId === product.ProductID ? '✓ Added!' : 'Add to Cart'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Display the products currently selected in the shopping cart. */}
<div className="mt-8 rounded-xl bg-white p-6 shadow">
    <h2 className="mb-4 text-2xl font-bold">🛒 Shopping Cart</h2>
    {/* Clear the entire shopping cart after customer confirmation. */}
        {cart.length > 0 && (
            <button
                type="button"
                onClick={clearCart}
                className="mb-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
            >
                Clear Cart
            </button>
        )}

    {cart.length === 0 ? (
        <p className="text-slate-500">Your cart is empty.</p>
    ) : (
        <>
           {cart.map((item) => (
    <div key={item.ProductID} className="mb-3 flex items-center justify-between gap-4 border-b pb-3">
        <span>{item.ProductName}</span>

        <div className="flex items-center gap-3">
            <button
                type="button"
                onClick={() => updateQuantity(item.ProductID, -1)}
                
                className="rounded bg-slate-200 px-3 py-1 font-bold disabled:opacity-40">
                −
            </button>

            <span>{item.quantity}</span>

            <button
                type="button"
                onClick={() => updateQuantity(item.ProductID, 1)}
                disabled={item.quantity >= item.StockQuantity}
                className="rounded bg-slate-200 px-3 py-1 font-bold disabled:opacity-40">
                +
            </button>

            <span className="w-20 text-right font-medium">
                €{(Number(item.SalePrice) * item.quantity).toFixed(2)}
            </span>
        </div>
    </div>
))}

            <p className="mt-4 border-t pt-4 text-lg font-bold">
                Total: €
                {cart.reduce(
                    (total, item) => total + Number(item.SalePrice) * item.quantity,
                    0
                ).toFixed(2)}
            </p>

            {/* Display checkout errors to the customer. */}
            {checkoutError && (
                <p className="mt-4 text-sm text-red-600" role="alert">
                    {checkoutError}
                </p>
            )}

            {/* Complete the simulated purchase. */}
            <button
                type="button"
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="mt-4 rounded-lg bg-green-700 px-6 py-3 font-semibold text-white hover:bg-green-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isCheckingOut ? 'Processing...' : 'Complete Purchase'}
            </button>
            

        </>
    )}
</div>

        </div>
    </div>
);

    // end of return 
}