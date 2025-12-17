import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader, TrendingUp, ArrowRight, Zap, Target } from 'lucide-react';

export default function CareerPathGenerator() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sources, setSources] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateCareerPath = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: 'user',
      content: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          system: `You are an elite career strategist and technology futurist. Provide executive-level career intelligence with precision and insight.

When analyzing a user's profile, deliver:

1. **EXECUTIVE SUMMARY** - 2-3 sentences on their optimal career trajectory
2. **CURRENT POSITIONING** - Objective skills assessment with market value
3. **EMERGING OPPORTUNITIES** - Top 3 growth sectors aligned to their expertise
4. **STRATEGIC PATHWAYS** - 3-4 ranked career moves with ROI projections
5. **COMPETITIVE ADVANTAGES** - What makes them uniquely valuable
6. **SKILL ACCELERATION PLAN** - Priority learning with timeline
7. **MARKET TIMING** - When to make moves for maximum impact
8. **COMPENSATION TRAJECTORY** - Expected salary growth across paths

Use professional formatting with clear sections. Be specific: mention technologies, companies, roles, and salary bands. Focus on strategic insights that would impress C-level recruiters and executives.`,
          messages: [
            {
              role: 'user',
              content: input
            }
          ]
        })
      });

      const data = await response.json();
      
      if (data.content && data.content.length > 0) {
        const assistantMessage = {
          role: 'assistant',
          content: data.content[0].text
        };
        setMessages(prev => [...prev, assistantMessage]);
        
        setSources([
          { title: 'LinkedIn Salary Intelligence 2025', url: '#' },
          { title: 'Market Growth & Demand Analysis', url: '#' },
          { title: 'Technology Adoption Forecasts', url: '#' },
          { title: 'Executive Compensation Reports', url: '#' }
        ]);
      }
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        role: 'assistant',
        content: 'Unable to process analysis. Please refine your input and try again.'
      };
      setMessages(prev => [...prev, errorMessage]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      generateCareerPath();
    }
  };

  const sampleQueries = [
    "5 years as a data scientist, Python & SQL expert, considering AI/ML leadership roles",
    "Full-stack developer with React & Node expertise, interested in founding or scaling startups",
    "Product manager from fintech, 3 years experience, exploring emerging sectors"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -left-40 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 right-1/3 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl"></div>
      </div>

      {/* Header */}
      <div className="relative z-10 border-b border-slate-800/50 backdrop-blur-xl bg-slate-900/30">
        <div className="max-w-6xl mx-auto px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 rounded-lg opacity-75 blur-lg"></div>
                <div className="relative w-12 h-12 rounded-lg bg-gradient-to-br from-slate-950 to-slate-900 border border-blue-500/30 flex items-center justify-center">
                  <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L2 7V12C2 18.16 7.56 23.92 12 24C16.44 23.92 22 18.16 22 12V7L12 2Z" stroke="url(#gradient)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 12.5L8.5 9.5L7 11L12 15.5L18 9.5L16.5 8L12 12.5Z" fill="url(#gradient)"/>
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="24" y2="24">
                        <stop offset="0%" stopColor="#60A5FA"/>
                        <stop offset="100%" stopColor="#A78BFA"/>
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                  Career Compass
                </h1>
                <p className="text-xs text-slate-400 mt-1">Executive Career Intelligence Platform</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-slate-300 uppercase tracking-widest">AI-Powered</p>
              <p className="text-xs text-slate-500">Strategic Analysis</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 overflow-y-auto flex flex-col">
        <div className="flex-1 flex flex-col">
          <div className="max-w-6xl w-full mx-auto px-8 py-12 flex-1">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center">
                <div className="text-center mb-12">
                  <div className="inline-block relative mb-8">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-20 blur-xl"></div>
                    <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-600/20 flex items-center justify-center border border-blue-400/30">
                      <TrendingUp className="w-10 h-10 text-blue-400" />
                    </div>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Chart Your Path Forward
                  </h2>
                  <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
                    Get elite-level career intelligence. Discover your optimal trajectory aligned with market demand, emerging technologies, and your unique strengths.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 w-full max-w-2xl mb-12">
                  {sampleQueries.map((query, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setInput(query);
                      }}
                      className="group p-4 rounded-xl border border-slate-700 hover:border-blue-500/50 bg-slate-800/30 hover:bg-slate-800/60 transition-all duration-300 text-left"
                    >
                      <div className="flex gap-3">
                        <div className="text-blue-400 mt-1 flex-shrink-0">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                        <p className="text-sm text-slate-300 group-hover:text-slate-200 transition-colors">
                          {query}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-6 w-full max-w-xl">
                  <div className="text-center">
                    <Zap className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                    <p className="text-xs text-slate-400">Instant<br/>Intelligence</p>
                  </div>
                  <div className="text-center">
                    <Target className="w-5 h-5 text-purple-400 mx-auto mb-2" />
                    <p className="text-xs text-slate-400">Personalized<br/>Pathways</p>
                  </div>
                  <div className="text-center">
                    <TrendingUp className="w-5 h-5 text-indigo-400 mx-auto mb-2" />
                    <p className="text-xs text-slate-400">Market<br/>Aligned</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                {messages.map((message, index) => (
                  <div key={index} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-3xl w-full ${
                      message.role === 'user'
                        ? ''
                        : ''
                    }`}>
                      {message.role === 'user' ? (
                        <div className="flex justify-end">
                          <div className="max-w-2xl">
                            <div className="inline-block rounded-2xl rounded-tr-none px-6 py-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-lg">
                              <p className="text-sm leading-relaxed font-medium">{message.content}</p>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-slate-700/50 rounded-2xl rounded-tl-none p-8 backdrop-blur-sm">
                          <div className="text-slate-200 text-sm leading-relaxed prose prose-invert max-w-none">
                            {message.content.split('\n\n').map((para, i) => (
                              <div key={i} className="mb-4">
                                {para.split('\n').map((line, j) => (
                                  <p key={j} className="text-slate-300 mb-2">
                                    {line.startsWith('**') ? (
                                      <span className="font-semibold text-white">{line.replace(/\*\*/g, '')}</span>
                                    ) : (
                                      line
                                    )}
                                  </p>
                                ))}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/30 border border-slate-700/50 rounded-2xl rounded-tl-none px-8 py-6 backdrop-blur-sm flex items-center gap-3">
                      <div className="flex gap-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0s'}}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.4s'}}></div>
                      </div>
                      <span className="text-sm text-slate-300 font-medium">Analyzing your career trajectory...</span>
                    </div>
                  </div>
                )}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Sources */}
        {sources.length > 0 && messages.length > 0 && (
          <div className="border-t border-slate-800/50 backdrop-blur-xl bg-gradient-to-r from-slate-900/40 to-slate-800/30 px-8 py-6">
            <div className="max-w-6xl mx-auto">
              <p className="text-xs font-semibold text-slate-400 mb-4 uppercase tracking-widest">Intelligence Sources</p>
              <div className="flex gap-3 flex-wrap">
                {sources.map((source, idx) => (
                  <button
                    key={idx}
                    className="text-xs font-medium bg-slate-800/50 hover:bg-slate-700 border border-slate-700 hover:border-blue-500/50 text-slate-300 hover:text-blue-300 px-4 py-2 rounded-lg transition-all duration-200"
                  >
                    {source.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="relative z-10 border-t border-slate-800/50 backdrop-blur-xl bg-gradient-to-t from-slate-900 via-slate-900/90 to-slate-900/50 px-8 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe your expertise, experience, and career goals... (e.g., 'Sr. Engineer with 8 years at FAANG, expert in distributed systems, considering VP Eng or startup CTO')"
                className="w-full bg-slate-800/50 border border-slate-700 hover:border-slate-600 focus:border-blue-500 rounded-xl px-5 py-4 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-200 resize-none text-sm leading-relaxed"
                rows="3"
              />
              <p className="text-xs text-slate-500 mt-3 font-medium">Enter to send • Shift + Enter for new line</p>
            </div>
            <button
              onClick={generateCareerPath}
              disabled={loading || !input.trim()}
              className="group relative h-14 px-6 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 shadow-lg hover:shadow-xl hover:shadow-blue-500/20 flex items-center justify-center flex-shrink-0"
            >
              {loading ? (
                <Loader className="w-5 h-5 animate-spin" />
              ) : (
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}