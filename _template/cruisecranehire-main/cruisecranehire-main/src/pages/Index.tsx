import { Construction, ShieldCheck, Clock, MapPin, Star, Phone, ChevronRight, Wrench, Building2, Tractor, HardHat, Package, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroCrane from "@/assets/hero-crane.jpg";
import projectSteel from "@/assets/project-steel.jpg";
import projectRoof from "@/assets/project-roof.jpg";
import projectAgri from "@/assets/project-agri.jpg";

const services = [
  { icon: Construction, title: "Mobile Crane Hire", desc: "Flexible hire for construction and site projects" },
  { icon: Building2, title: "Construction Site Lifting", desc: "Steel beams, roof trusses, structural components" },
  { icon: Tractor, title: "Agricultural Lifting", desc: "Farm buildings, machinery positioning, yard works" },
  { icon: HardHat, title: "Infrastructure & Civil Works", desc: "Precise lifting for groundwork and civil engineering" },
  { icon: Package, title: "Plant & Equipment Lifting", desc: "Safe handling of heavy machinery and materials" },
  { icon: CalendarDays, title: "Short & Long-Term Hire", desc: "Flexible hire options tailored to project needs" },
];

const whyUs = [
  "Experienced Crane Operators",
  "Fully Insured Operations",
  "Reliable & On-Time Service",
  "Safety-First Approach",
  "Competitive Rates",
  "Serving Multiple Counties",
  "Flexible Project Scheduling",
  "Professional Site Support",
];

const counties = ["Roscommon", "Westmeath", "Longford", "Galway", "Offaly"];

const projects = [
  { img: projectSteel, title: "Steel Frame Installation", location: "Co. Westmeath", desc: "Crane support for commercial steel structure lift" },
  { img: projectRoof, title: "Roof Truss Lift", location: "Co. Roscommon", desc: "Precision lifting for residential build" },
  { img: projectAgri, title: "Agricultural Shed Installation", location: "Co. Galway", desc: "Crane hire for farm building project" },
];

const testimonials = [
  { text: "Professional service and very reliable on site.", author: "Contractor", location: "Westmeath" },
  { text: "Great communication and safe lifting throughout the project.", author: "Builder", location: "Roscommon" },
  { text: "Highly recommend for crane hire in the Midlands.", author: "Developer", location: "Galway" },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative min-h-[85vh] flex items-center">
      <div className="absolute inset-0">
        <img src={heroCrane} alt="Mobile crane lifting steel beams on construction site" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-secondary/40" />
      </div>
      <div className="container relative z-10 py-20">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl text-secondary-foreground leading-tight mb-4">
            Professional Crane Hire <span className="text-primary">You Can Rely On</span>
          </h1>
          <p className="text-lg md:text-xl text-secondary-foreground/80 mb-8 font-body normal-case">
            Safe &amp; Reliable Lifting Services Across Roscommon, Westmeath &amp; Surrounding Counties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded bg-primary px-8 py-3.5 font-heading text-sm font-semibold text-primary-foreground transition hover:brightness-110"
            >
              REQUEST A QUOTE <ChevronRight className="h-4 w-4" />
            </Link>
            <a
              href="tel:0868696005"
              className="inline-flex items-center justify-center gap-2 rounded border-2 border-primary px-8 py-3.5 font-heading text-sm font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              <Phone className="h-4 w-4" /> CALL 086 869 6005
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* Services */}
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <h2 className="text-3xl md:text-4xl text-center mb-4">Our <span className="text-primary">Services</span></h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto normal-case">
          Professional crane hire and lifting solutions for every project requirement.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title} className="group rounded-lg border bg-card p-6 transition hover:shadow-lg hover:border-primary/40">
              <s.icon className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground normal-case">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Safe & Precision */}
    <section className="py-16 md:py-20 bg-secondary">
      <div className="container text-center max-w-3xl">
        <ShieldCheck className="h-12 w-12 text-primary mx-auto mb-6" />
        <h2 className="text-3xl md:text-4xl text-secondary-foreground mb-6">
          Safe &amp; Precision <span className="text-primary">Lifting Solutions</span>
        </h2>
        <p className="text-secondary-foreground/80 mb-8 normal-case leading-relaxed">
          Cruise Crane Hire delivers safe, efficient and precise lifting services for residential, commercial and agricultural projects. Every lift is carried out with careful planning and professional expertise to ensure smooth and secure site operations.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded bg-primary px-8 py-3.5 font-heading text-sm font-semibold text-primary-foreground transition hover:brightness-110"
        >
          SPEAK TO OUR CRANE HIRE TEAM <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <h2 className="text-3xl md:text-4xl text-center mb-12">
          Why Choose <span className="text-primary">Cruise Crane Hire</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
          {whyUs.map((item) => (
            <div key={item} className="flex items-center gap-3 rounded bg-card border p-4">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <span className="text-sm font-semibold normal-case">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Areas We Cover */}
    <section className="py-16 md:py-20 bg-muted">
      <div className="container text-center">
        <MapPin className="h-10 w-10 text-primary mx-auto mb-4" />
        <h2 className="text-3xl md:text-4xl mb-8">Areas <span className="text-primary">We Cover</span></h2>
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {counties.map((c) => (
            <span key={c} className="rounded bg-primary px-5 py-2.5 font-heading text-sm font-semibold text-primary-foreground">
              {c.toUpperCase()}
            </span>
          ))}
        </div>
        <p className="text-muted-foreground normal-case max-w-lg mx-auto">
          We travel daily across surrounding counties to support construction and lifting projects.
        </p>
      </div>
    </section>

    {/* Recent Projects */}
    <section className="py-16 md:py-24 bg-background">
      <div className="container">
        <h2 className="text-3xl md:text-4xl text-center mb-12">Recent <span className="text-primary">Projects</span></h2>
        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((p) => (
            <div key={p.title} className="group overflow-hidden rounded-lg border bg-card shadow-sm hover:shadow-lg transition">
              <div className="overflow-hidden h-56">
                <img src={p.img} alt={p.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <h3 className="text-lg mb-1">{p.title} – <span className="text-primary">{p.location}</span></h3>
                <p className="text-sm text-muted-foreground normal-case">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16 md:py-20 bg-secondary">
      <div className="container">
        <h2 className="text-3xl md:text-4xl text-center text-secondary-foreground mb-12">
          What Our <span className="text-primary">Clients Say</span>
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <div key={i} className="rounded-lg bg-secondary-foreground/5 p-6 border border-secondary-foreground/10">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-secondary-foreground/90 italic mb-4 normal-case">"{t.text}"</p>
              <p className="font-heading text-sm text-primary">– {t.author}, {t.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Final CTA */}
    <section className="py-16 md:py-20 bg-primary">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl text-primary-foreground mb-4">Need Professional Crane Hire?</h2>
        <p className="text-primary-foreground/80 mb-8 text-lg normal-case font-body">Contact Cruise Crane Hire Today.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href="tel:0868696005"
            className="inline-flex items-center gap-2 rounded bg-secondary px-8 py-3.5 font-heading text-sm font-semibold text-secondary-foreground transition hover:brightness-125"
          >
            <Phone className="h-4 w-4" /> CALL 086 869 6005
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded border-2 border-secondary px-8 py-3.5 font-heading text-sm font-semibold text-primary-foreground transition hover:bg-secondary hover:text-secondary-foreground"
          >
            REQUEST A QUOTE
          </Link>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-primary-foreground/70 font-body normal-case">
          <span>📞 086 869 6005</span>
          <span>✉️ cruisecranehire@gmail.com</span>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
