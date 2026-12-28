import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Megaphone,
  ShieldCheck,
  Sparkles,
  Phone,
} from "lucide-react";

const services = [
  {
    title: "Web Development",
    description: "Fast, accessible, SEO-ready websites.",
    icon: Code2,
  },
  {
    title: "AI & Automation",
    description: "Practical AI workflows for your business.",
    icon: Bot,
  },
  {
    title: "Digital Growth",
    description: "SEO, performance marketing and conversion.",
    icon: Megaphone,
  },
  {
    title: "Cloud & Security",
    description: "Reliable infrastructure and protection.",
    icon: Cloud,
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-950 pt-24 sm:pt-28 lg:pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.18),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(14,165,233,0.12),transparent_32%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid min-h-[620px] items-center gap-12 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:py-20">
          <div className="max-w-3xl text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-100">
              <Sparkles className="h-4 w-4 text-blue-300" />
              IT, AI and growth solutions for modern businesses
            </div>

            <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Build smarter.
              <span className="block text-blue-400">Scale with confidence.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg lg:mx-0 lg:text-xl">
              Tech Vexor combines software engineering, AI automation, cloud infrastructure,
              cybersecurity, and performance marketing to deliver clear business outcomes.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-500"
              >
                Get a free consultation
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-6 font-semibold text-white transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                Explore services
              </Link>
            </div>

            <a
              href="tel:+917895849990"
              className="mt-6 inline-flex items-center gap-3 text-sm text-slate-300 sm:hidden"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/20 bg-emerald-400/10">
                <Phone className="h-4 w-4 text-emerald-300" />
              </span>
              <span>
                <span className="block text-xs text-slate-400">Call us</span>
                <span className="font-semibold text-white">+91 78958 49990</span>
              </span>
            </a>

            <div className="mt-10 hidden items-center gap-6 text-sm text-slate-400 sm:flex sm:justify-center lg:justify-start">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                Secure delivery
              </span>
              <span>Custom solutions</span>
              <span>Ongoing support</span>
            </div>
          </div>

          <div className="mx-auto w-full max-w-xl">
            <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-3 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-4">
              <div className="rounded-xl border border-white/10 bg-slate-900/80 p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-300">
                      Our expertise
                    </p>
                    <h2 className="mt-1 text-xl font-bold text-white">Technology that works</h2>
                  </div>
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-blue-400" />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <Link
                        key={service.title}
                        to="/services"
                        className="group rounded-xl border border-white/[0.08] bg-white/[0.035] p-4 transition hover:-translate-y-0.5 hover:border-blue-400/30 hover:bg-white/[0.06]"
                      >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-blue-400/20 bg-blue-400/10">
                          <Icon className="h-5 w-5 text-blue-300" />
                        </div>
                        <h3 className="font-semibold text-white">{service.title}</h3>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{service.description}</p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
