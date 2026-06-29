import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function GetInvolved() {
  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Get Involved</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Join the movement. We are actively looking for passionate volunteers, mentors, and partners to help shape the future.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="border-none shadow-lg text-center p-6 bg-white hover-elevate">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">1</div>
                <CardTitle className="text-xl text-primary">Volunteer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Help run our events, assist with administrative tasks, or support our program facilitators.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg text-center p-6 bg-white hover-elevate">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">2</div>
                <CardTitle className="text-xl text-primary">Mentor</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Commit to guiding a young person through their academic and personal development journey.</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-lg text-center p-6 bg-white hover-elevate">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">3</div>
                <CardTitle className="text-xl text-primary">Partner</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Provide organizational resources, internships, or funding as a corporate or community partner.</p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-2xl max-w-3xl mx-auto overflow-hidden">
            <div className="bg-primary p-8 text-center text-white">
              <h2 className="text-3xl font-bold text-secondary mb-2">Interest Form</h2>
              <p className="text-white/80">Tell us how you'd like to help, and our team will be in touch.</p>
            </div>
            <CardContent className="p-8 md:p-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" className="h-12" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" className="h-12" required />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" className="h-12" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" type="tel" className="h-12" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="interest">Area of Interest</Label>
                  <Select defaultValue="volunteer">
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select an area" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="volunteer">General Volunteer</SelectItem>
                      <SelectItem value="mentor">Mentorship Program</SelectItem>
                      <SelectItem value="speaker">Guest Speaker</SelectItem>
                      <SelectItem value="corporate">Corporate Partnership</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Tell us about your background</Label>
                  <Textarea id="message" rows={4} placeholder="Briefly describe your experience and why you'd like to get involved." required />
                </div>

                <Button type="submit" className="w-full h-14 text-lg font-bold bg-secondary text-primary hover:bg-secondary/90">
                  Submit Interest Form
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
}