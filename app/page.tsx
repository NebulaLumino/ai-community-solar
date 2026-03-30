'use client';

import { useState } from 'react';

export default function CommunitySolarPage() {
  const [projectName, setProjectName] = useState('');
  const [state, setState] = useState('New York');
  const [capacity, setCapacity] = useState('2 MW');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!projectName.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [{
            role: 'user',
            content: `You are an expert in community solar program development and renewable energy project management. Generate a comprehensive community solar project proposal and subscriber contract.

**Project Name:** ${projectName}
**State / Jurisdiction:** ${state}
**Project Capacity:** ${capacity}

Generate a complete project proposal including:
1. Executive summary and project overview
2. Market analysis and community need assessment
3. Site selection and environmental review
4. Technical specifications (panels, inverters, mounting, interconnection)
5. Project financing structure:
   - Ownership model (subscriber vs. project ownership)
   - Subscription pricing and bill credit mechanism
   - Tax equity and ITC structure
   - Power purchase agreement (PPA) terms
6. Subscriber contract terms:
   - Subscription size options
   - Billing and credit allocation
   - Cancellation and transfer policies
   - Liability and warranty provisions
7. Community benefits and local job creation
8. Marketing and subscriber acquisition plan
9. Regulatory compliance (state community solar legislation, net metering)
10. Subscription agreement / contract template for subscribers
11. Project timeline from development through operations
12. Operations and maintenance plan
13. Financial projections and subscriber ROI

Format in clean markdown with professional sections, tables, and a subscriber contract template.`
          }],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || 'No output generated.');
    } catch {
      setOutput('Error generating proposal. Please try again.');
    }
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-teal-400 mb-2">
            ☀️ AI Community Solar Project Proposal & Subscriber Contract
          </h1>
          <p className="text-gray-400 text-sm">
            Generate comprehensive community solar project proposals and subscriber agreement templates.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 space-y-5">
            <h2 className="text-lg font-semibold text-gray-200">Project Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Project Name</label>
              <input
                type="text"
                value={projectName}
                onChange={e => setProjectName(e.target.value)}
                placeholder="e.g., Riverside Community Solar Farm"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">State / Jurisdiction</label>
                <select
                  value={state}
                  onChange={e => setState(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-teal-500"
                >
                  <option>New York</option>
                  <option>Massachusetts</option>
                  <option>Colorado</option>
                  <option>Minnesota</option>
                  <option>Illinois</option>
                  <option>California</option>
                  <option>New Jersey</option>
                  <option>Maryland</option>
                  <option>Oregon</option>
                  <option>Washington</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1">Project Capacity</label>
                <select
                  value={capacity}
                  onChange={e => setCapacity(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-3 text-white text-sm focus:outline-none focus:border-teal-500"
                >
                  <option>500 kW</option>
                  <option>1 MW</option>
                  <option>2 MW</option>
                  <option>5 MW</option>
                  <option>10 MW</option>
                  <option>20 MW</option>
                </select>
              </div>
            </div>

            <button
              onClick={generate}
              disabled={loading || !projectName.trim()}
              className={`w-full py-3 rounded-lg font-semibold text-sm transition-all ${
                loading || !projectName.trim()
                  ? 'bg-teal-800/40 text-teal-300 cursor-not-allowed'
                  : 'bg-teal-600 hover:bg-teal-500 text-white'
              }`}
            >
              {loading ? '⏳ Generating Proposal...' : '☀️ Generate Community Solar Proposal'}
            </button>
          </div>

          <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-200">Project Proposal</h2>
              {output && (
                <button
                  onClick={() => navigator.clipboard.writeText(output)}
                  className="text-xs text-teal-400 hover:text-teal-300"
                >
                  📋 Copy
                </button>
              )}
            </div>
            <div className="bg-gray-900 rounded-lg p-4 min-h-80 max-h-[600px] overflow-y-auto">
              {output ? (
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                  {output}
                </pre>
              ) : (
                <div className="text-gray-500 text-sm flex items-center justify-center h-40">
                  Your project proposal will appear here...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
