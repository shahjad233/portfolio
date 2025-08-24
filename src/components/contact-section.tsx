"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useFormState } from "react-dom";
import { useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactForm, type ContactFormState } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { profile } from "@/lib/data";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters long." }),
});

const initialState: ContactFormState = {
  message: "",
  success: false,
};

export function ContactSection() {
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? "Success!" : "Error",
        description: state.message,
        variant: state.success ? "default" : "destructive",
      });
      if (state.success) {
        form.reset();
      }
    }
  }, [state, toast, form]);

  return (
    <section id="contact" className="w-full py-16 md:py-24 bg-secondary">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Contact Me</h2>
          <p className="max-w-[600px] mx-auto text-muted-foreground md:text-lg">
            Have a question or want to work together? Feel free to reach out.
          </p>
        </div>
        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3">
             <Form {...form}>
              <form action={formAction} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="your.email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Your message..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  Send Message
                </Button>
              </form>
            </Form>
          </div>
          <div className="md:col-span-2 space-y-6">
            <h3 className="text-xl font-semibold font-headline">Or find me on</h3>
            <div className="space-y-4">
               <Link href={profile.social.email} className="flex items-center gap-3 group">
                  <Mail className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors"/>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors">dev.sharma@example.com</span>
               </Link>
               <Link href={profile.social.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <Linkedin className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors"/>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors">LinkedIn</span>
               </Link>
               <Link href={profile.social.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <Github className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors"/>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors">GitHub</span>
               </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
