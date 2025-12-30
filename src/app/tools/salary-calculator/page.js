'use client';

import { useState } from 'react';
import { DollarSign, MapPin, Briefcase } from 'lucide-react';

export default function SalaryCalculatorPage() {
  const [formData, setFormData] = useState({
    salary: 100000,
    city: 'san-francisco',
    experience: '5',
  });

  const cities = {
    'san-francisco': { name: 'San Francisco, CA', costIndex: 100, taxRate: 0.45 },
    'new-york': { name: 'New York, NY', costIndex: 95, taxRate: 0.43 },
    'seattle': { name: 'Seattle, WA', costIndex: 80, taxRate: 0.38 },
    'austin': { name: 'Austin, TX', costIndex: 70, taxRate: 0.35 },
    'london': { name: 'London, UK', costIndex: 90, taxRate: 0.42 },
    'toronto': { name: 'Toronto, Canada', costIndex: 75, taxRate: 0.40 },
    'sydney': { name: 'Sydney, Australia', costIndex: 85, taxRate: 0.41 },
  };

  const cityData = cities[formData.city];
  const takeHomePay = formData.salary * (1 - cityData.taxRate);
  const monthlyTakeHome = takeHomePay / 12;
  const adjustedSalary = (formData.salary / cityData.costIndex) * 70; // Normalized to Austin

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container-custom">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
              <DollarSign className="w-8 h-8 text-primary-600" />
            </div>
            <h1 className="text-4xl font-bold mb-4">Tech Salary Calculator</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Compare tech job salaries across cities with cost of living adjustments and tax estimates
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h2 className="text-2xl font-bold mb-6">Enter Your Details</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Annual Salary ($)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.salary}
                      onChange={(e) => setFormData({ ...formData, salary: parseInt(e.target.value) || 0 })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                      placeholder="100000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 appearance-none"
                    >
                      {Object.entries(cities).map(([key, city]) => (
                        <option key={key} value={key}>{city.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Years of Experience
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      value={formData.experience}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 appearance-none"
                    >
                      <option value="0-2">0-2 years (Junior)</option>
                      <option value="3-5">3-5 years (Mid-level)</option>
                      <option value="5">5+ years (Senior)</option>
                      <option value="10">10+ years (Staff/Principal)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-lg shadow-md p-8">
                <h3 className="text-lg font-semibold mb-4">Take-Home Pay</h3>
                <div className="text-4xl font-bold mb-2">
                  ${Math.round(takeHomePay).toLocaleString()}
                </div>
                <p className="text-primary-100">per year after taxes</p>
                <div className="mt-4 pt-4 border-t border-primary-400">
                  <div className="text-2xl font-bold">
                    ${Math.round(monthlyTakeHome).toLocaleString()}
                  </div>
                  <p className="text-primary-100">per month</p>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-lg font-semibold mb-4">Cost of Living Adjusted</h3>
                <div className="text-3xl font-bold text-gray-900 mb-2">
                  ${Math.round(adjustedSalary).toLocaleString()}
                </div>
                <p className="text-gray-600 mb-4">
                  Equivalent to in a lower cost area
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Cost of Living Index:</span>
                    <span className="font-semibold">{cityData.costIndex}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Estimated Tax Rate:</span>
                    <span className="font-semibold">{(cityData.taxRate * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold mb-3">Quick Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Gross Annual:</span>
                    <span className="font-semibold">${formData.salary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Federal + State Tax:</span>
                    <span className="font-semibold text-red-600">
                      -${Math.round(formData.salary * cityData.taxRate).toLocaleString()}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 flex justify-between">
                    <span className="text-gray-900 font-semibold">Net Annual:</span>
                    <span className="font-bold text-green-600">
                      ${Math.round(takeHomePay).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-6">
            <p className="text-sm text-yellow-800">
              <strong>Disclaimer:</strong> This calculator provides estimates only. Actual take-home pay 
              may vary based on deductions, credits, filing status, and other factors. Consult a tax 
              professional for accurate calculations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

