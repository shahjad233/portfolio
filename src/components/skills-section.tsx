import { skills } from '@/lib/data';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function SkillsSection() {
  return (
    <section id="skills" className="w-full py-16 md:py-24 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">My Skills</h2>
          <p className="max-w-[600px] mx-auto text-muted-foreground md:text-lg">
            A glimpse into my technical toolkit.
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
          {skills.map((skill) => (
            <Card key={skill.name} className="group text-center flex flex-col items-center justify-center p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary">
              <skill.icon className="h-12 w-12 mb-3 text-primary transition-transform duration-300 group-hover:scale-110" />
              <p className="text-sm font-medium text-foreground">{skill.name}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
