import { Brain, Cloud, Database, BarChart3 } from "lucide-react";

const highlights = [
  {
    icon: Brain,
    title: "Machine Learning",
    description:
      "Building predictive models with scikit-learn, CNNs, and computer vision for healthcare and HR analytics.",
  },
  {
    icon: Cloud,
    title: "Cloud & BI",
    description:
      "Deploying AI applications on Azure while building executive Power BI dashboards with DAX.",
  },
  {
    icon: Database,
    title: "Data Engineering",
    description:
      "Supporting ETL pipelines, data warehouses, Oracle databases, and Linux-based reporting environments.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Delivery",
    description:
      "Turning complex data into reporting insights using SQL, Databricks, Elastic Stack, and Agile delivery.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-4 text-sm font-medium tracking-widest text-accent uppercase">
          About Me
        </div>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          Background
        </h2>

        <div className="mb-16 max-w-3xl">
          <p className="mb-4 leading-relaxed text-muted-foreground">
            I am a Junior Data Engineer, Data Scientist, BI and Cloud Engineer
            with practical experience gained through a completed Graduate Data
            Scientist contract at Sambe Consulting and a current Data Reporting
            and Analytics internship at Faranani Doctec.
          </p>
          <p className="mb-8 leading-relaxed text-muted-foreground">
            My experience includes Python, SQL, Power BI, Azure, machine
            learning, computer vision, ETL pipelines, data warehousing, Oracle,
            Linux, Microsoft Fabric, and Databricks. I build predictive and
            explainable AI solutions, executive dashboards, and enterprise
            reports through responsive, data-driven and Agile project delivery.
          </p>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">
                Programming & Languages
              </h4>
              <p className="text-sm text-muted-foreground">
                Python, SQL (MS SQL Server, MySQL, Oracle), R Studio, C#,
                JavaScript, HTML, CSS
              </p>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">
                BI & Visualization
              </h4>
              <p className="text-sm text-muted-foreground">
                Power BI, DAX, executive dashboards, Magellan Analytics Designer
              </p>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">
                Data Management & ETL
              </h4>
              <p className="text-sm text-muted-foreground">
                SSIS, data warehousing, data modeling, Databricks, Elastic Stack
              </p>
            </div>
            <div>
              <h4 className="mb-2 text-sm font-semibold text-foreground">
                Cloud & Machine Learning
              </h4>
              <p className="text-sm text-muted-foreground">
                Azure, Microsoft Fabric, scikit-learn, computer vision,
                Grad-CAM, Flask REST APIs
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/50 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-lg bg-accent/10 p-3">
                <item.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="mb-2 text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
