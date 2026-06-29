import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Programs() {
  const programs = [
    {
      id: "ilead",
      title: "iLead Youth Leadership Academy",
      description: "A comprehensive program focused on building character, effective communication, and teamwork skills for tomorrow's leaders.",
      features: ["Public Speaking", "Conflict Resolution", "Service Projects"],
      image: "/images/leadership.png"
    },
    {
      id: "mentorship",
      title: "The Next Level Mentorship Program",
      description: "Connecting young people with dedicated professionals for guidance, accountability, and real-world career insights.",
      features: ["1-on-1 Mentor Matching", "Career Exploration", "Goal Setting"],
      image: "/images/mentorship.png"
    },
    {
      id: "finance",
      title: "Financial Empowerment Pathways",
      description: "Our 'Learn, Earn, Invest, Lead' curriculum demystifies money management and builds generational wealth strategies.",
      features: ["Budgeting Basics", "Investment Strategies", "Credit Building"],
      image: "/images/finance.png"
    },
    {
      id: "entrepreneur",
      title: "Future Bosses Entrepreneurship Program",
      description: "Equipping young founders with business education, culminating in pitch competitions and seed funding opportunities.",
      features: ["Business Planning", "Marketing Strategies", "Pitch Competitions"],
      image: "/images/entrepreneur.png"
    },
    {
      id: "conference",
      title: "The iMatter Leadership Conference",
      description: "Our annual signature event bringing together youth, mentors, community leaders, and industry experts for a day of inspiration.",
      features: ["Keynote Speakers", "Interactive Workshops", "Networking"],
      image: "/images/conference.png"
    }
  ];

  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Our Programs</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Comprehensive pathways designed to unlock potential and equip youth for real-life success.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid gap-12">
            {programs.map((program, index) => (
              <Card key={program.id} className="overflow-hidden border-none shadow-xl bg-white flex flex-col md:flex-row group">
                <div className={`md:w-2/5 h-64 md:h-auto overflow-hidden ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                  <img 
                    src={program.image} 
                    alt={program.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                </div>
                <div className={`md:w-3/5 p-8 md:p-12 flex flex-col justify-center ${index % 2 !== 0 ? 'md:order-1' : ''}`}>
                  <CardHeader className="p-0 mb-4">
                    <CardTitle className="text-3xl font-bold text-primary">{program.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {program.description}
                    </p>
                    <ul className="space-y-3 mb-8">
                      {program.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-primary font-medium">
                          <span className="w-2 h-2 bg-secondary rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Link href="/contact">
                      <Button className="bg-primary hover:bg-primary/90 text-white font-bold">
                        Inquire About This Program
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-muted/30 text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold text-primary mb-6">Ready to Take the Next Step?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Whether you want to enroll a student or volunteer as a mentor, we'd love to hear from you.
          </p>
          <Link href="/get-involved">
            <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-12 h-14 text-lg rounded-full">
              Get Involved Today
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}