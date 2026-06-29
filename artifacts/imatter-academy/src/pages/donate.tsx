import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Donate() {
  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Invest in the Future</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Your generous gift provides the resources, mentorship, and opportunities our youth need to thrive.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">
            
            <div className="lg:col-span-3 space-y-8">
              <Card className="border-none shadow-xl">
                <CardHeader className="bg-muted/30 border-b border-border pb-6 pt-8 px-8">
                  <CardTitle className="text-2xl text-primary font-bold">Secure Donation</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="space-y-4">
                      <Label className="text-base font-semibold text-primary">Select Amount</Label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {['$25', '$50', '$100', '$250'].map((amount) => (
                          <Button key={amount} type="button" variant="outline" className="h-14 text-lg border-2 hover:border-secondary hover:text-primary">
                            {amount}
                          </Button>
                        ))}
                      </div>
                      <div className="pt-2">
                        <Label htmlFor="custom" className="sr-only">Custom Amount</Label>
                        <Input id="custom" placeholder="Custom Amount ($)" type="number" className="h-14 text-lg" />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" className="h-12" required />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" className="h-12" required />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" className="h-12" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Note (Optional)</Label>
                      <Textarea id="message" rows={3} placeholder="Leave a message with your donation" />
                    </div>

                    <Button type="submit" className="w-full h-14 text-lg font-bold bg-secondary text-primary hover:bg-secondary/90">
                      Complete Donation
                    </Button>
                    <p className="text-xs text-center text-muted-foreground pt-4">
                      iMatter Academy is a registered 501(c)(3) nonprofit. Your donation is tax-deductible.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-primary text-white p-8 rounded-2xl shadow-xl">
                <h3 className="text-2xl font-bold mb-6 text-secondary">The Impact of Your Gift</h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-bold text-lg mb-1">$25</h4>
                    <p className="text-white/80">Provides program materials and supplies for one student in the iLead Academy.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">$50</h4>
                    <p className="text-white/80">Sponsors financial literacy workbooks and resources for a family.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">$100</h4>
                    <p className="text-white/80">Funds a mentorship matching session and initial training for the Next Level program.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">$250</h4>
                    <p className="text-white/80">Provides seed funding for a student entrepreneur in the Future Bosses competition.</p>
                  </div>
                </div>
              </div>

              <Card className="border-none shadow-md bg-muted/20">
                <CardContent className="p-6">
                  <h4 className="font-bold text-primary mb-2">Other Ways to Give</h4>
                  <p className="text-muted-foreground text-sm mb-4">
                    Interested in corporate sponsorships, recurring giving, or in-kind donations?
                  </p>
                  <Button variant="link" className="p-0 text-secondary font-bold hover:text-primary">
                    Contact our development team →
                  </Button>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}