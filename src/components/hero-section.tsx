"use client";

import { useState } from 'react';
import { Wand2, Loader2 } from 'lucide-react';
import { profile, taglineGenInput } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { useToast } from "@/hooks/use-toast";
import { generateTagline } from '@/ai/flows/generate-tagline';

export function HeroSection() {
  const [tagline, setTagline] = useState("A fresher developer passionate about building things for the web.");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateTagline = async () => {
    setIsLoading(true);
    try {
      const result = await generateTagline(taglineGenInput);
      if (result && result.tagline) {
        setTagline(result.tagline);
        toast({
            title: "New Tagline Generated!",
            description: "A unique tagline has been crafted for you.",
        });
      }
    } catch (error) {
      console.error("Failed to generate tagline:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not generate a new tagline. Please try again later.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="home" className="relative w-full py-24 md:py-32 lg:py-40 bg-background overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full" id="particle-container">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
      </div>
      <div className="container relative px-4 md:px-6 text-center">
        <div className="flex flex-col items-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            {profile.name}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground">
            {profile.role}
          </p>
          <div className="p-4 bg-card/80 backdrop-blur-sm border rounded-lg shadow-sm max-w-2xl mx-auto">
             <p className="text-base md:text-lg text-foreground italic">
                "{tagline}"
            </p>
          </div>
          <Button onClick={handleGenerateTagline} disabled={isLoading} variant="outline" className="group">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="mr-2 h-4 w-4 transition-transform group-hover:rotate-12" />
            )}
            Generate AI Tagline
          </Button>
        </div>
      </div>
    </section>
  );
}
