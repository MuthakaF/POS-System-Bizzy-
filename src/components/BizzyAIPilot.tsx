import React, { useState } from 'react';
import { useBCOS } from '../context/BCOSContext';
import { BizzyLogo } from './BizzyLogo';
import { Sparkles, Send, Bot, User, Loader2, Lightbulb } from 'lucide-react';

export const BizzyAIPilot: React.FC = () => {
  const { transactions, products, activeEnterprise, cashShift } = useBCOS();

  const [messages, setMessages] = useState<{ sender: 'user' | 'ai'; text: string }[]>([
    {
      sender: 'ai',
      text: `Hello! I am Bizzy AI Co-Pilot, your automated commerce intelligence assistant for **${
        activeEnterprise?.name || 'Bizzy Store'
      }**. How can I help you analyze sales trends, inventory reorder needs, or cash shift anomalies today?`,
    },
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const quickPrompts = [
    "Summarize today's sales performance & gross margin",
    "Which products require urgent stock reorder?",
    "Analyze cash shift variance and potential anomalies",
    "Give marketing recommendations for slow-moving items",
  ];

  const handleSendMessage = async (promptText?: string) => {
    const query = promptText || inputQuery;
    if (!query.trim() || isLoading) return;

    const userMsg = { sender: 'user' as const, text: query };
    setMessages((prev) => [...prev, userMsg]);
    if (!promptText) setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          context: {
            enterpriseName: activeEnterprise?.name,
            totalSalesToday: transactions.reduce((acc, t) => acc + t.total, 0),
            salesCount: transactions.length,
            lowStockCount: products.filter((p) => p.stockQuantity <= p.reorderPoint).length,
            cashShiftStatus: cashShift.status,
            cashShiftVariance: cashShift.variance,
          },
        }),
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: data.reply || 'Apologies, I encountered an issue processing that query.' },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: 'Error connecting to Bizzy AI server endpoint. Please verify server status.' },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 max-w-4xl mx-auto space-y-4 text-[#3C3833] flex flex-col min-h-[650px] font-sans">
      {/* Header */}
      <div className="bg-white border border-[#E8E2DD] p-4 rounded-2xl shadow-sm flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3">
          <BizzyLogo variant="icon" size="sm" />
          <div>
            <h2 className="text-lg font-bold text-[#2C2A26]">Bizzy AI Operational Co-Pilot</h2>
            <p className="text-xs text-[#8C847C]">
              Sales insights, inventory reorder alerts & audit anomaly detection
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1 text-[10px] bg-amber-50 border border-amber-200 text-amber-900 px-2.5 py-1 rounded-lg font-mono">
          <Sparkles className="w-3 h-3 text-amber-600" />
          <span>Gemini Intelligence</span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 min-h-[380px] max-h-[500px] bg-white border border-[#E8E2DD] rounded-2xl p-5 overflow-y-auto space-y-4 shadow-sm">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`p-2 rounded-xl shrink-0 ${
                m.sender === 'user'
                  ? 'bg-[#4A5D4E] text-[#FDFCFB]'
                  : 'bg-[#F5F2F0] text-[#4A5D4E] border border-[#E8E2DD]'
              }`}
            >
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`p-4 rounded-2xl text-xs max-w-xl leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-[#4A5D4E] text-[#FDFCFB] shadow-sm'
                  : 'bg-[#F5F2F0] border border-[#E8E2DD] text-[#2C2A26] shadow-sm'
              }`}
            >
              <div className="whitespace-pre-wrap">{m.text}</div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-[#4A5D4E] text-xs font-mono py-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Analyzing store database telemetry...</span>
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 text-xs py-1">
        <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
        {quickPrompts.map((qp) => (
          <button
            key={qp}
            onClick={() => handleSendMessage(qp)}
            className="bg-white hover:bg-[#F5F2F0] text-[#3C3833] border border-[#E8E2DD] px-3 py-1.5 rounded-xl whitespace-nowrap transition-colors shrink-0 shadow-sm font-medium"
          >
            {qp}
          </button>
        ))}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2 bg-white border border-[#E8E2DD] p-2 rounded-2xl shrink-0 shadow-sm"
      >
        <input
          type="text"
          value={inputQuery}
          onChange={(e) => setInputQuery(e.target.value)}
          placeholder="Ask Bizzy AI about sales, inventory, or store operations..."
          className="flex-1 bg-transparent px-4 py-2 text-xs text-[#2C2A26] focus:outline-none placeholder-[#8C847C]"
        />

        <button
          type="submit"
          disabled={isLoading || !inputQuery.trim()}
          className="bg-[#4A5D4E] hover:bg-[#3D4E41] disabled:opacity-40 text-[#FDFCFB] font-bold p-2.5 rounded-xl transition-all shadow-sm"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
