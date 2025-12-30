import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    Categories: [
      { name: 'Finance', href: '/blog?category=finance' },
      { name: 'Tech Reviews', href: '/blog?category=tech-reviews' },
      { name: 'Investing', href: '/blog?category=investing' },
      { name: 'Career', href: '/blog?category=career' },
    ],
    Resources: [
      { name: 'Tools', href: '/tools' },
      { name: 'About Us', href: '/about' },
      { name: 'Contact', href: '/contact' },
      { name: 'Privacy Policy', href: '/privacy' },
    ],
    Tools: [
      { name: 'Salary Calculator', href: '/tools/salary-calculator' },
      { name: 'Investment Calculator', href: '/tools/investment-calculator' },
      { name: 'Budget Planner', href: '/tools/budget-planner' },
      { name: 'Loan Calculator', href: '/tools/loan-calculator' },
    ],
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center mb-4">
              <span className="text-2xl font-bold text-primary-400">FinTech</span>
              <span className="text-2xl font-bold text-secondary-400">Pro</span>
            </Link>
            <p className="text-sm text-gray-400 mb-4">
              Smart Finance for Tech Professionals. Expert advice on personal finance, investing, and tech tools.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-400 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm hover:text-primary-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {currentYear} FinTech Pro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

