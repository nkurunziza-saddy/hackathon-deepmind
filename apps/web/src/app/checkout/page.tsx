"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ChevronDownIcon,
  RotateCcwIcon,
  SearchIcon,
  ShoppingBag,
  ShoppingCart,
  Plus,
  Minus,
  CheckCircle2,
  SlidersHorizontalIcon,
} from "lucide-react";

import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Checkbox } from "@hackathon-deepmind/ui/components/checkbox";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@hackathon-deepmind/ui/components/collapsible";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@hackathon-deepmind/ui/components/input-group";
import { Label } from "@hackathon-deepmind/ui/components/label";
import { Slider } from "@hackathon-deepmind/ui/components/slider";
import { Switch } from "@hackathon-deepmind/ui/components/switch";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@hackathon-deepmind/ui/components/card";
import { Separator } from "@hackathon-deepmind/ui/components/separator";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@hackathon-deepmind/ui/components/sheet";
import { ServiceHeader1 } from "@hackathon-deepmind/ui/blocks/service-header1/service-header";
import { Footer1 } from "@hackathon-deepmind/ui/blocks/footer1/footer";

import { PageNav } from "@/components/page-nav";
import { IkiraroWidget } from "@/components/ikiraro-widget";
import { SignTextButton } from "@/components/sign-text-button";

type CategoryVal = "apparel" | "drinkware" | "stationery" | "hardware" | "home" | "games";
type ColorVal = "bone" | "moss" | "dune" | "night" | "rust" | "sky";

const CATEGORIES: { value: CategoryVal; label: string }[] = [
  { value: "apparel", label: "Apparel" },
  { value: "drinkware", label: "Drinkware" },
  { value: "stationery", label: "Stationery" },
  { value: "hardware", label: "Hardware" },
  { value: "home", label: "Home & garden" },
  { value: "games", label: "Games" },
];

const COLORS: { value: ColorVal; label: string; color: string }[] = [
  { value: "bone", label: "Bone", color: "bg-muted" },
  { value: "moss", label: "Moss", color: "bg-primary/20" },
  { value: "dune", label: "Dune", color: "bg-accent" },
  { value: "night", label: "Night", color: "bg-foreground" },
  { value: "rust", label: "Rust", color: "bg-primary/40" },
  { value: "sky", label: "Sky", color: "bg-primary/60" },
];

const RATINGS = [
  { value: "5", label: "5 stars", min: 5 },
  { value: "4+", label: "4 & up", min: 4 },
  { value: "3+", label: "3 & up", min: 3 },
];

export interface Product {
  id: string;
  name: string;
  category: CategoryVal;
  price: number;
  colors: ColorVal[];
  rating: number;
  inStock: boolean;
  onSale: boolean;
  freeShipping: boolean;
  newArrival: boolean;
  description: string;
}

const PRODUCTS: Product[] = [
  { id: "p01", name: "Specimen Tee", category: "apparel", price: 38, colors: ["bone", "night"], rating: 4.6, inStock: true, onSale: true, freeShipping: true, newArrival: false, description: "100% organic heavy cotton jersey tee with relaxed tailored fit." },
  { id: "p02", name: "Lab Hoodie", category: "apparel", price: 92, colors: ["moss", "night"], rating: 4.8, inStock: true, onSale: false, freeShipping: true, newArrival: true, description: "Double-fleece heavyweight pullover hoodie with reinforced stitching." },
  { id: "p03", name: "Field Cap", category: "apparel", price: 26, colors: ["dune", "rust"], rating: 4.4, inStock: true, onSale: false, freeShipping: false, newArrival: false, description: "Unstructured 6-panel canvas cap with adjustable brass buckle." },
  { id: "p04", name: "Type Cardigan", category: "apparel", price: 142, colors: ["bone"], rating: 4.9, inStock: false, onSale: false, freeShipping: true, newArrival: true, description: "Merino wool knit buttoned cardigan with ribbed cuffs." },
  { id: "p05", name: "Ceramic Mug", category: "drinkware", price: 22, colors: ["bone", "night"], rating: 4.7, inStock: true, onSale: false, freeShipping: false, newArrival: false, description: "Hand-thrown matte stoneware mug, 350ml capacity." },
  { id: "p06", name: "Vacuum Flask", category: "drinkware", price: 36, colors: ["sky", "night"], rating: 4.5, inStock: true, onSale: true, freeShipping: true, newArrival: false, description: "Double-wall insulated stainless thermal bottle, 24hr cold retention." },
  { id: "p07", name: "Espresso Cup", category: "drinkware", price: 14, colors: ["bone"], rating: 4.2, inStock: true, onSale: false, freeShipping: false, newArrival: true, description: "Minimalist porcelain demitasse cup with saucer." },
  { id: "p08", name: "Field Notes Vol.4", category: "stationery", price: 14, colors: ["dune"], rating: 4.9, inStock: true, onSale: false, freeShipping: true, newArrival: true, description: "3-pack memo books with dot-graph 70gsm acid-free paper." },
  { id: "p09", name: "Brass Pen", category: "stationery", price: 48, colors: ["dune", "rust"], rating: 4.7, inStock: false, onSale: false, freeShipping: true, newArrival: false, description: "Solid machined brass twist ballpoint pen with Schmidt refill." },
  { id: "p10", name: "Specimen Notebook", category: "stationery", price: 22, colors: ["bone", "moss"], rating: 4.4, inStock: true, onSale: true, freeShipping: false, newArrival: false, description: "Hardcover linen notebook with lay-flat thread binding." },
  { id: "p11", name: "Mech Keyboard", category: "hardware", price: 168, colors: ["night"], rating: 4.8, inStock: true, onSale: false, freeShipping: true, newArrival: true, description: "Custom 75% hot-swappable wireless mechanical keyboard with silent switches." },
  { id: "p12", name: "Trackball", category: "hardware", price: 88, colors: ["bone", "night"], rating: 4.3, inStock: true, onSale: false, freeShipping: true, newArrival: false, description: "Ergonomic wireless precision trackball mouse with programmable keys." },
  { id: "p13", name: "USB-C Hub", category: "hardware", price: 56, colors: ["night"], rating: 4.6, inStock: true, onSale: true, freeShipping: false, newArrival: false, description: "7-in-1 aluminum USB-C hub with 4K HDMI, 100W PD, and SD reader." },
  { id: "p14", name: "Laser Pointer", category: "hardware", price: 32, colors: ["sky"], rating: 3.9, inStock: false, onSale: false, freeShipping: false, newArrival: false, description: "Rechargeable green beam wireless presentation remote." },
  { id: "p15", name: "Linen Throw", category: "home", price: 78, colors: ["bone", "moss"], rating: 4.7, inStock: true, onSale: false, freeShipping: true, newArrival: true, description: "100% stonewashed French flax linen woven throw blanket." },
  { id: "p16", name: "Ceramic Planter", category: "home", price: 28, colors: ["bone", "rust"], rating: 4.5, inStock: true, onSale: true, freeShipping: false, newArrival: false, description: "Drainage ceramic plant pot with matching saucer base." },
  { id: "p17", name: "Brass Candlestick", category: "home", price: 52, colors: ["dune"], rating: 4.6, inStock: true, onSale: false, freeShipping: true, newArrival: false, description: "Hand-polished solid brass tapered candle holder." },
  { id: "p18", name: "Wool Blanket", category: "home", price: 124, colors: ["moss", "rust"], rating: 4.8, inStock: false, onSale: false, freeShipping: true, newArrival: true, description: "Pure virgin wool tartan throw made with traditional looming." },
  { id: "p19", name: "Chess Set", category: "games", price: 88, colors: ["bone", "night"], rating: 4.7, inStock: true, onSale: false, freeShipping: true, newArrival: false, description: "Handcrafted wooden chess board with weighted felt-bottom pieces." },
  { id: "p20", name: "Card Deck", category: "games", price: 12, colors: ["sky"], rating: 4.4, inStock: true, onSale: true, freeShipping: false, newArrival: false, description: "Premium linen-finish playing cards with custom typography." },
  { id: "p21", name: "Field Towel", category: "apparel", price: 18, colors: ["bone", "sky"], rating: 4.1, inStock: true, onSale: false, freeShipping: false, newArrival: true, description: "Quick-drying waffle weave cotton hand towel." },
  { id: "p22", name: "Brass Compass", category: "hardware", price: 64, colors: ["dune"], rating: 4.6, inStock: true, onSale: false, freeShipping: true, newArrival: false, description: "Vintage liquid-filled pocket compass in antiqued brass casing." },
  { id: "p23", name: "Type Print", category: "home", price: 42, colors: ["bone"], rating: 4.5, inStock: true, onSale: false, freeShipping: false, newArrival: true, description: "Archival giclée typographic art print on 300gsm cotton paper." },
  { id: "p24", name: "Domino Set", category: "games", price: 24, colors: ["dune", "moss"], rating: 4.2, inStock: true, onSale: false, freeShipping: false, newArrival: false, description: "Double-six tournament dominoes with brass spinners in wooden box." },
];

interface FilterState {
  categories: CategoryVal[];
  priceRange: [number, number];
  colors: ColorVal[];
  ratingMin: number;
  inStock: boolean;
  onSale: boolean;
  freeShipping: boolean;
  newArrival: boolean;
  search: string;
}

const INITIAL_STATE: FilterState = {
  categories: [],
  priceRange: [0, 200],
  colors: [],
  ratingMin: 0,
  inStock: false,
  onSale: false,
  freeShipping: false,
  newArrival: false,
  search: "",
};

export interface CartItem {
  product: Product;
  quantity: number;
}

export default function CommerceStorePage() {
  const [filterState, setFilterState] = useState<FilterState>(INITIAL_STATE);
  const [cart, setCart] = useState<CartItem[]>([
    { product: PRODUCTS[0]!, quantity: 1 },
    { product: PRODUCTS[5]!, quantity: 1 },
  ]);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  useEffect(() => {
    function handleAddCartEvent(e: Event) {
      const detail = (e as CustomEvent<{ productId?: string }>).detail;
      if (!detail?.productId) return;
      const targetProduct = PRODUCTS.find((p) => p.id === detail.productId) || PRODUCTS[0]!;
      addToCart(targetProduct);
    }

    window.addEventListener("ikiraro:add-cart", handleAddCartEvent);
    return () => window.removeEventListener("ikiraro:add-cart", handleAddCartEvent);
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (filterState.categories.length && !filterState.categories.includes(p.category))
        return false;
      if (p.price < filterState.priceRange[0] || p.price > filterState.priceRange[1])
        return false;
      if (filterState.colors.length && !p.colors.some((c) => filterState.colors.includes(c)))
        return false;
      if (filterState.ratingMin > 0 && p.rating < filterState.ratingMin) return false;
      if (filterState.inStock && !p.inStock) return false;
      if (filterState.onSale && !p.onSale) return false;
      if (filterState.freeShipping && !p.freeShipping) return false;
      if (filterState.newArrival && !p.newArrival) return false;
      if (
        filterState.search.trim() !== "" &&
        !p.name.toLowerCase().includes(filterState.search.trim().toLowerCase()) &&
        !p.description.toLowerCase().includes(filterState.search.trim().toLowerCase())
      ) {
        return false;
      }
      return true;
    });
  }, [filterState]);

  const activeFilterCount =
    filterState.categories.length +
    filterState.colors.length +
    (filterState.ratingMin > 0 ? 1 : 0) +
    (filterState.priceRange[0] !== 0 || filterState.priceRange[1] !== 200 ? 1 : 0) +
    (filterState.inStock ? 1 : 0) +
    (filterState.onSale ? 1 : 0) +
    (filterState.freeShipping ? 1 : 0) +
    (filterState.newArrival ? 1 : 0);

  const resetFilters = () => setFilterState(INITIAL_STATE);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal > 50 || subtotal === 0 ? 0 : 4;
  const grandTotal = subtotal + shippingFee;

  const cartASLSummary = `Cart contents: ${cart
    .map((i) => `${i.quantity} ${i.product.name}`)
    .join(", ")}. Subtotal is $${subtotal}. ${
    shippingFee === 0 ? "Free shipping applies." : `Shipping fee is $${shippingFee}.`
  } Grand total is $${grandTotal}.`;

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageNav active="/checkout" />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <ServiceHeader1
          title="Catalog & Accessible Checkout"
          description="Browse products with real-time filters and sign language specs."
        >
          <CartSheet
            cart={cart}
            totalCartCount={totalCartCount}
            subtotal={subtotal}
            shippingFee={shippingFee}
            grandTotal={grandTotal}
            cartASLSummary={cartASLSummary}
            onUpdateQuantity={updateQuantity}
            onPlaceOrder={() => setIsOrderPlaced(true)}
          />
        </ServiceHeader1>

        {/* Order Confirmation Notification */}
        {isOrderPlaced && (
          <Card className="border-primary/30 bg-primary/5 shadow-xs">
            <CardContent className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-xs text-foreground">Order Confirmed</h4>
                  <p className="text-[11px] text-muted-foreground">Demo purchase processed.</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setIsOrderPlaced(false)}>
                Dismiss
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Catalog & Sidebar Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
          {/* Filter Sidebar */}
          <aside className="lg:sticky lg:top-20 lg:h-[calc(100vh-6rem)]">
            <div className="flex h-full flex-col rounded-xl border bg-card shadow-xs">
              <header className="flex items-center justify-between border-b px-3.5 py-2.5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontalIcon className="size-3.5 text-primary" />
                  <h2 className="font-semibold text-xs">Filters</h2>
                  {activeFilterCount > 0 && (
                    <Badge variant="secondary" className="font-mono text-[10px] px-1.5 py-0">
                      {activeFilterCount}
                    </Badge>
                  )}
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs h-7 text-muted-foreground"
                  onClick={resetFilters}
                  disabled={activeFilterCount === 0}
                >
                  <RotateCcwIcon className="size-3 mr-1" />
                  Reset
                </Button>
              </header>

              <div className="flex-1 overflow-y-auto p-3.5 space-y-3">
                <div>
                  <InputGroup>
                    <InputGroupAddon>
                      <SearchIcon className="size-3.5 text-muted-foreground" />
                    </InputGroupAddon>
                    <InputGroupInput
                      placeholder="Search..."
                      className="h-8 text-xs bg-background"
                      value={filterState.search}
                      onChange={(e) =>
                        setFilterState((s) => ({ ...s, search: e.target.value }))
                      }
                    />
                  </InputGroup>
                </div>

                <Collapsible defaultOpen className="border-b pb-2.5">
                  <CollapsibleTrigger className="flex w-full items-center justify-between font-medium text-xs">
                    <span>Category</span>
                    <ChevronDownIcon className="size-3 text-muted-foreground" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2 space-y-1.5">
                    {CATEGORIES.map((c) => {
                      const isChecked = filterState.categories.includes(c.value);
                      return (
                        <Label key={c.value} className="flex cursor-pointer items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <Checkbox
                              checked={isChecked}
                              onCheckedChange={(checked) => {
                                setFilterState((s) => ({
                                  ...s,
                                  categories: checked
                                    ? [...s.categories, c.value]
                                    : s.categories.filter((cat) => cat !== c.value),
                                }));
                              }}
                            />
                            <span>{c.label}</span>
                          </div>
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {PRODUCTS.filter((p) => p.category === c.value).length}
                          </span>
                        </Label>
                      );
                    })}
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible defaultOpen className="border-b pb-2.5">
                  <CollapsibleTrigger className="flex w-full items-center justify-between font-medium text-xs">
                    <span>Price Range</span>
                    <ChevronDownIcon className="size-3 text-muted-foreground" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2 space-y-2">
                    <Slider
                      value={filterState.priceRange}
                      min={0}
                      max={200}
                      step={2}
                      onValueChange={(val) => {
                        const arr = val as number[];
                        setFilterState((s) => ({
                          ...s,
                          priceRange: [arr[0] ?? 0, arr[1] ?? 200],
                        }));
                      }}
                    />
                    <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                      <span className="font-mono text-foreground font-semibold">
                        ${filterState.priceRange[0]} – ${filterState.priceRange[1]}
                      </span>
                      <span>$0 – $200</span>
                    </div>
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible defaultOpen className="border-b pb-2.5">
                  <CollapsibleTrigger className="flex w-full items-center justify-between font-medium text-xs">
                    <span>Colors</span>
                    <ChevronDownIcon className="size-3 text-muted-foreground" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2 grid grid-cols-2 gap-1">
                    {COLORS.map((c) => {
                      const isChecked = filterState.colors.includes(c.value);
                      return (
                        <button
                          key={c.value}
                          type="button"
                          onClick={() => {
                            setFilterState((s) => ({
                              ...s,
                              colors: isChecked
                                ? s.colors.filter((col) => col !== c.value)
                                : [...s.colors, c.value],
                            }));
                          }}
                          className={`flex items-center gap-1.5 rounded-md border p-1 text-[11px] transition-colors ${
                            isChecked ? "border-primary bg-primary/10 font-semibold" : "hover:bg-muted/50"
                          }`}
                        >
                          <span className={`size-2.5 rounded-full border ${c.color}`} />
                          <span className="truncate">{c.label}</span>
                        </button>
                      );
                    })}
                  </CollapsibleContent>
                </Collapsible>

                <Collapsible defaultOpen className="border-b pb-2.5">
                  <CollapsibleTrigger className="flex w-full items-center justify-between font-medium text-xs">
                    <span>Rating</span>
                    <ChevronDownIcon className="size-3 text-muted-foreground" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="pt-2 space-y-1.5">
                    {RATINGS.map((r) => (
                      <Label key={r.value} className="flex cursor-pointer items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            checked={filterState.ratingMin === r.min}
                            onCheckedChange={(checked) => {
                              setFilterState((s) => ({
                                ...s,
                                ratingMin: checked ? r.min : 0,
                              }));
                            }}
                          />
                          <span>{r.label}</span>
                        </div>
                      </Label>
                    ))}
                  </CollapsibleContent>
                </Collapsible>

                <div className="space-y-2 pt-1">
                  <span className="font-semibold text-xs text-foreground block">Options</span>
                  <div className="space-y-1.5">
                    <Label className="flex cursor-pointer items-center justify-between text-xs">
                      <span>In stock</span>
                      <Switch
                        checked={filterState.inStock}
                        onCheckedChange={(v) => setFilterState((s) => ({ ...s, inStock: Boolean(v) }))}
                      />
                    </Label>
                    <Label className="flex cursor-pointer items-center justify-between text-xs">
                      <span>On sale</span>
                      <Switch
                        checked={filterState.onSale}
                        onCheckedChange={(v) => setFilterState((s) => ({ ...s, onSale: Boolean(v) }))}
                      />
                    </Label>
                    <Label className="flex cursor-pointer items-center justify-between text-xs">
                      <span>Free shipping</span>
                      <Switch
                        checked={filterState.freeShipping}
                        onCheckedChange={(v) => setFilterState((s) => ({ ...s, freeShipping: Boolean(v) }))}
                      />
                    </Label>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <section className="space-y-3">
            <div className="flex items-center justify-between border-b pb-2.5">
              <div>
                <h2 className="font-bold text-sm tracking-tight text-foreground">
                  Products ({filteredProducts.length})
                </h2>
              </div>

              {activeFilterCount > 0 && (
                <Button size="sm" variant="outline" onClick={resetFilters} className="text-xs h-7">
                  Clear filters
                </Button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-xl border border-dashed bg-card p-8 text-center space-y-2">
                <p className="text-xs text-muted-foreground">No products match your selected filters.</p>
                <Button size="sm" variant="outline" onClick={resetFilters} className="text-xs h-8">
                  Reset Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => addToCart(product)}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Footer1 />
      <IkiraroWidget />
    </div>
  );
}

function ProductCard({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: () => void;
}) {
  const colorMeta = product.colors
    .map((c) => COLORS.find((m) => m.value === c))
    .filter(Boolean) as { value: ColorVal; label: string; color: string }[];

  const aslPhrase = `${product.name}. ${product.description}. Price is ${product.price} dollars.`;

  return (
    <Card className="group relative flex flex-col justify-between overflow-hidden border bg-card transition-all hover:border-primary/50">
      <div>
        <div className="relative h-24 w-full overflow-hidden rounded-t-xl bg-muted/30 p-2.5 border-b flex items-center justify-between">
          <div className="flex flex-wrap gap-1">
            {product.onSale && (
              <Badge variant="destructive" className="font-mono text-[10px]">
                SALE
              </Badge>
            )}
            {product.newArrival && (
              <Badge variant="outline" className="font-mono text-[10px]">
                NEW
              </Badge>
            )}
          </div>

          <div className="bg-background/90 px-2 py-0.5 rounded text-xs font-mono font-bold border">
            ${product.price}
          </div>
        </div>

        <CardHeader className="p-3 pb-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-semibold text-primary tracking-wider">{product.category}</span>
            <span className="text-[11px] text-muted-foreground font-mono">{product.rating.toFixed(1)}</span>
          </div>
          <CardTitle className="text-sm font-bold text-foreground group-hover:text-primary transition-colors mt-0.5">
            {product.name}
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed line-clamp-2 mt-0.5">
            {product.description}
          </CardDescription>
        </CardHeader>
      </div>

      <div className="p-3 pt-1 space-y-2">
        <div className="flex items-center justify-between border-t pt-2 text-xs">
          <div className="flex items-center gap-1">
            {colorMeta.map((c) => (
              <span
                key={c.value}
                className={`size-2.5 rounded-full border ${c.color}`}
                title={c.label}
              />
            ))}
          </div>

          {product.inStock ? (
            <span className="text-[10px] text-primary font-medium">In Stock</span>
          ) : (
            <span className="text-[10px] text-destructive font-medium">Out of Stock</span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="shrink-0">
            <SignTextButton text={aslPhrase} label="Sign Specs" />
          </div>

          <Button
            size="sm"
            disabled={!product.inStock}
            onClick={onAddToCart}
            className="flex-1 text-xs font-semibold h-8"
          >
            <ShoppingCart className="size-3 mr-1" />
            Add
          </Button>
        </div>
      </div>
    </Card>
  );
}

function CartSheet({
  cart,
  totalCartCount,
  subtotal,
  shippingFee,
  grandTotal,
  cartASLSummary,
  onUpdateQuantity,
  onPlaceOrder,
}: {
  cart: CartItem[];
  totalCartCount: number;
  subtotal: number;
  shippingFee: number;
  grandTotal: number;
  cartASLSummary: string;
  onUpdateQuantity: (id: string, delta: number) => void;
  onPlaceOrder: () => void;
}) {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button size="sm" className="relative shadow-xs text-xs h-9" />
        }
      >
        <ShoppingCart className="size-3.5 mr-1.5" />
        <span>Cart</span>
        {totalCartCount > 0 && (
          <Badge variant="secondary" className="ml-1.5 font-mono text-[10px] px-1.5 py-0">
            {totalCartCount}
          </Badge>
        )}
      </SheetTrigger>

      <SheetContent className="w-full sm:max-w-md flex flex-col justify-between">
        <div>
          <SheetHeader className="border-b pb-3">
            <SheetTitle className="flex items-center gap-2 text-base">
              <ShoppingCart className="size-4 text-primary" />
              Cart Review
            </SheetTitle>
          </SheetHeader>

          <div className="mt-3 space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {cart.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground text-xs">
                Your cart is empty.
              </div>
            ) : (
              cart.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-2 rounded-lg border bg-card p-2.5">
                  <div>
                    <h4 className="font-semibold text-xs text-foreground">{product.name}</h4>
                    <p className="text-[11px] text-muted-foreground">${product.price} each</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="outline"
                      className="size-7 p-0"
                      onClick={() => onUpdateQuantity(product.id, -1)}
                    >
                      <Minus className="size-3" />
                    </Button>
                    <span className="font-mono text-xs font-bold w-4 text-center">{quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      className="size-7 p-0"
                      onClick={() => onUpdateQuantity(product.id, 1)}
                    >
                      <Plus className="size-3" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {cart.length > 0 && (
          <div className="border-t pt-3 space-y-3">
            <div className="space-y-1.5 text-xs text-muted-foreground">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono font-medium text-foreground">${subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-mono font-medium text-foreground">
                  {shippingFee === 0 ? "FREE" : `$${shippingFee}`}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between text-xs font-bold text-foreground">
                <span>Grand Total</span>
                <span className="font-mono text-primary">${grandTotal}</span>
              </div>
            </div>

            <div className="pt-1">
              <SignTextButton text={cartASLSummary} label="Sign Order" />
            </div>

            <Button size="sm" className="w-full text-xs font-bold h-9" onClick={onPlaceOrder}>
              Complete Checkout
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
