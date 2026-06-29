import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";

const PROGRAMS = [
  {
    title: "iLead Youth Leadership Academy",
    description: "Building character, communication, and teamwork skills for tomorrow's leaders.",
    image: "/images/leadership.png"
  },
  {
    title: "The Next Level Mentorship Program",
    description: "Mentor matching, accountability, and career guidance for personal growth.",
    image: "/images/mentorship.png"
  },
  {
    title: "Financial Empowerment Pathways",
    description: "Learn, Earn, Invest, Lead. Comprehensive financial literacy for the future.",
    image: "/images/finance.png"
  },
  {
    title: "Future Bosses Entrepreneurship",
    description: "Pitch competitions and hands-on business education for young founders.",
    image: "/images/entrepreneur.png"
  },
  {
    title: "iMatter Leadership Conference",
    description: "Our annual signature event bringing together youth, mentors, and community.",
    image: "/images/conference.png"
  }
];

const STATS = [
  { value: 2500, label: "Students Empowered", suffix: "+" },
  { value: 1200, label: "Families Served", suffix: "+" },
  { value: 45, label: "Schools Partnered", suffix: "+" },
  { value: 300, label: "Community Volunteers", suffix: "+" },
  { value: 80, label: "Business Partners", suffix: "+" },
  { value: 150, label: "Scholarships Awarded", suffix: "+" },
  { value: 12000, label: "Service Hours", suffix: "+" }
];

function AnimatedCounter({ end, duration = 2000 }: { end: number, duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      // easeOutExpo
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0 bg-primary/80 z-10" />
        <img 
          src="/images/hero.png" 
          alt="Students walking on campus" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 relative z-20">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Empowering Leaders.<br />
              Strengthening Families.<br />
              <span className="text-secondary">Transforming Communities.</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl leading-relaxed">
              Equipping young people with education, financial empowerment, and workforce readiness for real-life success.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/programs">
                <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 text-lg h-14 px-8 w-full sm:w-auto font-bold">
                  Explore Our Programs
                </Button>
              </Link>
              <Link href="/get-involved">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg h-14 px-8 w-full sm:w-auto bg-transparent">
                  Partner With Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-primary mb-4">Our Program Pillars</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive pathways designed to unlock potential and build the next generation of leaders.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROGRAMS.slice(0, 3).map((program, i) => (
              <Card key={i} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow bg-card hover-elevate">
                <div className="h-48 overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {program.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 lg:max-w-4xl mx-auto">
            {PROGRAMS.slice(3).map((program, i) => (
              <Card key={i} className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-shadow bg-card hover-elevate">
                <div className="h-48 overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl text-primary">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground">
                    {program.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link href="/programs">
              <Button variant="link" className="text-primary hover:text-secondary text-lg">
                View All Details →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {STATS.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-secondary mb-2 font-display">
                  <AnimatedCounter end={stat.value} />{stat.suffix}
                </div>
                <div className="text-sm md:text-base font-medium text-white/80 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Strip */}
      <section className="relative py-32 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-primary/90 z-10" />
        <img 
          src="/images/mission-bg.png" 
          alt="Mission background" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="container mx-auto px-4 relative z-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white max-w-4xl mx-auto leading-tight italic">
            "iMatter Academy is where young people discover their potential and get equipped for real life. It is a place where possibility is the starting point, not the exception."
          </h2>
          <div className="mt-12">
            <Link href="/about">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-8 h-14 text-lg rounded-full shadow-lg">
                Read Our Story
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center bg-white p-12 rounded-3xl shadow-xl border border-border">
            <h2 className="text-3xl font-bold text-primary mb-4">Join the Movement</h2>
            <p className="text-muted-foreground mb-8 text-lg">
              Stay updated on our programs, impact stories, and upcoming events.
            </p>
            <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="flex-1 h-14 rounded-full px-6 border-2 border-border focus:outline-none focus:border-secondary transition-colors"
                required
              />
              <Button type="submit" className="h-14 rounded-full px-8 bg-primary hover:bg-primary/90 text-white font-bold text-lg">
                Subscribe
              </Button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
}