import { Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import Layout from "@/components/Layout";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: "", phone: "", company: "", county: "", liftType: "", projectDate: "", message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({ title: "Quote Request Sent", description: "We'll be in touch shortly." });
    setForm({ name: "", phone: "", company: "", county: "", liftType: "", projectDate: "", message: "" });
  };

  const inputClass = "w-full rounded border bg-card px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary normal-case font-body";

  return (
    <Layout>
      <section className="bg-secondary py-16 md:py-24">
        <div className="container">
          <h1 className="text-4xl md:text-5xl text-secondary-foreground mb-4">
            Contact <span className="text-primary">Cruise Crane Hire</span>
          </h1>
          <p className="text-secondary-foreground/80 max-w-2xl normal-case text-lg">
            Free Quotes Available — Get in touch to discuss your project.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container grid gap-12 lg:grid-cols-2">
          {/* Contact info */}
          <div>
            <h2 className="text-2xl mb-6">Get In <span className="text-primary">Touch</span></h2>
            <div className="space-y-5 mb-10">
              <a href="tel:0868696005" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                <div className="flex items-center justify-center h-10 w-10 rounded bg-primary/10">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <span className="font-semibold normal-case">086 869 6005</span>
              </a>
              <a href="mailto:cruisecranehire@gmail.com" className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                <div className="flex items-center justify-center h-10 w-10 rounded bg-primary/10">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <span className="font-semibold normal-case">cruisecranehire@gmail.com</span>
              </a>
              <div className="flex items-start gap-3">
                <div className="flex items-center justify-center h-10 w-10 rounded bg-primary/10 shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span className="normal-case">Hillcrest House, Ballydangan, Athlone, Co. Roscommon, Ireland</span>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-lg border bg-muted h-64 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-heading text-sm">ATHLONE, CO. ROSCOMMON</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 className="text-2xl mb-6">Request a <span className="text-primary">Quote</span></h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input required placeholder="Name *" className={inputClass} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={100} />
              <input required placeholder="Phone *" type="tel" className={inputClass} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} maxLength={20} />
              <input placeholder="Company Name" className={inputClass} value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} maxLength={100} />
              <input placeholder="County" className={inputClass} value={form.county} onChange={(e) => setForm({ ...form, county: e.target.value })} maxLength={50} />
              <input placeholder="Type of Lift Required" className={inputClass} value={form.liftType} onChange={(e) => setForm({ ...form, liftType: e.target.value })} maxLength={200} />
              <input placeholder="Project Date" type="date" className={inputClass} value={form.projectDate} onChange={(e) => setForm({ ...form, projectDate: e.target.value })} />
              <textarea placeholder="Message" rows={4} className={inputClass + " resize-none"} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} maxLength={1000} />
              <button
                type="submit"
                className="w-full rounded bg-primary px-8 py-3.5 font-heading text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                SEND QUOTE REQUEST
              </button>
            </form>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
