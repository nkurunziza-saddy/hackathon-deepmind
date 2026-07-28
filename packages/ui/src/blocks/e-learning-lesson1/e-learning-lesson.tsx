"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@hackathon-deepmind/ui/components/card";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Separator } from "@hackathon-deepmind/ui/components/separator";
import { BookOpen, CheckCircle2 } from "lucide-react";

export interface LessonParagraph {
  id: string;
  title: string;
  text: string;
  conceptLabel?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex?: number;
  signText: string;
}

export interface ELearningLesson1Props {
  paragraphs: LessonParagraph[];
  quiz?: QuizQuestion;
  renderSignButton?: (text: string, label?: string) => React.ReactNode;
}

export function ELearningLesson1({
  paragraphs,
  quiz,
  renderSignButton,
}: ELearningLesson1Props) {
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4">
        {paragraphs.map((p, idx) => (
          <Card key={p.id || idx} className="border shadow-xs hover:border-primary/40 transition-colors">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-3 text-lg">
                <span className="flex size-7 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
                  {idx + 1}
                </span>
                {p.title}
              </CardTitle>
              {p.conceptLabel && (
                <CardDescription className="text-xs">{p.conceptLabel}</CardDescription>
              )}
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {p.text}
              </p>
            </CardContent>
            <CardFooter className="border-t bg-muted/20 py-3">
              {renderSignButton && renderSignButton(p.text, "Sign paragraph")}
            </CardFooter>
          </Card>
        ))}
      </div>

      {quiz && (
        <Card className="border border-primary/20 shadow-xs bg-card">
          <CardHeader className="bg-primary/5 border-b pb-4">
            <CardTitle className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <BookOpen className="size-5 text-primary" />
              Quick Check & Comprehension
            </CardTitle>
            <CardDescription className="text-xs">
              Test your understanding of the lesson content.
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="rounded-xl border bg-muted/30 p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-semibold text-foreground text-sm sm:text-base">
                  {quiz.question}
                </p>
                {renderSignButton && renderSignButton(quiz.signText, "Sign question")}
              </div>
              <Separator className="my-4" />
              <div className="grid gap-2.5">
                {quiz.options.map((opt, optionIdx) => {
                  const isSelected = selectedOption === optionIdx;
                  return (
                    <Button
                      key={opt}
                      type="button"
                      variant={isSelected ? "default" : "outline"}
                      className="justify-start text-left h-auto py-3 px-4 font-normal text-sm transition-all"
                      onClick={() => setSelectedOption(optionIdx)}
                    >
                      <div className="flex size-5 shrink-0 items-center justify-center rounded-full border mr-3 text-xs">
                        {isSelected ? <CheckCircle2 className="size-4" /> : String.fromCharCode(65 + optionIdx)}
                      </div>
                      <span className="flex-1">{opt}</span>
                    </Button>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
