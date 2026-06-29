import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Video, Link as LinkIcon, BookOpen } from "lucide-react";

export default function Resources() {
  const categories = [
    {
      title: "Student Success",
      icon: <BookOpen className="h-8 w-8 text-secondary mb-4" />,
      resources: [
        { name: "College Application Checklist", type: "PDF" },
        { name: "Resume Building Template", type: "Template" },
        { name: "Interview Prep Guide", type: "PDF" },
        { name: "Scholarship Directory", type: "Link" }
      ]
    },
    {
      title: "Financial Literacy",
      icon: <FileText className="h-8 w-8 text-secondary mb-4" />,
      resources: [
        { name: "Monthly Budget Planner", type: "Spreadsheet" },
        { name: "Understanding Credit Scores", type: "Video" },
        { name: "Intro to Investing for Teens", type: "PDF" },
        { name: "Student Loan Guide", type: "PDF" }
      ]
    },
    {
      title: "Parent & Family",
      icon: <LinkIcon className="h-8 w-8 text-secondary mb-4" />,
      resources: [
        { name: "Navigating the FAFSA", type: "Guide" },
        { name: "Supporting First-Gen Students", type: "Video" },
        { name: "Mental Health Resources", type: "Directory" },
        { name: "Community Assistance Programs", type: "Link" }
      ]
    }
  ];

  const getTypeIcon = (type: string) => {
    switch(type) {
      case 'PDF':
      case 'Template':
      case 'Spreadsheet':
      case 'Guide':
        return <FileText className="h-4 w-4 text-muted-foreground" />;
      case 'Video':
        return <Video className="h-4 w-4 text-muted-foreground" />;
      default:
        return <LinkIcon className="h-4 w-4 text-muted-foreground" />;
    }
  };

  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Resource Center</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Curated tools, guides, and materials to support our students, families, and community members.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <Card key={i} className="border-none shadow-xl bg-white hover-elevate">
                <CardHeader className="pb-4">
                  {cat.icon}
                  <CardTitle className="text-2xl text-primary">{cat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    {cat.resources.map((res, j) => (
                      <li key={j}>
                        <a href="#" className="group flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                          <div className="flex items-center gap-3">
                            {getTypeIcon(res.type)}
                            <span className="font-medium text-primary group-hover:text-secondary transition-colors">
                              {res.name}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-muted-foreground bg-muted px-2 py-1 rounded">
                            {res.type}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-6 border-primary/20 text-primary hover:bg-primary/5">
                    View All {cat.title} Resources
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-24 bg-muted/30 rounded-3xl p-12 text-center border border-border">
            <h2 className="text-3xl font-bold text-primary mb-4">Can't Find What You Need?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Our team is here to help. Reach out to us, and we'll point you in the right direction or connect you with the appropriate community services.
            </p>
            <Button className="bg-primary text-white font-bold h-12 px-8">
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}