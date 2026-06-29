import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <Layout>
      <section className="bg-primary pt-24 pb-32 text-center text-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-secondary">Contact Us</h1>
          <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
            Have questions about our programs, partnerships, or donations? We'd love to connect.
          </p>
        </div>
      </section>

      <section className="py-20 -mt-16">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-3 gap-12">
            
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-none shadow-xl bg-white overflow-hidden">
                <div className="bg-secondary p-2" />
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-8">Get in Touch</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <MapPin className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary">Location</h4>
                        <p className="text-muted-foreground mt-1">
                          Southwest Georgia<br />
                          (Headquarters details provided upon inquiry)
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Mail className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary">Email</h4>
                        <p className="text-muted-foreground mt-1">
                          info@imatteracademy.org
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Phone className="text-primary h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary">Phone</h4>
                        <p className="text-muted-foreground mt-1">
                          (555) 123-4567
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="lg:col-span-2">
              <Card className="border-none shadow-xl bg-white">
                <CardContent className="p-8 md:p-12">
                  <h3 className="text-2xl font-bold text-primary mb-6">Send a Message</h3>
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

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" className="h-12" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input id="subject" className="h-12" required />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea id="message" rows={6} required />
                    </div>

                    <Button type="submit" className="w-full sm:w-auto px-10 h-14 text-lg font-bold bg-primary text-white hover:bg-primary/90">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}