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
import { Card, CardContent } from "@hackathon-deepmind/ui/components/card";
import { Stethoscope, Video, CheckCircle2 } from "lucide-react";

const CLINIC_FIELDS = [
  { id: "patient-name", label: "Patient Full Name", placeholder: "e.g. Marie-Claire Uwase", signText: "Please enter your full patient name." },
  { id: "symptoms", label: "Primary Symptoms", placeholder: "e.g. Fever, cough for 3 days", signText: "Describe primary symptoms and reason for requesting consultation." },
  { id: "allergies", label: "Medical Allergies", placeholder: "e.g. Penicillin, Asthma", signText: "List any known drug allergies or chronic medical conditions." },
  { id: "preferred-time", label: "Preferred Time", placeholder: "e.g. Today 2:30 PM", signText: "Select preferred time for virtual doctor video consultation." },
];

export default function ClinicPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <PageNav active="/clinic" />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        <ServiceHeader1
          title="Virtual Consultations & Patient Intake"
          description="Appointments and symptom intake with 3D sign language support."
        />

        {submitted && (
          <Card className="border-primary/30 bg-primary/5 shadow-xs">
            <CardContent className="flex items-center justify-between p-3.5">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="size-4 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-xs text-foreground">Consultation Scheduled</h4>
                  <p className="text-[11px] text-muted-foreground">Provider: Dr. A. Mukamana</p>
                </div>
              </div>
              <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => setSubmitted(false)}>
                New Intake
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column: Virtual Telehealth Suite & Video Feed (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Card className="border bg-card shadow-xs overflow-hidden">
              <div className="relative h-36 bg-muted/60 flex items-center justify-center text-foreground border-b">
                <div className="text-center space-y-1 p-3">
                  <div className="mx-auto size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Video className="size-4" />
                  </div>
                  <h4 className="font-semibold text-xs">Video Consult Window</h4>
                  <p className="text-[10px] text-muted-foreground">ASL captions stream during appointment.</p>
                </div>
                <Badge variant="secondary" className="absolute top-2.5 left-2.5 text-[10px]">
                  Captions Ready
                </Badge>
              </div>

              <CardContent className="p-3.5 space-y-2.5 text-xs">
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="font-semibold text-foreground">Physician:</span>
                  <span className="text-muted-foreground">Dr. A. Mukamana (MD)</span>
                </div>
                <div className="flex items-center justify-between border-b pb-2">
                  <span className="font-semibold text-foreground">Next Slot:</span>
                  <span className="font-mono text-primary font-bold">Today, 2:30 PM</span>
                </div>

                <SignTextButton
                  text="Dr. Mukamana is available for virtual appointment today at 2:30 PM with sign language support."
                  label="Sign Doctor Slot"
                />
              </CardContent>
            </Card>

            <Card className="border bg-card shadow-xs">
              <CardContent className="p-3.5">
                <div className="typeset">
                  <h4>Confidentiality</h4>
                  <p>
                    Medical intake is encrypted under HIPAA standards. In emergencies call 112.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Patient Intake Form */}
          <div className="lg:col-span-7 space-y-4">
            <ServiceForm1
              title="Medical Intake"
              description="Fill in your health details below."
              fields={CLINIC_FIELDS}
              submitText="Book Consult"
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
