// src/pages/AboutUs.jsx
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Shield, Armchair, Gem } from "lucide-react";
import { Button } from "../components/ui/button";
import PageHero from "../components/PageHero";

// Images
import heroImage from "../assets/aboutus/hero-furniture.jpg";
import craftsmanshipImage from "../assets/aboutus/craftsmanship.jpg";
import materialsImage from "../assets/aboutus/materials.jpg";
import premiumsection from "../assets/Products/premiumsection.png"

const AboutUs = () => {
  const stats = [
    { number: "15K+", label: "Happy Customers" },
    { number: "2,500", label: "Products Curated" },
    { number: "50+", label: "Expert Designers" },
    { number: "7", label: "Years of Excellence" },
  ];

  const values = [
    {
      icon: Leaf,
      title: "Responsible Materials",
      description:
        "We source hardwoods, fabrics, and finishes that feel rich, last longer, and support conscious production choices.",
    },
    {
      icon: Gem,
      title: "Premium Curation",
      description:
        "Every collection is curated to balance statement design, everyday utility, and a refined furniture-shopping experience.",
    },
    {
      icon: Shield,
      title: "Built to Endure",
      description:
        "From frame strength to finishing detail, we choose furniture with durability, comfort, and after-sales confidence in mind.",
    },
    {
      icon: Armchair,
      title: "Comfort-Led Styling",
      description:
        "We believe premium interiors should feel as good as they look, with layouts and pieces made for real daily living.",
    },
  ];

  return (
    <div className="min-h-screen bg-transparent pb-12 text-primary">
  

      {/* Hero Section */}
      <section className="site-shell">
        <div className="relative mt-6 flex min-h-[78vh] items-center overflow-hidden rounded-[34px] border border-[#d9c8b4] shadow-[0_24px_70px_rgba(56,40,24,0.10)]">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="HEKTO furniture showroom"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1d312a]/92 via-[#304d42]/74 to-[rgba(33,25,17,0.22)]" />
        </div>
        <div className="container relative z-10 px-6 py-20 text-white md:px-10">
          <div className="max-w-2xl ">
            <span className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm uppercase tracking-[0.3em] text-[#e3c08f] ">
              Est. 2025
            </span>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl leading-tight mb-6">
              Crafting Spaces,
              <br />
              <span className="text-[#e7c188]">Creating Stories</span>
            </h1>
            <p className="font-body text-lg md:text-xl leading-relaxed max-w-xl">
              At HEKTO, we believe furniture is more than just objects — it's the
              foundation of your home's story. Every piece we curate is designed
              to inspire, comfort, and endure.
            </p>
          </div>
        </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="site-shell">
        <div className="mt-10 rounded-[30px] bg-[linear-gradient(135deg,#20352d_0%,#2c4a3f_60%,#8a633d_100%)] py-16 shadow-[0_18px_50px_rgba(52,37,21,0.10)]">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="font-heading text-4xl md:text-5xl lg:text-6xl text-[#e6c08b] mb-2">
                  {stat.number}
                </div>
                <div className="text-white/80 font-body text-sm md:text-base uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
        </div>
      </section>


        {/* Values Section */}
      <section className="site-shell py-20 md:py-24">
        <div className="section-shell px-4 py-12 md:px-8 md:py-16">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16 ">
            <span className="inline-block text-[#8a633d] font-body text-sm uppercase tracking-[0.3em] mb-4">
              Our Values
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
              What Drives Us Forward
            </h2>
            <p className="text-muted-foreground font-body text-lg">
              Our commitment to excellence goes beyond beautiful furniture — it's
              woven into everything we do.
            </p>
          </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="group premium-panel p-8 transition-all duration-300 ease-in-out hover:-translate-y-2"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[linear-gradient(135deg,#234038_0%,#406253_100%)] transition-all duration-300 ease-in-out group-hover:scale-105">
                <value.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-heading mb-3 text-xl text-primary">
                {value.title}
              </h3>
              <p className="font-body leading-relaxed text-left tracking-wide text-[#6f5d49]">
                {value.description}
              </p>
            </div>
          ))}
      </div>
        </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="site-shell">
        <div className="section-shell px-4 py-20 md:px-8 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-20">
            <div className="order-2 lg:order-1">
              <span className="inline-block text-[#8a633d] font-body text-sm uppercase tracking-[0.3em] mb-4">
                Our Story
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
                From Passion to Purpose
              </h2>
              <div className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed">
                <p>
                  HEKTO was born from a simple belief: everyone deserves a home
                  that reflects their unique story. What started in 2025 as a
                  small curated collection has grown into a beloved destination
                  for discerning homeowners.
                </p>
                <p>
                  Our founders, passionate about design and sustainability, set
                  out to bridge the gap between premium craftsmanship and
                  accessible luxury. Today, we continue that mission by
                  partnering with artisans and manufacturers who share our
                  vision.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="relative">
                <img
                  src={craftsmanshipImage}
                  alt="Craftsmanship"
                  className="h-64 w-full rounded-[26px] object-cover shadow-[0_18px_50px_rgba(56,40,24,0.10)] md:h-72 lg:h-80"
                />
                <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-[24px] bg-[#d7bb93]/40 -z-10" />
                <div className="absolute -top-6 -right-6 h-24 w-24 rounded-[20px] border-2 border-[#d7bb93]/40 -z-10" />
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <div className="relative">
                <img
                  src={materialsImage}
                  alt="Premium Materials"
                  className="w-full h-64 md:h-72 lg:h-80 rounded-lg shadow-elevated object-cover"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary/10 rounded-lg -z-10" />
              </div>
            </div>
            <div>
              <span className="inline-block text-[#8a633d] font-body text-sm uppercase tracking-[0.3em] mb-4">
                Our Commitment
              </span>
              <h2 className="font-heading text-4xl md:text-5xl text-primary mb-6">
                Premium Materials, Conscious Choices
              </h2>
              <div className="space-y-4 text-muted-foreground font-body text-lg leading-relaxed">
                <p>
                  Every piece of furniture tells a story through its materials.
                  We source premium hardwoods from certified sustainable forests,
                  upholstery from ethical suppliers, and finishes that are both
                  durable and eco-friendly.
                </p>
                <p>
                  Our quality control process ensures that each item meets our
                  rigorous standards before it reaches your home. Because we
                  believe that true luxury lies in longevity.
                </p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

    

      {/* CTA Section */}
      <div className="site-shell">
      <section
        className="relative overflow-hidden rounded-[34px] py-20 md:py-28"
        style={{
         backgroundImage: `url(${premiumsection})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay for contrast */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(35,64,56,0.95)_0%,rgba(44,74,63,0.90)_45%,rgba(180,123,57,0.88)_100%)]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(28,18,10,0.25),transparent_34%)]"></div>

        <div className="container relative z-10 text-center px-4">
          <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#f1d7b0]">
            Design support
          </span>
          <h2 className="font-heading mt-5 text-4xl md:text-5xl text-white mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-white/80 font-body text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Discover our curated collection of furniture that combines timeless
            design with modern comfort. Your dream home is just a click away.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/product">
              <Button
                variant="outline"
                size="lg"
                className="border-white bg-white text-primary hover:bg-[#f2dcc0] hover:text-primary transition-all duration-300"
              >
                Explore Collection
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>

            <Link to="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-white/50 bg-transparent text-white hover:bg-white hover:text-primary transition-all duration-300"
              >
                Contact Us
              </Button>
            </Link>
          </div>

        </div>
      </section>
      </div>
    </div>
  );
};

export default AboutUs;
