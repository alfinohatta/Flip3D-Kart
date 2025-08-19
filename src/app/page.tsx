
"use client"

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from "@/components/ui/badge";
import { Award, BrainCircuit, Briefcase, CheckCircle, Globe, Heart, Layers, LifeBuoy, Mail, MapPin, Phone, Rocket, Users, Zap } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const collections = [
  { name: 'Electronics', image: 'https://placehold.co/400x400.png', hint: 'glowing electronics' },
  { name: 'Fashion', image: 'https://placehold.co/400x400.png', hint: 'futuristic clothing' },
  { name: 'Home & Kitchen', image: 'https://placehold.co/400x400.png', hint: 'smart home' },
  { name: 'Books & Media', image: 'https://placehold.co/400x400.png', hint: 'floating books' },
  { name: 'Sports & Outdoors', image: 'https://placehold.co/400x400.png', hint: 'glowing sports' },
  { name: 'Beauty & Health', image: 'https://placehold.co/400x400.png', hint: 'cosmetic products' },
];

const testimonials = [
    { name: 'Priya Sharma', title: 'AR/VR Developer', avatar: 'https://placehold.co/100x100.png', hint: 'woman smiling', quote: "Flip3D Kart's interactive 3D models have revolutionized how I shop for electronics. Seeing a product in 3D space before buying is a game-changer!" },
    { name: 'Rohan Mehta', title: 'Startup Founder', avatar: 'https://placehold.co/100x100.png', hint: 'man portrait', quote: "The seamless integration of technology and commerce is astounding. The animations make browsing categories an exciting experience, not just a chore." },
    { name: 'Anjali Desai', title: 'Digital Marketer', avatar: 'https://placehold.co/100x100.png', hint: 'woman professional', quote: "I've never seen an e-commerce site so engaging. The realistic characters and dynamic environment keep me coming back. It feels like the future of online retail." },
    { name: 'Kenji Tanaka', title: '3D Artist', avatar: 'https://placehold.co/100x100.png', hint: 'artist concentrating', quote: "The quality of the 3D rendering on this platform is top-notch. As a creator, I appreciate the attention to detail in lighting and textures. It truly respects the art." },
    { name: 'Fatima Al-Jamil', title: 'Interior Designer', avatar: 'https://placehold.co/100x100.png', hint: 'designer smiling', quote: "Being able to visualize furniture in a 3D space is an incredible tool for my clients and me. Flip3D Kart makes remote design consultations so much more effective and vivid." },
    { name: 'David Chen', title: 'Gamer & Tech Reviewer', avatar: 'https://placehold.co/100x100.png', hint: 'man with headphones', quote: "The performance is surprisingly smooth, even with all the complex 3D scenes. It feels like a next-gen gaming experience, but for shopping. Mind-blowing!" }
];

const partners = [
  { name: 'Innovate Inc.', image: 'https://placehold.co/200x100.png', hint: 'abstract logo' },
  { name: 'Tech Solutions', image: 'https://placehold.co/200x100.png', hint: 'tech logo' },
  { name: 'Quantum Leap', image: 'https://placehold.co/200x100.png', hint: 'geometric logo' },
  { name: 'Future Forward', image: 'https://placehold.co/200x100.png', hint: 'minimalist logo' },
  { name: 'Visionary Ventures', image: 'https://placehold.co/200x100.png', hint: 'corporate logo' },
  { name: 'Synergy Systems', image: 'https://placehold.co/200x100.png', hint: 'modern logo' },
];

export default function Home() {
  return (
    <div className="flex flex-col bg-background">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <CollectionsSection />
      <PricingSection />
      <TestimonialsSection />
      <PartnersSection />
      <EventsSection />
      <FaqSection />
      <CareersSection />
      <ContactSection />
    </div>
  );
}

const SectionWrapper = ({ id, children, className }: { id: string, children: React.ReactNode, className?: string }) => {
  const [twinkleStyles, setTwinkleStyles] = useState<React.CSSProperties[]>([]);

  useEffect(() => {
    const styles = Array.from({ length: 20 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${Math.random() * 5 + 5}s`,
    }));
    setTwinkleStyles(styles);
  }, []);

  return (
    <section id={id} className={`w-full py-12 md:py-24 lg:py-32 relative overflow-hidden ${className}`}>
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/10 to-background" />
        <div className="absolute top-0 left-0 w-full h-full bg-noise opacity-5" />
        {twinkleStyles.map((style, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/50 rounded-full animate-twinkle"
            style={style}
          />
        ))}
        <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-primary/10 rounded-full filter blur-3xl opacity-50 animate-float" />
        <div className="absolute bottom-[15%] right-[10%] w-72 h-72 bg-accent/10 rounded-full filter blur-3xl opacity-60 animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-[20%] right-[20%] w-48 h-48 bg-primary/10 rounded-full filter blur-2xl opacity-50 animate-float" style={{ animationDelay: '6s' }} />
      </div>
      <div className="container px-4 md:px-6 relative z-10">
        {children}
      </div>
    </section>
  )
};


const HeroSection = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const glowRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (glowRef.current) {
        const { clientX: x, clientY: y } = e;
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
            glowRef.current.style.transform = `translate(${x - rect.left - rect.width/2}px, ${y - rect.top - rect.height/2}px)`;
        }
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" ref={containerRef} className="relative w-full py-20 md:py-32 lg:py-40 xl:py-56 overflow-hidden bg-background" style={{ perspective: '1000px' }}>
      <div ref={glowRef} className="pointer-events-none absolute left-1/2 top-1/2 -inset-full z-20 opacity-20 blur-[100px] transition-transform duration-300"
        style={{ background: 'radial-gradient(circle, hsl(var(--primary)) 0%, transparent 40%)' }} />
      <div className="container px-4 md:px-6 relative z-10">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-6" style={{ transformStyle: 'preserve-3d' }}>
            <div className="space-y-4" style={{ transform: 'translateZ(60px)' }}>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-6xl xl:text-8xl/none text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">
                The Future of Shopping is Here
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Immerse yourself in a revolutionary e-commerce experience. Flip3D Kart brings products to life with hyper-realistic 3D models and dynamic interactions.
              </p>
            </div>
            <div className="flex flex-col gap-3 min-[400px]:flex-row" style={{ transform: 'translateZ(40px)' }}>
              <Button asChild size="lg" className="shadow-lg hover:shadow-primary/50 transition-shadow">
                <a href="#collections">Explore Collections</a>
              </Button>
              <Button asChild variant="outline" size="lg" className="shadow-lg hover:shadow-accent/50 transition-shadow">
                <a href="#about">Learn More</a>
              </Button>
            </div>
          </div>
          <div className="relative group" style={{ transform: 'translateZ(20px) rotateX(-10deg) rotateY(20deg)', transformStyle: 'preserve-3d' }}>
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-2xl blur-xl opacity-25 group-hover:opacity-50 transition duration-1000 animate-tilt"></div>
            <Image
              src="https://placehold.co/600x600.png"
              alt="Hero"
              width={600}
              height={600}
              className="relative mx-auto aspect-square overflow-hidden rounded-2xl object-cover sm:w-full lg:order-last border-4 border-primary/10 shadow-2xl"
              data-ai-hint="3d characters shopping"
            />
          </div>
        </div>
      </div>
    </section>
  );
};


const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="bg-secondary/5">
      <div className="grid gap-12 md:grid-cols-2 md:gap-16">
        <div className="space-y-4">
          <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Our Vision</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Redefining Reality in Retail</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are on a mission to dissolve the boundaries between the digital and physical worlds. Flip3D Kart leverages cutting-edge 3D rendering and AI to create an e-commerce platform that is not just a marketplace, but a destination for discovery and inspiration.
          </p>
        </div>
        <div className="flex items-center justify-center">
          <div className="relative group" style={{ transform: 'translateZ(20px) rotateX(5deg) rotateY(-15deg)', transformStyle: 'preserve-3d' }}>
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-accent rounded-2xl blur-xl opacity-25 group-hover:opacity-50 transition duration-1000 animate-tilt"></div>
            <Image
              src="https://placehold.co/600x400.png"
              alt="About"
              width={600}
              height={400}
              className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full border-4 border-primary/10 shadow-2xl"
              data-ai-hint="diverse team collaboration"
            />
          </div>
        </div>
      </div>
      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { icon: Globe, title: "Immersive Experiences", text: "Go beyond static images with interactive 3D models that you can rotate, zoom, and inspect from every angle." },
          { icon: Rocket, title: "Pioneering Technology", text: "We constantly push the envelope, integrating advanced rendering techniques and AI to deliver unparalleled realism." },
          { icon: Heart, title: "User-Centric Design", text: "Every detail is crafted with you in mind, ensuring an intuitive, engaging, and deeply satisfying shopping journey." }
        ].map((item, index) => (
          <Card key={index} className="bg-background/50 backdrop-blur-sm border-white/10 shadow-xl hover:shadow-primary/30 transition-shadow duration-300 transform hover:-translate-y-2">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-primary/10 rounded-full ring-2 ring-primary/20"><item.icon className="w-6 h-6 text-primary" /></div>
              <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
};


const ServicesSection = () => {
    return (
        <SectionWrapper id="services" className="bg-background">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-3">
                    <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">What We Offer</Badge>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">The Apex of Digital Commerce</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Our suite of services is engineered to provide an unparalleled level of realism and interaction, transforming how you shop and sell online.
                    </p>
                </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 pt-12">
                <Card className="bg-background/50 backdrop-blur-sm border-white/10 shadow-xl hover:shadow-primary/30 transition-shadow duration-300 transform hover:-translate-y-2">
                    <CardHeader className="items-center text-center">
                        <div className="p-4 bg-primary/10 rounded-full ring-2 ring-primary/20">
                            <Layers className="w-12 h-12 text-primary" />
                        </div>
                        <CardTitle className="text-2xl font-bold pt-4">Hyper-Realistic 3D Previews</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-center text-base">Engage with products through lifelike 3D models. Our advanced rendering captures material textures, lighting, and reflections with stunning accuracy.</CardDescription>
                    </CardContent>
                </Card>
                <Card className="bg-background/50 backdrop-blur-sm border-white/10 shadow-xl hover:shadow-accent/30 transition-shadow duration-300 transform hover:-translate-y-2">
                    <CardHeader className="items-center text-center">
                        <div className="p-4 bg-accent/10 rounded-full ring-2 ring-accent/20">
                            <Zap className="w-12 h-12 text-accent" />
                        </div>
                        <CardTitle className="text-2xl font-bold pt-4">Dynamic Scene Interaction</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-center text-base">Don't just view products—experience them. Interact with dynamic scenes where products come alive with unique animations and lighting effects.</CardDescription>
                    </CardContent>
                </Card>
                <Card className="bg-background/50 backdrop-blur-sm border-white/10 shadow-xl hover:shadow-green-500/30 transition-shadow duration-300 transform hover:-translate-y-2 sm:col-span-2 lg:col-span-1">
                    <CardHeader className="items-center text-center">
                        <div className="p-4 bg-green-500/10 rounded-full ring-2 ring-green-500/20">
                            <BrainCircuit className="w-12 h-12 text-green-400" />
                        </div>
                        <CardTitle className="text-2xl font-bold pt-4">AI-Powered Visual Storytelling</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <CardDescription className="text-center text-base">Our AI tool enhances product descriptions by intelligently recommending suitable 3D animations and dynamically placing products in visual scenes.</CardDescription>
                    </CardContent>
                </Card>
            </div>
        </SectionWrapper>
    );
};


const CollectionsSection = () => {
    return (
        <SectionWrapper id="collections" className="bg-secondary/5">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
                <div className="space-y-3">
                    <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Our Products</Badge>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Explore a Universe of Realism</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Each collection is a curated world. Hover and click to unveil intricate animations and discover products in a way you've never imagined.
                    </p>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
                {collections.map((item) => (
                    <div key={item.name} className="relative overflow-hidden rounded-2xl shadow-xl group transform transition-all duration-500 hover:scale-105 hover:z-10 hover:shadow-primary/40">
                        <Image
                            src={item.image}
                            alt={item.name}
                            width={400}
                            height={400}
                            className="object-cover w-full h-full transition-transform duration-700 ease-in-out group-hover:scale-110"
                            data-ai-hint={item.hint}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute inset-0 flex items-end justify-start p-6">
                            <h3 className="text-white text-3xl font-bold tracking-tight drop-shadow-lg">{item.name}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </SectionWrapper>
    );
};

const PricingSection = () => (
    <SectionWrapper id="pricing" className="bg-background">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Seller Plans</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Digitize Your Reality</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Select a plan to transform your products into hyper-realistic 3D assets and unlock the full potential of immersive commerce.
                </p>
            </div>
        </div>
        <div className="mx-auto grid max-w-sm gap-8 pt-12 sm:max-w-4xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
            <Card className="border-border/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group bg-background/50 backdrop-blur-sm transform-gpu hover:scale-105">
                <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-bold">Starter</CardTitle>
                    <CardDescription>For creators and small businesses ready to step into the next dimension.</CardDescription>
                    <div className="text-5xl font-bold pt-2">$29<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="grid gap-4 px-6 pb-6">
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" />Up to 10 3D Models</div>
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" />Basic Lighting & Textures</div>
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" />Community Support</div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                    <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors shadow-md">Choose Plan</Button>
                </CardFooter>
            </Card>
            <Card className="shadow-2xl transition-all duration-300 border-2 border-primary relative overflow-hidden scale-105 group bg-primary/10 backdrop-blur-sm transform-gpu hover:scale-110 hover:shadow-primary/50">
                <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Most Popular</Badge>
                <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-bold">Pro</CardTitle>
                    <CardDescription>For growing businesses aiming for unparalleled realism.</CardDescription>
                    <div className="text-5xl font-bold pt-2">$99<span className="text-xl font-normal text-muted-foreground">/mo</span></div>
                </CardHeader>
                <CardContent className="grid gap-4 px-6 pb-6">
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" />Up to 100 3D Models</div>
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" />Advanced PBR Textures</div>
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-primary" />Dynamic Lighting Environments</div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                    <Button className="w-full shadow-lg">Choose Plan</Button>
                </CardFooter>
            </Card>
            <Card className="border-border/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group bg-background/50 backdrop-blur-sm transform-gpu hover:scale-105">
                <CardHeader className="p-6">
                    <CardTitle className="text-2xl font-bold">Enterprise</CardTitle>
                    <CardDescription>Custom solutions for large-scale, photorealistic experiences.</CardDescription>
                    <div className="text-5xl font-bold pt-2">Contact Us</div>
                </CardHeader>
                <CardContent className="grid gap-4 px-6 pb-6">
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" />Unlimited 3D Models</div>
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" />Bespoke 3D Asset Creation</div>
                    <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-500" />Dedicated Rendering Pipeline</div>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                    <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors shadow-md">Contact Sales</Button>
                </CardFooter>
            </Card>
        </div>
    </SectionWrapper>
);

const TestimonialsSection = () => (
    <SectionWrapper id="testimonials" className="bg-secondary/5">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">From Our Users</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Words from the Real World</h2>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="shadow-xl flex flex-col justify-between border-border/20 bg-background/50 backdrop-blur-sm transform hover:-translate-y-2 transition-transform duration-300 hover:shadow-primary/30">
                    <CardContent className="pt-6 relative">
                        <span className="absolute top-2 left-4 text-8xl text-primary/10 font-serif -z-10 select-none">“</span>
                        <p className="text-muted-foreground italic pl-2 pt-2 text-base">"{testimonial.quote}"</p>
                    </CardContent>
                    <CardFooter className="pt-4 flex items-center gap-4 bg-secondary/10 p-4 mt-4 rounded-b-lg">
                        <Avatar className="shadow-md border-2 border-primary/50">
                            <AvatarImage src={testimonial.avatar} data-ai-hint={testimonial.hint} />
                            <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-semibold text-foreground">{testimonial.name}</p>
                            <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </SectionWrapper>
);

const PartnersSection = () => (
    <SectionWrapper id="partners" className="bg-background">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Our Collaborators</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Pioneering the Future, Together</h2>
            </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 pt-12 items-center">
            {partners.map((partner) => (
                <div key={partner.name} className="flex justify-center">
                    <Image
                        src={partner.image}
                        alt={partner.name}
                        width={150}
                        height={75}
                        className="object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
                        data-ai-hint={partner.hint}
                        style={{ filter: 'brightness(0) invert(1)' }}
                    />
                </div>
            ))}
        </div>
    </SectionWrapper>
);

const EventsSection = () => (
    <SectionWrapper id="events" className="bg-secondary/5">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Community</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Join the Conversation</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Connect with creators, developers, and visionaries at our upcoming events. Dive deep into the future of immersive digital experiences.
                </p>
            </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {[
                { badge: "Webinar", title: "The Rise of 3D Commerce", text: "Join industry experts as they discuss the impact of 3D and AR on online retail.", date: "October 15, 2024" },
                { badge: "Workshop", title: "AI for E-commerce Sellers", text: "A hands-on workshop on leveraging AI tools to boost your sales and engagement.", date: "November 5, 2024" },
                { badge: "Conference", title: "FutureRetail 2024", text: "Our annual conference showcasing the latest innovations in digital commerce.", date: "December 1-3, 2024" },
                { badge: "Meetup", title: "Local 3D Artists Meetup", text: "Connect with local 3D artists and enthusiasts in your city.", date: "October 22, 2024" },
                { badge: "Live Demo", title: "Live Product Demo", text: "See our latest features in action and get your questions answered by our team.", date: "November 12, 2024" },
                { badge: "AMA", title: "Ask Me Anything with Our CEO", text: "An open session with our CEO to discuss the future of Flip3D Kart and the industry.", date: "December 10, 2024" },
            ].map(event => (
                <Card key={event.title} className="shadow-xl group border-border/20 bg-background/50 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:border-primary/50 transform hover:-translate-y-2 hover:shadow-primary/30">
                    <CardHeader className="p-6">
                        <Badge className="w-fit" variant="secondary">{event.badge}</Badge>
                        <CardTitle className="pt-2">{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="px-6">
                        <p className="text-muted-foreground">{event.text}</p>
                    </CardContent>
                    <CardFooter className="p-6 bg-secondary/10 mt-4">
                        <p className="text-sm font-medium text-primary">Date: {event.date}</p>
                    </CardFooter>
                </Card>
            ))}
        </div>
    </SectionWrapper>
);

const FaqSection = () => (
    <SectionWrapper id="faq" className="bg-background">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-3">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Help Center</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Clearing the Path Forward</h2>
            </div>
        </div>
        <div className="max-w-3xl mx-auto pt-12">
            <Accordion type="single" collapsible className="w-full space-y-4">
                <AccordionItem value="item-1" className="bg-secondary/5 rounded-lg px-6 shadow-md hover:shadow-lg transition-shadow border-b-0 data-[state=open]:shadow-inner backdrop-blur-sm">
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">What is hyper-realistic 3D rendering?</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pt-2">
                        It's a process that uses advanced algorithms to simulate real-world lighting, materials, and textures. This results in 3D models that are virtually indistinguishable from photographs, providing a true-to-life product view.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="bg-secondary/5 rounded-lg px-6 shadow-md hover:shadow-lg transition-shadow border-b-0 data-[state=open]:shadow-inner backdrop-blur-sm">
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">How does dynamic scene interaction work?</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pt-2">
                        Our platform allows for real-time interaction with 3D scenes. You can trigger animations, change lighting conditions, and see how products behave in a simulated environment, offering a deeply engaging and informative experience.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="bg-secondary/5 rounded-lg px-6 shadow-md hover:shadow-lg transition-shadow border-b-0 data-[state=open]:shadow-inner backdrop-blur-sm">
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">Is my data secure on Flip3D Kart?</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pt-2">
                        Absolutely. We employ bank-level security and encryption to protect your data and privacy. Our infrastructure is built for security and scale, ensuring your information is safe at all times.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="bg-secondary/5 rounded-lg px-6 shadow-md hover:shadow-lg transition-shadow border-b-0 data-[state=open]:shadow-inner backdrop-blur-sm">
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">What are the performance requirements?</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pt-2">
                        Flip3D Kart is optimized for all modern devices. For the most immersive, high-fidelity 3D experience, we recommend a device with a dedicated graphics processor (GPU) and a recent version of Chrome, Firefox, or Safari.
                    </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="bg-secondary/5 rounded-lg px-6 shadow-md hover:shadow-lg transition-shadow border-b-0 data-[state=open]:shadow-inner backdrop-blur-sm">
                    <AccordionTrigger className="text-lg text-left font-semibold hover:no-underline">Can I customize the 3D models?</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground pt-2">
                        Yes, our Enterprise plan offers bespoke 3D asset creation. Our team of expert 3D artists will work with you to create custom models that perfectly match your brand and product specifications. Contact our sales team to learn more.
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </div>
    </SectionWrapper>
);

const CareersSection = () => (
    <SectionWrapper id="careers" className="bg-secondary/5">
        <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Join Our Team</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Build the Future of Reality</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                    We are a collective of artists, engineers, and visionaries. If you are passionate about creating experiences that blend art and technology, join us in building the next generation of e-commerce.
                </p>
                <Button size="lg" className="shadow-lg hover:shadow-primary/50 transition-shadow">View Open Positions</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {[
                    { icon: Award, title: "Innovate", text: "Push creative and technical boundaries." },
                    { icon: Users, title: "Collaborate", text: "Work with a diverse team of experts." },
                    { icon: Briefcase, title: "Growth", text: "Opportunities for professional development." },
                    { icon: Heart, title: "Wellness", text: "Comprehensive health and wellness benefits." }
                ].map(item => (
                    <Card key={item.title} className="flex flex-col items-center justify-center p-6 text-center shadow-xl transition-all bg-background/70 backdrop-blur-sm border-white/10 hover:shadow-primary/20 transform hover:-translate-y-2 duration-300">
                        <item.icon className="w-10 h-10 mb-2 text-primary" />
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.text}</p>
                    </Card>
                ))}
            </div>
        </div>
    </SectionWrapper>
);

const ContactSection = () => (
    <SectionWrapper id="contact" className="bg-background">
        <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-4">
                <Badge variant="outline" className="text-base py-1 px-4 rounded-full border-primary/50 text-primary">Get in Touch</Badge>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-shadow-md bg-clip-text text-transparent bg-gradient-to-br from-foreground to-muted-foreground">Let's Create Together</h2>
                <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
                    Whether you're a brand looking to elevate your products or a user with feedback, we're here to connect.
                </p>
                <div className="space-y-4 pt-4">
                    <div className="flex items-center gap-4 text-lg">
                        <Phone className="w-6 h-6 text-primary" />
                        <span>+1 (555) 123-4567</span>
                    </div>
                    <div className="flex items-center gap-4 text-lg">
                        <Mail className="w-6 h-6 text-primary" />
                        <span>contact@flip3dkart.com</span>
                    </div>
                    <div className="flex items-center gap-4 text-lg">
                        <MapPin className="w-6 h-6 text-primary" />
                        <span>123 Innovation Drive, Tech City, 54321</span>
                    </div>
                </div>
            </div>
            <div className="space-y-4">
                 <Card className="shadow-xl hover:shadow-2xl transition-shadow duration-300 border-border/20 bg-background/50 backdrop-blur-sm">
                    <CardContent className="p-6">
                        <form className="space-y-4">
                            <Input placeholder="Your Name" className="bg-background/80" />
                            <Input type="email" placeholder="Your Email" className="bg-background/80" />
                            <Textarea placeholder="Your Message" rows={5} className="bg-background/80" />
                            <Button type="submit" className="w-full shadow-lg" size="lg">Send Message</Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    </SectionWrapper>
);

