import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Link } from "wouter";

export default function NewsEvents() {
  const events = [
    {
      date: "Oct 15",
      title: "Annual iMatter Leadership Conference",
      time: "9:00 AM - 4:00 PM",
      location: "Southwest Georgia Convention Center",
      type: "Signature Event"
    },
    {
      date: "Nov 02",
      title: "Future Bosses Pitch Competition",
      time: "6:00 PM - 8:30 PM",
      location: "Innovation Hub",
      type: "Program Event"
    },
    {
      date: "Dec 10",
      title: "Community Service Day",
      time: "8:00 AM - 1:00 PM",
      location: "Various Locations",
      type: "Volunteer Event"
    }
  ];

  const news = [
    {
      title: "iMatter Academy Students Awarded Full Scholarships",
      excerpt: "Three of our senior iLead program participants have received full-ride scholarships to top state universities.",
      image: "/images/news-1.png",
      date: "September 28, 2024"
    },
    {
      title: "Record Turnout for Fall Volunteer Drive",
      excerpt: "The community showed up in full force last weekend, with over 150 new mentors signing up for the Next Level program.",
      image: "/images/news-2.png",
      date: "September 15, 2024"
    },
    {
      title: "New Financial Literacy Curriculum Launched",
      excerpt: "In partnership with local credit unions, we've updated our Financial Empowerment Pathways curriculum.",
      image: "/images/news-3.png",
      date: "August 30, 2024"
    }
  ];

  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">News & Events</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Stay up to date with the latest stories of impact and upcoming opportunities to connect.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          
          <div className="mb-20">
            <h2 className="text-3xl font-bold text-primary mb-8">Upcoming Events</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {events.map((event, i) => (
                <Card key={i} className="border-none shadow-lg hover-elevate">
                  <CardHeader className="pb-4">
                    <div className="text-secondary font-bold text-sm uppercase tracking-wider mb-2">{event.type}</div>
                    <CardTitle className="text-xl text-primary">{event.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground text-sm space-y-2 pb-6">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary/70">Date:</span> {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary/70">Time:</span> {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-primary/70">Location:</span> {event.location}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 border-t border-border mt-4">
                    <Button variant="link" className="w-full text-primary hover:text-secondary font-bold mt-4">
                      Register Now →
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-primary mb-8">Latest News</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {news.map((item, i) => (
                <Card key={i} className="border-none shadow-md hover:shadow-xl transition-shadow overflow-hidden flex flex-col group">
                  <div className="h-48 overflow-hidden">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" />
                  </div>
                  <CardHeader>
                    <div className="text-muted-foreground text-xs font-medium mb-2">{item.date}</div>
                    <CardTitle className="text-xl text-primary leading-tight line-clamp-2 group-hover:text-secondary transition-colors">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground line-clamp-3">
                      {item.excerpt}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="link" className="px-0 text-primary font-bold">
                      Read Full Story →
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
          
        </div>
      </section>
    </Layout>
  );
}