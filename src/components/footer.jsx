
import React from 'react';
import Link from "next/link";
import Logo from "./logo";
import { getCategories } from "@/lib/data";
import { Twitter, Instagram, Youtube, Twitch } from 'lucide-react';

const FooterBackground = () => (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-0 flex items-end justify-center">
        <svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMid slice" className="absolute w-full h-auto text-black opacity-20">
            <path fill="currentColor" fillOpacity="1" d="M0,192L48,176C96,160,192,128,288,133.3C384,139,480,181,576,186.7C672,192,768,160,864,138.7C960,117,1056,107,1152,117.3C1248,128,1344,160,1392,176L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
    </div>
)

const Footer = async () => {
  const currentYear = new Date().getFullYear();
  const allCategories = await getCategories();
  const categories = allCategories.slice(0, 8); // Get first 8 categories for the footer

  const socialLinks = [
    { icon: <Twitter />, href: "#", name: "Twitter" },
    { icon: <Instagram />, href: "#", name: "Instagram" },
    { icon: <Youtube />, href: "#", name: "Youtube" },
    { icon: <Twitch />, href: "#", name: "Twitch" },
  ];
  
  const infoLinks = ["Help & Support", "Careers", "Advertising", "App", "Fancentro", "Trust & Safety"];
  const discoverLinks = [
      {title: "Porn Videos", href: "/"},
      {title: "Categories", href: "/categories"},
      {title: "Live Cams", href: "/live-cams"},
      {title: "Pornstars", href: "/pornstars"},
      {title: "Photos & Gifs", href: "/photos-and-gifs"},
      {title: "Fuck Now", href: "/fuck-now"},
  ];
  const communityLinks = ["Blog", "Awards", "Insights", "Sexual Wellness"];

  return (
      <footer className="bg-background text-muted-foreground relative overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-pink-500 to-accent" />
        <FooterBackground />
        <div className="container max-w-screen-2xl mx-auto py-12 px-4 relative z-10">
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {/* Column 1: Logo and Socials */}
              <div className="lg:col-span-2 space-y-6">
                <Logo />
                <p className="text-sm text-muted-foreground max-w-sm">
                  The ultimate destination for high-quality adult entertainment. Explore thousands of videos, photos, and live cams from your favorite creators.
                </p>
                <div className="flex space-x-4">
                    {socialLinks.map((social) => (
                        <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-accent">
                            {React.cloneElement(social.icon, { className: 'w-6 h-6' })}
                        </Link>
                    ))}
                </div>
              </div>

              {/* Column 2: Discover */}
              <div>
                <h3 className="font-bold text-foreground text-lg mb-4">Discover</h3>
                <ul className="space-y-2">
                  {discoverLinks.map((link) => (
                    <li key={link.title}>
                      <Link href={link.href} className="hover:text-accent hover:underline text-sm">{link.title}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Community */}
              <div>
                <h3 className="font-bold text-foreground text-lg mb-4">Community</h3>
                <ul className="space-y-2">
                  {communityLinks.map((link) => (
                    <li key={link}>
                      <Link href="#" className="hover:text-accent hover:underline text-sm">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Categories */}
              <div>
                <h3 className="font-bold text-foreground text-lg mb-4">Categories</h3>
                <ul className="space-y-2">
                  {categories.map((cat) => (
                    <li key={cat.id}>
                      <Link href={`/categories/${cat.slug}`} className="hover:text-accent hover:underline text-sm">{cat.name}</Link>
                    </li>
                  ))}
                  <li>
                    <Link href="/categories" className="hover:text-accent text-sm font-bold">View All...</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-muted-foreground">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4">
                <Link href="#" className="hover:text-accent">Terms of Service</Link>
                <Link href="#" className="hover:text-accent">Privacy Policy</Link>
                <Link href="#" className="hover:text-accent">DMCA</Link>
                <Link href="#" className="hover:text-accent">2257</Link>
                <Link href="#" className="hover:text-accent">Parental Controls</Link>
                <Link href="#" className="hover:text-accent">Content Creators</Link>
                <Link href="#" className="hover:text-accent">Advertise</Link>
            </div>
            <p>&copy; {currentYear} desisex.app. All rights reserved.</p>
          </div>
        </div>
      </footer>
  );
};

export default Footer;
