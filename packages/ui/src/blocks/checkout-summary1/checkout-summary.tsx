"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@hackathon-deepmind/ui/components/card";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Separator } from "@hackathon-deepmind/ui/components/separator";
import { CreditCard, PackageCheck, Truck, ShieldCheck } from "lucide-react";

export interface CheckoutSummary1Props {
  productTitle: string;
  productDescription: string;
  productPrice: string;
  shippingPrice: string;
  totalPrice: string;
  renderSignButton?: (text: string, label?: string) => React.ReactNode;
  onPlaceOrder?: () => void;
}

export function CheckoutSummary1({
  productTitle = "Solar Study Lamp",
  productDescription = "Portable LED lamp with USB charging, power bank output, and three light modes.",
  productPrice = "$28.00",
  shippingPrice = "$4.00",
  totalPrice = "$32.00",
  renderSignButton,
  onPlaceOrder,
}: CheckoutSummary1Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="space-y-6 lg:col-span-7">
        <Card className="border shadow-xs">
          <CardHeader className="border-b bg-muted/20 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <PackageCheck className="size-5 text-primary" />
              Order Item
            </CardTitle>
            <CardDescription className="text-xs">Review product details before payment.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-5 sm:grid-cols-[140px_1fr] items-center">
              <div className="flex aspect-square items-center justify-center rounded-xl border bg-gradient-to-br from-primary/10 via-muted to-primary/5 p-4 text-center">
                <PackageCheck className="size-12 text-primary/80" />
              </div>
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{productTitle}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                    {productDescription}
                  </p>
                </div>
                <div className="text-2xl font-bold text-foreground">{productPrice}</div>
                {renderSignButton && (
                  <div className="pt-1">
                    {renderSignButton(
                      `${productTitle}. ${productDescription}. Price is ${productPrice}`,
                      "Sign product specs"
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border shadow-xs">
          <CardHeader className="border-b bg-muted/20 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <Truck className="size-5 text-primary" />
              Delivery & Shipping
            </CardTitle>
            <CardDescription className="text-xs">Estimated delivery in 2-4 business days.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4 text-sm">
            <div className="rounded-lg border bg-muted/30 p-4 space-y-1">
              <div className="font-medium text-foreground">Standard Ground Delivery</div>
              <p className="text-xs text-muted-foreground">Deliver to: KG 11 Avenue, Kigali, Rwanda</p>
            </div>
            {renderSignButton && (
              <div>
                {renderSignButton(
                  "Standard ground delivery arrives in two to four business days to KG 11 Avenue Kigali",
                  "Sign shipping terms"
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-5">
        <Card className="border shadow-md sticky top-20">
          <CardHeader className="border-b bg-muted/20 pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <CreditCard className="size-5 text-primary" />
              Order Summary
            </CardTitle>
            <CardDescription className="text-xs">Demo order calculation.</CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span className="font-medium text-foreground">{productPrice}</span>
              </div>
              <div className="flex items-center justify-between text-muted-foreground">
                <span>Shipping fee</span>
                <span className="font-medium text-foreground">{shippingPrice}</span>
              </div>
              <Separator className="my-3" />
              <div className="flex items-center justify-between text-base font-bold text-foreground">
                <span>Total Amount</span>
                <span className="text-xl text-primary">{totalPrice}</span>
              </div>
            </div>

            <div className="rounded-lg border bg-muted/40 p-3 text-xs text-muted-foreground flex items-center gap-2">
              <ShieldCheck className="size-4 shrink-0 text-primary" />
              <span>Simulated demo checkout. No real payment required.</span>
            </div>

            {renderSignButton && (
              <div className="pt-2">
                {renderSignButton(
                  `Your total order amount is ${totalPrice} including ${shippingPrice} shipping fee`,
                  "Sign total sum"
                )}
              </div>
            )}
          </CardContent>
          <CardFooter className="border-t bg-muted/10 py-4">
            <Button size="lg" className="w-full shadow-xs" onClick={onPlaceOrder}>
              Complete Demo Order
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
