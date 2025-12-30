import Link from 'next/link';
import { Calculator, TrendingUp, PiggyBank, Home, CreditCard, DollarSign } from 'lucide-react';

export const metadata = {
  title: 'Free Financial Tools & Calculators',
  description: 'Free financial calculators for salary, investments, budgeting, and loans. Tools designed for tech professionals.',
};

export default function ToolsPage() {
  const tools = [
    {
      name: 'Salary Calculator',
      description: 'Compare tech job salaries across cities with cost of living adjustments',
      icon: DollarSign,
      href: '/tools/salary-calculator',
      color: 'bg-blue-500',
      popular: true,
    },
    {
      name: 'Investment Return Calculator',
      description: 'Calculate compound interest and investment growth over time',
      icon: TrendingUp,
      href: '/tools/investment-calculator',
      color: 'bg-green-500',
      popular: true,
    },
    {
      name: 'Budget Planner',
      description: 'Create a 50/30/20 budget plan and track your expenses',
      icon: PiggyBank,
      href: '/tools/budget-planner',
      color: 'bg-purple-500',
      popular: true,
    },
    {
      name: 'Loan Calculator',
      description: 'Calculate monthly payments and total interest for any loan',
      icon: CreditCard,
      href: '/tools/loan-calculator',
      color: 'bg-orange-500',
      popular: false,
    },
    {
      name: 'Mortgage Affordability',
      description: 'Find out how much house you can afford based on your income',
      icon: Home,
      href: '/tools/mortgage-calculator',
      color: 'bg-red-500',
      popular: false,
    },
    {
      name: 'Stock Options Calculator',
      description: 'Calculate the potential value of your stock options and RSUs',
      icon: Calculator,
      href: '/tools/stock-options-calculator',
      color: 'bg-indigo-500',
      popular: true,
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white py-20">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6">Free Financial Tools</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            Professional-grade financial calculators and tools designed specifically 
            for tech professionals. All tools are 100% free and require no signup.
          </p>
        </div>
      </section>

      {/* Tools Grid */}
      <section className="container-custom py-16">
        {/* Popular Tools */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-8">Popular Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.filter(tool => tool.popular).map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="group bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`${tool.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-gray-600">
                    {tool.description}
                  </p>
                  <div className="mt-6 text-primary-600 font-semibold group-hover:translate-x-2 transition-transform inline-block">
                    Use Tool →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* All Tools */}
        <div>
          <h2 className="text-3xl font-bold mb-8">All Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tools.filter(tool => !tool.popular).map((tool) => {
              const Icon = tool.icon;
              return (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="group bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-all duration-300"
                >
                  <div className={`${tool.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                    {tool.name}
                  </h3>
                  <p className="text-gray-600">
                    {tool.description}
                  </p>
                  <div className="mt-6 text-primary-600 font-semibold group-hover:translate-x-2 transition-transform inline-block">
                    Use Tool →
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Why Use Our Tools?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="text-4xl mb-4">✓</div>
              <h3 className="text-xl font-bold mb-2">100% Free</h3>
              <p className="text-gray-600">
                No hidden fees, no credit card required, no signup needed
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2">Private & Secure</h3>
              <p className="text-gray-600">
                All calculations happen in your browser. We don't store your data
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-2">Tech-Focused</h3>
              <p className="text-gray-600">
                Designed specifically for tech professionals and their unique needs
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

