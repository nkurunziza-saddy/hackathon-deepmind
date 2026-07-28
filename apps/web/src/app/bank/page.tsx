"use client";

import { useState } from "react";
import { ServiceHeader1 } from "@hackathon-deepmind/ui/blocks/service-header1/service-header";
import { ServiceForm1 } from "@hackathon-deepmind/ui/blocks/service-form1/service-form";
import { Footer1 } from "@hackathon-deepmind/ui/blocks/footer1/footer";
import { PageNav } from "@/components/page-nav";
import { IkiraroWidget } from "@/components/ikiraro-widget";
import { SignTextButton } from "@/components/sign-text-button";
import { Badge } from "@hackathon-deepmind/ui/components/badge";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@hackathon-deepmind/ui/components/card";
import { Landmark, ShieldCheck, CreditCard, ArrowUpRight, ArrowDownLeft, AlertTriangle, CheckCircle2 } from "lucide-react";

const BANK_FIELDS = [
  { id: "recipient-name", label: "Recipient Account Name", placeholder: "e.g. Kigali Solar Tech Ltd", signText: "Enter full legal account name of transfer recipient." },
  { id: "account-number", label: "Recipient IBAN / Account Number", placeholder: "RW76 0001 2345 6789 0001", signText: "Enter 20 digit IBAN or bank account number." },
  { id: "amount", label: "Transfer Amount ($ USD)", placeholder: "500.00", type: "number", signText: "Specify dollar amount to transfer." },
  { id: "memo", label: "Payment Reference / Invoice Memo", placeholder: "Invoice #2026-04", signText: "Optional reference memo for recipient bank records." },
];

export default function BankPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageNav active="/bank" />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <ServiceHeader1
          title="Account Dashboard & Wire Transfers"
          description="Transfers and fee disclosures with sign language support."
        />

        {/* Account Balance Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="border bg-card p-3.5 shadow-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Checking Account</span>
              <CreditCard className="size-3.5 text-primary" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-lg font-bold font-mono text-foreground">$14,280.50</span>
              <span className="text-[11px] text-primary font-medium">Active</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Acct ****-8821</p>
          </Card>

          <Card className="border bg-card p-3.5 shadow-xs">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>High-Yield Savings</span>
              <ShieldCheck className="size-3.5 text-primary" />
            </div>
            <div className="mt-1.5 flex items-baseline gap-2">
              <span className="text-lg font-bold font-mono text-foreground">$10,570.00</span>
              <span className="text-[11px] text-primary font-medium">+4.2% APY</span>
            </div>
            <p className="text-[10px] text-muted-foreground mt-0.5">Acct ****-4019</p>
          </Card>

          <Card className="border bg-card p-3.5 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Sign Verification</span>
              <Badge variant="secondary" className="text-[10px]">Security</Badge>
            </div>
            <div className="mt-1.5">
              <SignTextButton
                text="Your total combined account balance is 24,850 dollars and 50 cents. Account status is secure."
                label="Sign Balance"
              />
            </div>
          </Card>
        </div>

        {submitted && (
          <Card className="border-primary/30 bg-primary/5 shadow-xs">
            <CardContent className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-xs text-foreground">Transfer Processed</h4>
                  <p className="text-[11px] text-muted-foreground">Ref: #TXN-9982-2026</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setSubmitted(false)}>
                New Transfer
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Transfer Console & Fraud Security Sidebar Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main Transfer Form (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            <ServiceForm1
              title="Secure Wire Transfer"
              description="Enter recipient details below."
              fields={BANK_FIELDS}
              submitText="Authorize Transfer"
              onSubmit={(e) => {
                e?.preventDefault();
                setSubmitted(true);
              }}
              renderSignButton={(text) => <SignTextButton text={text} label="Sign Field" />}
            />
          </div>

          {/* Security & Transaction Logs (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="border bg-card shadow-xs">
              <CardHeader className="pb-2 p-3.5">
                <CardTitle className="text-xs font-bold flex items-center gap-2 text-foreground">
                  <AlertTriangle className="size-3.5 text-primary" />
                  Fraud Advisory
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3.5 pt-0">
                <div className="typeset">
                  <p>
                    Never share your 6-digit OTP passcode with anyone over SMS or phone call.
                  </p>
                </div>
                <div className="pt-2">
                  <SignTextButton
                    text="Warning: Bank staff will never ask for your 6-digit OTP passcode. Do not share code with anyone."
                    label="Sign Advisory"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="border bg-card shadow-xs">
              <CardHeader className="pb-2 p-3.5">
                <CardTitle className="text-xs font-bold">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5 p-3.5 pt-0 text-xs">
                <div className="flex items-center justify-between border-b pb-2">
                  <div className="flex items-center gap-2">
                    <ArrowDownLeft className="size-3.5 text-primary" />
                    <div>
                      <span className="font-semibold block text-foreground text-xs">Direct Deposit</span>
                      <span className="text-[10px] text-muted-foreground">Jul 27, 2026</span>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-primary text-xs">+$3,200.00</span>
                </div>

                <div className="flex items-center justify-between border-b pb-2">
                  <div className="flex items-center gap-2">
                    <ArrowUpRight className="size-3.5 text-muted-foreground" />
                    <div>
                      <span className="font-semibold block text-foreground text-xs">Utility Bill</span>
                      <span className="text-[10px] text-muted-foreground">Jul 25, 2026</span>
                    </div>
                  </div>
                  <span className="font-mono font-semibold text-foreground text-xs">-$120.40</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer1 />
      <IkiraroWidget />
    </div>
  );
}
