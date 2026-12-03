export default function Home() {
    return (
        <div className="min-h-screen bg-[#f7f8f2] text-[#263b20]">
            {/* Header */}
            <header className="bg-white px-8 py-5 shadow-sm">
                <h1 className="text-3xl font-bold">
                    🌿 Avi's Green Basket
                </h1>
                <p className="text-sm italic text-[#667b51]">
                    Inspired by Paderborn's countryside
                </p>
            </header>

            {/* Navigation */}
            <nav className="bg-[#405b24] px-8 py-4 text-white">
                <a href="/home" className="mr-8 font-semibold">
                    Home
                </a>
                <a href="/shop" className="font-semibold">
                    Products
                </a>
            </nav>

            {/* Welcome section */}
            <main className="mx-auto max-w-6xl px-8 py-16">
                <div
                    className="rounded-2xl bg-cover bg-center p-12 shadow-lg"
                    style={{
                        backgroundImage: "linear-gradient(to right, rgba(247,248,242,0.96), rgba(247,248,242,0.75), transparent), url('/images/hero.png')"
                    }}
                >
                    <h2 className="mb-4 text-4xl font-bold">
                        Welcome to Avi's Green Basket!
                    </h2>
                    <p className="mb-8 max-w-xl text-lg">
                        Discover everyday groceries inspired by
                        the beautiful countryside around Paderborn.
                    </p>
                    <a
                        href="/shop"
                        className="inline-block rounded-lg bg-[#405b24] px-6 py-3 font-semibold text-white hover:bg-[#30451b]"
                    >
                        Browse Products →
                    </a>
                </div>
                {/* Shop by category */}
                   <section className="mt-12">
                        <h2 className="mb-6 text-center text-3xl font-bold">
                            🌿 Explore Our Categories
                        </h2>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {[
                                { id: 1, name: 'Dairy & Eggs', image: 'EggAndDairy.png' },
                                { id: 2, name: 'Bakery', image: 'Bakery.png' },
                                { id: 3, name: 'Beverages', image: 'Beverages.png' },
                                { id: 4, name: 'Snacks', image: 'Snacks.png' },
                                { id: 5, name: 'Meat & Poultry', image: 'MeatAndPoultry.png' },
                                { id: 6, name: 'Fruits & Vegetables', image: 'FruitsAndVegetables.png' },
                                { id: 7, name: 'Frozen Foods', image: 'FrozenFoods.png' },
                                { id: 8, name: 'Personal Care', image: 'PersonalCare.png' },
                                { id: 9, name: 'Household', image: 'Household.png' },
                                { id: 10, name: 'Pantry & Groceries', image: 'PantryAndGroceries.png' },
                            ].map((category) => (
                                <a
                                    key={category.id}
                                    href={`/shop?category=${category.id}`}
                                    className="overflow-hidden rounded-xl bg-white shadow-sm transition hover:shadow-lg"
                                >
                                    <img
                                        src={`/images/${category.image}`}
                                        alt={category.name}
                                        className="h-40 w-full object-cover"
                                    />
                                    <div className="flex items-center justify-between p-4">
                                        <span className="font-semibold">{category.name}</span>
                                        <span>→</span>
                                    </div>
                                </a>
                            ))}
                        </div>
             </section>

            </main>
        </div>
    );
}