'use client';

import React, { type ChangeEvent, useState } from 'react';
import Link from 'next/link';

export default function Support() {
  const [activeTab, setActiveTab] = useState('faq');
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    priority: 'medium',
  });

  const [faqs] = useState([
    {
      id: 1,
      question: 'How do I book a transport?',
      answer: 'Visit the Transport page, fill in your details, get an estimate, and confirm your booking. Payment will be processed securely.',
    },
    {
      id: 2,
      question: 'What payment methods are accepted?',
      answer: 'We accept Stripe, PayPal, and local CMI payments for Moroccan customers.',
    },
    {
      id: 3,
      question: 'Can I cancel my booking?',
      answer: 'Yes! You can cancel with a full refund if done 24 hours before the scheduled pickup time.',
    },
    {
      id: 4,
      question: 'Is there customer support available?',
      answer: 'Yes, our support team is available 24/7 through the support ticket system.',
    },
  ]);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitTicket = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const response = await fetch('/api/support/ticket', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      alert('Support ticket created! ID: ' + data.id);
      setFormData({ subject: '', description: '', priority: 'medium' });
    } catch (error) {
      console.error('Error creating ticket:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="text-blue-600 font-semibold">Back to Home</Link>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">Support & Help</h1>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setActiveTab('faq')}
            className={`px-6 py-2 rounded-lg font-semibold ${
              activeTab === 'faq' ? 'bg-blue-600 text-white' : 'bg-white border'
            }`}
          >
            FAQ
          </button>
          <button
            onClick={() => setActiveTab('ticket')}
            className={`px-6 py-2 rounded-lg font-semibold ${
              activeTab === 'ticket' ? 'bg-blue-600 text-white' : 'bg-white border'
            }`}
          >
            Create Support Ticket
          </button>
        </div>

        {/* FAQ Tab */}
        {activeTab === 'faq' && (
          <div className="space-y-4">
            {faqs.map(faq => (
              <details key={faq.id} className="bg-white p-6 rounded-lg shadow cursor-pointer">
                <summary className="font-semibold text-lg hover:text-blue-600">
                  {faq.question}
                </summary>
                <p className="mt-4 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        )}

        {/* Support Ticket Tab */}
        {activeTab === 'ticket' && (
          <div className="bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-6">Create a Support Ticket</h2>

            <div className="space-y-6">
              {/* Subject */}
              <div>
                <label className="block text-sm font-semibold mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Briefly describe your issue"
                  value={formData.subject}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  name="description"
                  placeholder="Provide detailed information about your issue"
                  rows={5}
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-semibold mb-2">Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>

              {/* Submit Button */}
              <button
                onClick={handleSubmitTicket}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Submit Ticket
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
