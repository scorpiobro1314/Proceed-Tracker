import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Our Story</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Building the next generation of confident, capable, and compassionate leaders.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl border border-border p-8 md:p-16 max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-primary mb-6">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  We envision a community where every young person is equipped with the mindset, skills, and resources to build a prosperous future and lead with integrity.
                </p>
                <h2 className="text-3xl font-bold text-primary mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower youth and strengthen families through innovative programs in leadership, mentorship, financial literacy, and entrepreneurship.
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-[300px]">
                <img src="/images/about-team.png" alt="iMatter Academy Team" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <h2 className="text-4xl font-bold text-primary mb-16">Core Values</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {[
              { title: "Leadership", desc: "Guiding by example and taking initiative." },
              { title: "Empowerment", desc: "Providing the tools to succeed." },
              { title: "Growth", desc: "Commitment to continuous improvement." },
              { title: "Excellence", desc: "Striving for the highest standards." },
              { title: "Community", desc: "Building strong, supportive networks." },
              { title: "Mentorship", desc: "Lifting others as we climb." }
            ].map((value, i) => (
              <div key={i} className="bg-muted/30 p-8 rounded-2xl border border-border hover:border-secondary transition-colors">
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-4xl font-bold mb-6 text-secondary">Join the Movement</h2>
          <p className="text-xl text-white/80 mb-10">
            We cannot do this alone. Whether you are a student, a parent, a potential mentor, or a donor — there is a place for you here.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/get-involved">
              <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 font-bold px-8 h-14 text-lg">
                Get Involved
              </Button>
            </Link>
            <Link href="/donate">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 h-14 text-lg">
                Support Our Mission
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}