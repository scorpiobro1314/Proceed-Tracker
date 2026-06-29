import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";

export default function CommunityPartners() {
  const partnerTypes = [
    {
      title: "Corporate Sponsors",
      description: "Businesses providing vital funding and resources to sustain and expand our programs.",
    },
    {
      title: "Educational Partners",
      description: "Schools and universities collaborating with us to align curriculums and provide pathways for students.",
    },
    {
      title: "Community Organizations",
      description: "Local nonprofits and community groups amplifying our reach and shared mission.",
    }
  ];

  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Community Partners</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            It takes a village. We are proud to partner with organizations that share our commitment to empowering the next generation.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-20">
            <div className="grid md:grid-cols-2">
              <div className="p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold text-primary mb-6">Why Partner With Us?</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Partnering with iMatter Academy means investing directly in the future workforce and leadership of our community. Together, we can create systemic change by providing young people with the tools they need to succeed.
                </p>
                <div className="space-y-4 mb-8">
                  {partnerTypes.map((type, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="w-2 h-2 mt-2 bg-secondary rounded-full shrink-0" />
                      <div>
                        <h4 className="font-bold text-primary">{type.title}</h4>
                        <p className="text-muted-foreground text-sm">{type.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/get-involved">
                  <Button className="w-fit bg-primary text-white font-bold h-12 px-8">
                    Become a Partner
                  </Button>
                </Link>
              </div>
              <div className="h-[400px] md:h-auto">
                <img src="/images/partners.png" alt="Community Partners" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">Our Featured Partners</h2>
            <p className="text-muted-foreground">Organizations making a profound impact on our mission.</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i} className="border-none shadow-sm hover:shadow-md transition-shadow flex items-center justify-center h-32 bg-muted/20">
                <CardContent className="p-0 flex items-center justify-center text-muted-foreground font-bold font-display text-xl opacity-50">
                  Partner Logo
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}