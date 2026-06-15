import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, User } from 'lucide-react';

const PRESET_QA = [
  {
    question: "Klima alırken hangi BTU seçilmeli?",
    answer: "Odanızın büyüklüğüne (m²) göre: 10-20 m² için 12.000 BTU, 20-30 m² için 18.000 BTU, 30 m² üzeri için 24.000 BTU önerilir."
  },
  {
    question: "Kombimin ömrünü nasıl uzatırım?",
    answer: "Yılda en az 1 kez periyodik kombi bakımı yaptırmalı ve 2 yılda bir tesisat/petek temizliği yaptırmalısınız."
  },
  {
    question: "Petekler neden ısınmaz?",
    answer: "Peteklerde hava birikmiş ya da dip kısımlarda çamurlaşma olmuş olabilir. Öncelikle havasını almayı deneyebilirsiniz."
  },
  {
    question: "WhatsApp teklif hattınız nedir?",
    answer: "Beğendiğiniz ürünün detay sayfasındaki 'WhatsApp ile Teklif Al' butonuna tıklayarak doğrudan satış ekibimizden fiyat alabilirsiniz."
  }
];

export default function AIChatWidget({ isOpen, onClose }) {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Merhaba! Karadeniz İklimlendirme asistanıyım. Sorularınızı yanıtlamak için buradayım.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend) => {
    if (!textToSend.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      text: textToSend,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const cleanText = textToSend.toLowerCase();
      let foundAnswer = "Sorunuzu tam anlayamadım. Dilerseniz WhatsApp butonumuzdan teknik ekibimizle doğrudan iletişime geçebilirsiniz.";

      for (const item of PRESET_QA) {
        if (cleanText.includes(item.question.toLowerCase()) || 
            item.question.toLowerCase().split(' ').some(word => word.length > 4 && cleanText.includes(word))) {
          foundAnswer = item.answer;
          break;
        }
      }

      // Keyword checks
      if (foundAnswer.includes("anlayamadım")) {
        if (cleanText.includes('klima') || cleanText.includes('btu')) {
          foundAnswer = PRESET_QA[0].answer;
        } else if (cleanText.includes('kombi') || cleanText.includes('bakım')) {
          foundAnswer = PRESET_QA[1].answer;
        } else if (cleanText.includes('petek') || cleanText.includes('ısınmıyor')) {
          foundAnswer = PRESET_QA[2].answer;
        } else if (cleanText.includes('fiyat') || cleanText.includes('whatsapp') || cleanText.includes('teklif')) {
          foundAnswer = PRESET_QA[3].answer;
        }
      }

      const botMessage = {
        id: Date.now() + 1,
        sender: 'bot',
        text: foundAnswer,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="glass ai-chat-drawer" 
      style={{ 
        position: 'fixed', 
        bottom: '6rem', 
        right: '2rem', 
        height: '480px', 
        display: 'flex', 
        flexDirection: 'column', 
        overflow: 'hidden', 
        zIndex: 10000, 
        boxShadow: '0 10px 40px rgba(2, 132, 199, 0.15)',
        background: '#ffffff',
        border: '1px solid rgba(2, 132, 199, 0.15)',
        borderRadius: '16px'
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: '#f0f9ff', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #38bdf8, #0284c7)', padding: '0.4rem', borderRadius: '50%', display: 'flex' }}>
            <Bot size={16} color="white" />
          </div>
          <div>
            <h4 style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0284c7', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              Akıllı Yardımcı <Sparkles size={12} color="#38bdf8" />
            </h4>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Müşteri Asistanı</span>
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.8rem', background: '#f8fafc' }}>
        {messages.map(msg => (
          <div 
            key={msg.id} 
            style={{ 
              display: 'flex', 
              gap: '0.5rem', 
              alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end', 
              maxWidth: '85%',
              flexDirection: msg.sender === 'bot' ? 'row' : 'row-reverse' 
            }}
          >
            <div style={{ 
              background: msg.sender === 'bot' ? '#e0f2fe' : 'linear-gradient(135deg, #38bdf8, #0284c7)', 
              borderRadius: '50%', 
              width: '28px', 
              height: '28px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              flexShrink: 0 
            }}>
              {msg.sender === 'bot' ? <Bot size={14} color="#0284c7" /> : <User size={14} color="white" />}
            </div>
            <div>
              <div style={{ 
                background: msg.sender === 'bot' ? '#ffffff' : '#e0f2fe', 
                border: '1px solid var(--border-color)', 
                padding: '0.6rem 0.8rem', 
                borderRadius: msg.sender === 'bot' ? '0 12px 12px 12px' : '12px 0 12px 12px', 
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                boxShadow: '0 2px 4px rgba(2, 132, 199, 0.01)'
              }}>
                {msg.text}
              </div>
              <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.1rem', textAlign: msg.sender === 'bot' ? 'left' : 'right' }}>
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {isTyping && (
          <div style={{ display: 'flex', gap: '0.5rem', alignSelf: 'flex-start' }}>
            <div style={{ background: '#e0f2fe', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={14} color="#0284c7" />
            </div>
            <div style={{ background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.6rem 0.8rem', borderRadius: '0 12px 12px 12px', display: 'flex', alignItems: 'center', gap: '3px' }}>
              <span style={{ width: '4px', height: '4px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both' }}></span>
              <span style={{ width: '4px', height: '4px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.2s' }}></span>
              <span style={{ width: '4px', height: '4px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.4s' }}></span>
            </div>
          </div>
        )}
      </div>

      {/* Presets */}
      <div style={{ padding: '0.5rem', borderTop: '1px solid var(--border-color)', background: '#ffffff', overflowX: 'auto', whiteSpace: 'nowrap', display: 'flex', gap: '0.4rem' }}>
        {PRESET_QA.map((qa, index) => (
          <button 
            key={index} 
            onClick={() => handleSendMessage(qa.question)}
            style={{ 
              padding: '0.3rem 0.6rem', 
              fontSize: '0.75rem', 
              borderRadius: '15px', 
              border: '1px solid var(--border-color)', 
              background: '#f8fafc', 
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              flexShrink: 0
            }}
          >
            {qa.question}
          </button>
        ))}
      </div>

      {/* Footer Form */}
      <form 
        onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }} 
        style={{ padding: '0.8rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem', background: '#ffffff' }}
      >
        <input 
          type="text" 
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          placeholder="Cevap almak için yazın..."
          className="form-input"
          style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem', borderRadius: '20px', background: '#f8fafc' }}
        />
        <button type="submit" className="nav-btn nav-btn-primary" style={{ borderRadius: '50%', width: '36px', height: '36px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Send size={14} />
        </button>
      </form>
    </div>
  );
}
