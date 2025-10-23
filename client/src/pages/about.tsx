import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Brain, Database, Zap, Shield, Users, TrendingUp } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <Link href="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary">
              <span className="text-lg font-bold text-primary-foreground">L+</span>
            </div>
            <span className="text-xl font-bold">LeadIQ+</span>
          </div>
        </div>
      </nav>

      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h1 className="mb-6 text-4xl font-bold">About LeadIQ+</h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Revolutionizing lead generation with AI-powered intelligence and data-driven insights.
          </p>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Our Mission</h2>
            <p className="mx-auto max-w-3xl text-muted-foreground">
              LeadIQ+ empowers businesses to identify and prioritize high-value leads using advanced AI technology.
              We combine machine learning, data enrichment, and intelligent scoring to help sales teams focus on
              the most promising opportunities, ultimately driving better conversion rates and revenue growth.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Core Functionality</h2>
            <p className="text-muted-foreground">
              Everything you need to transform your lead generation process
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Brain,
                title: "AI Lead Scoring",
                description: "Advanced machine learning models analyze company data to predict lead quality and potential value.",
              },
              {
                icon: Database,
                title: "Data Enrichment",
                description: "Automatically gather and integrate additional company information from multiple sources.",
              },
              {
                icon: Zap,
                title: "Real-time Processing",
                description: "Instant scoring and insights with efficient concurrent data processing.",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description: "Enterprise-grade security with data privacy protection and compliance.",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description: "Share insights and collaborate on lead prioritization across your sales team.",
              },
              {
                icon: TrendingUp,
                title: "Performance Analytics",
                description: "Track conversion rates and ROI with comprehensive analytics and reporting.",
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex flex-col items-center text-center p-6 border rounded-lg hover:shadow-lg transition-shadow">
                  <feature.icon className="mb-4 h-12 w-12 text-primary" />
                  <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Technologies Used</h2>
            <p className="text-muted-foreground">
              Built with modern, scalable technologies for optimal performance
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Backend</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• FastAPI - High-performance async web framework</li>
                <li>• SQLAlchemy - Modern Python ORM</li>
                <li>• SQLite - Lightweight, file-based database</li>
                <li>• Hugging Face Transformers - State-of-the-art NLP models</li>
                <li>• Pandas - Data manipulation and analysis</li>
                <li>• ReportLab - PDF generation</li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Frontend</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• React - Component-based UI library</li>
                <li>• TypeScript - Type-safe JavaScript</li>
                <li>• Tailwind CSS - Utility-first styling</li>
                <li>• Framer Motion - Smooth animations</li>
                <li>• Vite - Fast build tool and dev server</li>
                <li>• shadcn/ui - Modern component library</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="container mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold">Benefits for Businesses</h2>
            <p className="text-muted-foreground">
              Transform your sales process with AI-powered lead intelligence
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Increased Conversion Rates</h3>
                  <p className="text-sm text-muted-foreground">
                    Focus on high-quality leads with proven potential, resulting in 2-3x higher conversion rates.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Time Savings</h3>
                  <p className="text-sm text-muted-foreground">
                    Automate lead qualification and reduce manual research time by up to 80%.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Team Productivity</h3>
                  <p className="text-sm text-muted-foreground">
                    Enable your sales team to focus on closing deals rather than lead research.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Data-Driven Decisions</h3>
                  <p className="text-sm text-muted-foreground">
                    Make informed decisions backed by AI analysis and comprehensive lead insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="border-t">
        <div className="container mx-auto px-6 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-4 text-3xl font-bold">Ready to Get Started?</h2>
            <p className="mx-auto mb-8 max-w-2xl text-muted-foreground">
              Join forward-thinking companies using AI to revolutionize their lead generation.
            </p>
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Start Using LeadIQ+
                <ArrowLeft className="h-5 w-5 rotate-180" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
