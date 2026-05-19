import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Assignment from '@mui/icons-material/Assignment';
import CheckCircle from '@mui/icons-material/CheckCircle';
import Group from '@mui/icons-material/Group';
import Speed from '@mui/icons-material/Speed';
import ArrowForward from '@mui/icons-material/ArrowForward';
import Star from '@mui/icons-material/Star';
import { Button } from '@/components/ui/button';

const features = [
  { icon: <Assignment sx={{ fontSize: 32 }} />, title: 'Project Submissions', desc: 'Students submit projects with team details and descriptions in a streamlined workflow.' },
  { icon: <CheckCircle sx={{ fontSize: 32 }} />, title: 'Multi-Level Approval', desc: 'Guide review followed by HOD final approval ensures quality at every stage.' },
  { icon: <Group sx={{ fontSize: 32 }} />, title: 'Team Management', desc: 'Build teams of up to 4 members with easy add and remove controls.' },
  { icon: <Speed sx={{ fontSize: 32 }} />, title: 'Real-Time Tracking', desc: 'Track approval progress with a visual timeline from submission to completion.' },
];

const stats = [
  { value: '500+', label: 'Projects Managed' },
  { value: '120+', label: 'Active Guides' },
  { value: '98%', label: 'Approval Rate' },
  { value: '15+', label: 'Departments' },
];

const testimonials = [
  { name: 'Priya Sharma', role: 'Computer Science Student', text: 'ProjectHub made submitting my final year project incredibly smooth. The approval tracking saved me so many follow-up visits!', rating: 5 },
  { name: 'Dr. Rajesh Kumar', role: 'Project Guide', text: 'Managing 30+ student projects was chaotic before. Now I review, comment, and approve — all from one dashboard.', rating: 5 },
  { name: 'Prof. Anita Desai', role: 'Head of Department', text: 'Complete visibility into project statuses across the department. This is exactly what we needed.', rating: 5 },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5 } } };

const Index = () => (
  <div className="min-h-screen bg-background">
    {/* Nav */}
    <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
            <Assignment className="text-primary-foreground" sx={{ fontSize: 20 }} />
          </div>
          <span className="font-display text-xl font-bold text-foreground">ProjectHub</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link to="/signup">
            <Button size="sm" className="gap-1.5">Get Started <ArrowForward sx={{ fontSize: 16 }} /></Button>
          </Link>
        </div>
      </div>
    </nav>

    {/* Hero */}
    <section className="pt-32 pb-20 px-6">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <Star sx={{ fontSize: 16 }} /> Trusted by 50+ institutions
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-foreground leading-tight mb-6">
            Streamline Your<br />
            <span className="gradient-text">Project Approvals</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            A modern platform for students, guides, and department heads to manage project submissions, reviews, and approvals — all in one place.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="h-12 px-8 text-base gap-2">
                Start Free <ArrowForward sx={{ fontSize: 18 }} />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="h-12 px-8 text-base">
                View Demo
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20 max-w-3xl mx-auto"
          variants={container} initial="hidden" animate="show"
        >
          {stats.map(s => (
            <motion.div key={s.label} variants={item} className="stat-card text-center">
              <div className="text-3xl font-display font-bold text-primary">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 px-6 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Everything You Need</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">A complete toolkit for managing the entire project approval lifecycle.</p>
        </div>
        <motion.div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {features.map(f => (
            <motion.div key={f.title} variants={item} className="glass-card p-6 hover:shadow-lg transition-shadow duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-5">{f.icon}</div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* How it works */}
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-muted-foreground text-lg">Three simple steps to get your project approved.</p>
        </div>
        <div className="space-y-0">
          {[
            { step: '01', title: 'Submit Your Project', desc: 'Students create a project, add team members, and submit for review.' },
            { step: '02', title: 'Guide Reviews', desc: 'Your assigned guide reviews the project and approves or requests changes.' },
            { step: '03', title: 'HOD Final Approval', desc: 'The department head gives the final sign-off on guide-approved projects.' },
          ].map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-start gap-6 py-8 border-b border-border/50 last:border-0"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-lg shrink-0">
                {s.step}
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-1">{s.title}</h3>
                <p className="text-muted-foreground">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-20 px-6 bg-secondary/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Loved by Users</h2>
          <p className="text-muted-foreground text-lg">See what students, guides, and HODs have to say.</p>
        </div>
        <motion.div className="grid md:grid-cols-3 gap-6" variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
          {testimonials.map(t => (
            <motion.div key={t.name} variants={item} className="glass-card p-6">
              <div className="flex gap-0.5 mb-4 text-warning">
                {Array.from({ length: t.rating }).map((_, i) => <Star key={i} sx={{ fontSize: 18 }} />)}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">"{t.text}"</p>
              <div>
                <div className="font-display font-semibold text-foreground text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-lg mx-auto">Join hundreds of institutions already using ProjectHub to streamline their approval workflows.</p>
          <Link to="/signup">
            <Button size="lg" className="h-12 px-10 text-base gap-2">
              Create Your Account <ArrowForward sx={{ fontSize: 18 }} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Footer */}
    <footer className="border-t border-border py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
            <Assignment className="text-primary-foreground" sx={{ fontSize: 14 }} />
          </div>
          <span className="font-display text-sm font-bold text-foreground">ProjectHub</span>
        </div>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} ProjectHub. All rights reserved.</p>
      </div>
    </footer>
  </div>
);

export default Index;
