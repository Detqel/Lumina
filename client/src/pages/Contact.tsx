import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import gsap from "gsap";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-anim",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.2
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent",
      description: "We've received your inquiry and will get back to you shortly.",
    });
    form.reset();
  }

  return (
    <div ref={containerRef} className="pt-32 pb-20 px-6 md:px-12 max-w-[1920px] mx-auto min-h-screen grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
      
      {/* Contact Info */}
      <div className="pt-12">
        <h1 className="text-6xl md:text-8xl font-display text-white mb-12 contact-anim">
          GET IN<br />TOUCH
        </h1>
        
        <div className="space-y-12 contact-anim">
          <div>
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-4">General Inquiries</span>
            <p className="text-2xl font-light text-white">hello@luminastudios.com</p>
          </div>
          
          <div>
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-4">Press & Media</span>
            <p className="text-2xl font-light text-white">press@luminastudios.com</p>
          </div>

          <div>
            <span className="text-primary text-xs font-bold tracking-[0.2em] uppercase block mb-4">Location</span>
            <p className="text-xl font-light text-muted-foreground leading-relaxed">
              100 Cinematic Blvd, Suite 400<br />
              Los Angeles, CA 90028<br />
              United States
            </p>
          </div>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-neutral-900/30 p-8 md:p-12 border border-white/5 backdrop-blur-sm contact-anim h-fit">
        <h2 className="text-2xl font-serif text-white mb-8">Send us a message</h2>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your name" {...field} className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 py-6 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 transition-colors" />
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
                  <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your email" {...field} className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 py-6 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 transition-colors" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Subject</FormLabel>
                  <FormControl>
                    <Input placeholder="What is this regarding?" {...field} className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 py-6 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 transition-colors" />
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
                  <FormLabel className="text-xs uppercase tracking-widest text-muted-foreground">Message</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Tell us about your project..." {...field} className="bg-transparent border-b border-white/20 border-t-0 border-x-0 rounded-none px-0 py-6 focus-visible:ring-0 focus-visible:border-primary text-white text-lg placeholder:text-white/20 min-h-[120px] resize-none transition-colors" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full bg-white text-black hover:bg-primary hover:text-black uppercase tracking-[0.2em] py-6 text-xs font-bold transition-all duration-300">
              Send Message
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
