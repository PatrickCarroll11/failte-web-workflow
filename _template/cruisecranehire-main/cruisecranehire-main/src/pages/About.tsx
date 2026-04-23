import { ShieldCheck, MapPin, Users, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const About = () => (
  <Layout>
    <section className="bg-secondary py-16 md:py-24">
      <div className="container">
        <h1 className="text-4xl md:text-5xl text-secondary-foreground mb-4">
          About <span className="text-primary">Cruise Crane Hire</span>
        </h1>
        <p className="text-secondary-foreground/80 max-w-2xl normal-case text-lg">
          Your trusted Midlands-based crane hire specialist.
        </p>
      </div>
    </section>

    <section className="py-16 md:py-24 bg-background">
      <div className="container max-w-3xl space-y-6 normal-case text-muted-foreground leading-relaxed">
        <p>
          Cruise Crane Hire is a professional crane hire and lifting services company based in Athlone, Co. Roscommon. We serve the construction, agricultural and infrastructure sectors across the Midlands and surrounding counties.
        </p>
        <p>
          With experienced operators and a commitment to safety, we provide reliable lifting solutions for projects of all sizes — from residential builds and commercial construction to farm building installations and civil works.
        </p>
        <p>
          Our reputation is built on dependability, professional operation and a safety-first approach. Contractors and developers across Roscommon, Westmeath, Longford, Galway and Offaly trust Cruise Crane Hire to deliver.
        </p>
      </div>
    </section>

    <section className="py-16 md:py-20 bg-muted">
      <div className="container">
        <h2 className="text-3xl text-center mb-12">What Sets <span className="text-primary">Us Apart</span></h2>
        <div className="grid gap-8 md:grid-cols-3 max-w-4xl mx-auto">
          {[
            { icon: ShieldCheck, title: "Safety First", desc: "Every lift is carefully planned and executed with full safety compliance." },
            { icon: Users, title: "Experienced Team", desc: "Professional crane operators with years of hands-on industry experience." },
            { icon: MapPin, title: "Local Expertise", desc: "Based in Athlone, we know the Midlands and travel daily across multiple counties." },
          ].map((item) => (
            <div key={item.title} className="text-center">
              <item.icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground normal-case">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-16 bg-primary">
      <div className="container text-center">
        <h2 className="text-3xl text-primary-foreground mb-4">Work With Us</h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded bg-secondary px-8 py-3.5 font-heading text-sm font-semibold text-secondary-foreground transition hover:brightness-125"
        >
          GET IN TOUCH <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  </Layout>
);

export default About;
