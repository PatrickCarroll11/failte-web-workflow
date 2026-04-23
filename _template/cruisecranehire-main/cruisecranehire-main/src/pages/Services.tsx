import {
  Construction,
  Building2,
  Tractor,
  HardHat,
  Package,
  CalendarDays,
  ChevronRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const services = [
  {
    icon: Construction,
    title: "Mobile Crane Hire",
    seo: "Mobile Crane Hire Westmeath",
    desc: "Our mobile crane hire service provides flexible crane solutions for construction and site projects across the Midlands. Whether you need a crane for a day or an extended project, we deliver on time with experienced operators.",
  },
  {
    icon: Building2,
    title: "Construction Lifting Services",
    seo: "Construction Lifting Services Midlands",
    desc: "From steel beams to roof trusses and structural components, our construction lifting services ensure safe and precise placement. We work closely with contractors to plan every lift for maximum efficiency.",
  },
  {
    icon: Tractor,
    title: "Agricultural Lifting",
    seo: "Crane Hire Roscommon",
    desc: "We support the agricultural sector with crane hire for farm buildings, machinery positioning and yard works. Our operators understand the unique requirements of rural and agricultural projects.",
  },
  {
    icon: HardHat,
    title: "Infrastructure & Civil Works",
    seo: "Crane Hire Ireland",
    desc: "Precise lifting for groundwork, civil engineering and infrastructure projects. We provide professional crane support for public and private infrastructure developments across multiple counties.",
  },
  {
    icon: Package,
    title: "Plant & Equipment Lifts",
    seo: "Crane Hire Roscommon",
    desc: "Safe handling and positioning of heavy machinery, generators, tanks and industrial equipment. Every lift is carefully planned to ensure safety and efficiency.",
  },
  {
    icon: CalendarDays,
    title: "Flexible Hire Options",
    seo: "Crane Hire Ireland",
    desc: "We offer short and long-term crane hire options tailored to your project timeline and budget. Competitive rates with reliable scheduling you can depend on.",
  },
];

const Services = () => (
  <Layout>
    {/* Hero */}
    <section className="bg-secondary py-16 md:py-24">
      <div className="container">
        <h1 className="text-4xl md:text-5xl text-secondary-foreground mb-4">
          Our <span className="text-primary">Services</span>
        </h1>
        <p className="text-secondary-foreground/80 max-w-2xl normal-case text-lg">
          Cruise Crane Hire provides a full range of professional lifting services for construction, agricultural and
          infrastructure projects across the Midlands.
        </p>
      </div>
    </section>

    {/* Services list */}
    <section className="py-16 md:py-24 bg-background">
      <div className="container space-y-12">
        {services.map((s, i) => (
          <div
            key={s.title}
            className={`flex flex-col md:flex-row gap-6 items-start p-6 md:p-8 rounded-lg border bg-card`}
          >
            <div className="shrink-0 flex items-center justify-center h-16 w-16 rounded bg-primary/10">
              <s.icon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl mb-1">{s.title}</h2>
              <p className="text-xs text-muted-foreground mb-3 font-heading">{s.seo}</p>
              <p className="text-muted-foreground normal-case leading-relaxed">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Key focus */}
    <section className="py-16 md:py-20 bg-muted">
      <div className="container">
        <h2 className="text-3xl md:text-4xl text-center mb-10">
          Our <span className="text-primary">Commitment</span>
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
          {["Safety Compliance", "Professional Operation", "Reliable Scheduling", "Competitive Pricing"].map((item) => (
            <div key={item} className="flex items-center gap-3 rounded bg-card border p-4">
              <ShieldCheck className="h-5 w-5 text-primary shrink-0" />
              <span className="text-sm font-semibold normal-case">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-16 bg-primary">
      <div className="container text-center">
        <h2 className="text-3xl text-primary-foreground mb-4">Ready to Discuss Your Project?</h2>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded bg-secondary px-8 py-3.5 font-heading text-sm font-semibold text-secondary-foreground transition hover:brightness-125"
        >
          GET A FREE QUOTE <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  </Layout>
);

export default Services;
