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
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@hackathon-deepmind/ui/components/card";
import { Building2, FileText, CheckCircle2, Clock, UserCheck } from "lucide-react";

const GOV_SERVICES = [
  { id: "id-renew", label: "National ID Renewal", est: "3 mins", badge: "Popular" },
  { id: "passport", label: "Passport Application", est: "5 mins", badge: "Priority" },
  { id: "land", label: "Land Certificate Request", est: "4 mins", badge: "Standard" },
  { id: "tax", label: "Tax Identification Clearance", est: "2 mins", badge: "Fast" },
];

const GOV_FIELDS = [
  { id: "full-name", label: "Full Citizen Name", placeholder: "e.g. Jean-Luc Nkurunziza", signText: "Please enter your full legal citizen name as shown on official documents." },
  { id: "nin", label: "National ID Number (16 Digits)", placeholder: "1 1990 8 0012345 0 12", signText: "Enter your 16 digit national identification number." },
  { id: "district", label: "Province & District Residence", placeholder: "e.g. Kigali City, Gasabo District", signText: "Select your current province and residential district." },
  { id: "phone", label: "Mobile Phone Number for SMS Confirmation", placeholder: "+250 788 123 456", signText: "Provide mobile phone number to receive digital confirmation code." },
];

export default function GovPage() {
  const [activeService, setActiveService] = useState("id-renew");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageNav active="/gov" />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <ServiceHeader1
          title="National ID & Civil Documents"
          description="Submit official applications with embedded sign language field translation."
        />

        {submitted && (
          <Card className="border-primary/30 bg-primary/5 shadow-xs">
            <CardContent className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-xs text-foreground">Application Submitted</h4>
                  <p className="text-[11px] text-muted-foreground">Tracking ID: #GOV-2026-8891</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setSubmitted(false)}>
                Reset
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Directory & Guidelines */}
          <div className="lg:col-span-4 space-y-4">
            <Card className="border bg-card shadow-xs">
              <CardHeader className="pb-2 p-3.5">
                <CardTitle className="text-xs font-bold flex items-center justify-between">
                  <span>Services</span>
                  <FileText className="size-3.5 text-primary" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 p-3.5 pt-0">
                {GOV_SERVICES.map((s) => {
                  const isActive = activeService === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setActiveService(s.id)}
                      className={`w-full flex items-center justify-between p-2 rounded-lg border text-left transition-all ${
                        isActive
                          ? "border-primary bg-primary/10 font-semibold shadow-xs"
                          : "hover:bg-muted/50 border-transparent"
                      }`}
                    >
                      <div>
                        <span className="text-xs block text-foreground">{s.label}</span>
                        <span className="text-[10px] text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Clock className="size-3" /> Est. {s.est}
                        </span>
                      </div>
                      <Badge variant={isActive ? "default" : "secondary"} className="text-[10px]">
                        {s.badge}
                      </Badge>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="border bg-card shadow-xs">
              <CardHeader className="pb-2 p-3.5">
                <CardTitle className="text-xs font-bold flex items-center gap-2">
                  <UserCheck className="size-3.5 text-primary" />
                  Verification Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="p-3.5 pt-0">
                <div className="typeset">
                  <p>
                    Required documents: Recent passport photo and previous ID card or birth certificate.
                  </p>
                </div>
                <div className="pt-2">
                  <SignTextButton
                    text="To apply for National ID renewal, prepare a recent passport photo and your old ID card."
                    label="Sign Requirements"
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Active Service Form */}
          <div className="lg:col-span-8 space-y-4">
            <ServiceForm1
              title="Citizen Identity Renewal Application"
              description="Complete the fields below."
              fields={GOV_FIELDS}
              submitText="Submit Application"
              onSubmit={(e) => {
                e?.preventDefault();
                setSubmitted(true);
              }}
              renderSignButton={(text) => <SignTextButton text={text} label="Sign Field" />}
            />
          </div>
        </div>
      </main>

      <Footer1 />
      <IkiraroWidget />
    </div>
  );
}
