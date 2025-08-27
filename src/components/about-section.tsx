import { about } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AboutSection() {
  return (
    <section id="about" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <Avatar className="w-32 h-32 mb-4 border-4 border-primary shadow-lg">
                <AvatarImage src="https://img.freepik.com/free-psd/3d-illustration-human-avatar-profile_23-2150671157.jpg" alt="Developer Avatar" data-ai-hint="avatar illustration"/>
                <AvatarFallback>SR</AvatarFallback>
            </Avatar>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">About Me</h2>
          </div>
          <div className="md:col-span-2">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <p className="text-muted-foreground leading-relaxed">
                  {about.bio}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
