import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { profile } from '@/lib/data';

export function ResumeSection() {
  return (
    <section id="resume" className="w-full py-16 md:py-24 bg-background">
      <div className="container text-center px-4 md:px-6">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline mb-4">
          My Resume
        </h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-lg mb-8">
          Interested in my qualifications? Download my resume to see the full details of my skills and experience.
        </p>
        <Button asChild size="lg">
          <a href={profile.resumeUrl} download>
            <Download className="mr-2 h-5 w-5" />
            Download Resume
          </a>
        </Button>
      </div>
    </section>
  );
}
