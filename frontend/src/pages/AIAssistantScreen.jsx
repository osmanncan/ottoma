import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

const PRESET_QA = [
  {
    question: "Klima alırken hangi kapasiteyi (BTU) seçmeliyim?",
    answer: "Klima seçerken odanızın büyüklüğü (m²) en kritik etkendir. Yaklaşık olarak: 10-20 m² için 12.000 BTU, 20-30 m² için 18.000 BTU ve daha geniş alanlar için 24.000 BTU önerilir. Doğru kapasite oda yönü ve yalıtım durumuna göre de değişir."
  },
  {
    question: "Kombimin ömrünü uzatmak için ne yapmalıyım?",
    answer: "Kombi ömrünü uzatmak ve yüksek verim almak için yılda en az 1 kez (tercihen kış sezonu öncesi) periyodik kombi bakımı yaptırmalısınız. Ayrıca tesisattaki su kalitesini korumak için 2 yılda bir petek temizliği yaptırmak çok önemlidir."
  },
  {
    question: "Isınmayan petekler için ne yapmalıyım?",
    answer: "Peteklerin üstü sıcak altı soğuksa veya bazı petekler hiç ısınmıyorsa, sistemde hava birikmiş ya da petek diplerinde çamurlaşma oluşmuş olabilir. Öncelikle peteğin havasını almayı deneyin; sorun çözülmezse petek temizliği yaptırmanız gerekir."
  },
  {
    question: "Hangi markaları satıyor ve servis desteği veriyorsunuz?",
    answer: "Sektörün lider markalarının (E.C.A, Demirdöküm, Vaillant, Daikin, Baymak vb.) kombi, klima ve radyatör ürünlerinin satışını yapıyoruz. Satış sonrası profesyonel kurulum ve montaj servis desteğimiz mevcuttur."
  },
  {
    question: "Ürün siparişi ve fiyat teklifi nasıl alabilirim?",
    answer: "Web sitemizde doğrudan online satış bulunmamaktadır. Beğendiğiniz ürünü inceleyip detay sayfasında yer alan 'WhatsApp ile Teklif Al' butonuna tıklayarak doğrudan satış ekibimizle görüşebilir ve en uygun fiyat teklifini alabilirsiniz."
  }
];

export default function AIAssistantScreen() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Merhaba! Ben Ottoma İklimlendirme Yapay Zeka Asistanıyım. Size klima, kombi veya radyatör petek sistemleri hakkında nasıl yardımcı olabilirim?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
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

    // Simulate AI thinking and typing response
    setTimeout(() => {
      // Find matching preset QA
      const cleanText = textToSend.toLowerCase();
      let foundAnswer = "Üzgünüm, bu soru hakkında bilgim yok. Ancak dilerseniz ana sayfadan WhatsApp simgesine tıklayarak doğrudan teknik destek ekibimizden detaylı bilgi alabilirsiniz.";

      for (const item of PRESET_QA) {
        if (cleanText.includes(item.question.toLowerCase()) || 
            item.question.toLowerCase().split(' ').some(word => word.length > 4 && cleanText.includes(word))) {
          foundAnswer = item.answer;
          break;
        }
      }

      // Special keywords fallback
      if (foundAnswer === "Üzgünüm, bu soru hakkında bilgim yok. Ancak dilerseniz ana sayfadan WhatsApp simgesine tıklayarak doğrudan teknik destek ekibimizden detaylı bilgi alabilirsiniz.") {
        if (cleanText.includes('klima') || cleanText.includes('btu') || cleanText.includes('soğutma')) {
          foundAnswer = PRESET_QA[0].answer;
        } else if (cleanText.includes('kombi') || cleanText.includes('bakım') || cleanText.includes('yoğuşmalı')) {
          foundAnswer = PRESET_QA[1].answer;
        } else if (cleanText.includes('petek') || cleanText.includes('radyatör') || cleanText.includes('ısınmıyor')) {
          foundAnswer = PRESET_QA[2].answer;
        } else if (cleanText.includes('fiyat') || cleanText.includes('satın') || cleanText.includes('teklif') || cleanText.includes('sipariş')) {
          foundAnswer = PRESET_QA[4].answer;
        } else if (cleanText.includes('marka') || cleanText.includes('servis') || cleanText.includes('kurulum')) {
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
    }, 1200);
  };

  return (
    <div className="container" style={{ marginTop: '2.5rem', maxWidth: '800px' }}>
      <div className="glass" style={{ display: 'flex', flexDirection: 'column', height: '600px', overflow: 'hidden', background: '#ffffff' }}>
        
        {/* Chat Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.2rem', borderBottom: '1px solid var(--border-color)', background: '#f0f9ff' }}>
          <div style={{ background: 'linear-gradient(135deg, #38bdf8, #0284c7)', padding: '0.6rem', borderRadius: '50%' }}>
            <Bot size={24} color="white" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0284c7' }}>
              Ottoma Akıllı Asistan <Sparkles size={16} color="#38bdf8" />
            </h2>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Hazır Sorular & Otomatik Destek</p>
          </div>
        </div>

        {/* Message Panel */}
        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem', background: '#f8fafc' }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{ 
                display: 'flex', 
                gap: '0.8rem', 
                alignSelf: msg.sender === 'bot' ? 'flex-start' : 'flex-end',
                maxWidth: '80%',
                flexDirection: msg.sender === 'bot' ? 'row' : 'row-reverse'
              }}
            >
              <div style={{ 
                background: msg.sender === 'bot' ? '#e0f2fe' : 'linear-gradient(135deg, #38bdf8, #0284c7)',
                padding: '0.5rem', 
                borderRadius: '50%', 
                height: '36px', 
                width: '36px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                flexShrink: 0
              }}>
                {msg.sender === 'bot' ? <Bot size={18} color="#0284c7" /> : <User size={18} color="white" />}
              </div>
              <div>
                <div style={{ 
                  background: msg.sender === 'bot' ? '#ffffff' : '#e0f2fe', 
                  border: '1px solid var(--border-color)',
                  padding: '0.8rem 1.1rem', 
                  borderRadius: msg.sender === 'bot' ? '0 16px 16px 16px' : '16px 0 16px 16px',
                  color: 'var(--text-primary)',
                  fontSize: '0.95rem',
                  boxShadow: '0 2px 5px rgba(2, 132, 199, 0.02)'
                }}>
                  {msg.text}
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.2rem', textAlign: msg.sender === 'bot' ? 'left' : 'right' }}>
                  {msg.time}
                </span>
              </div>
            </div>
          ))}

          {isTyping && (
            <div style={{ display: 'flex', gap: '0.8rem', alignSelf: 'flex-start' }}>
              <div style={{ background: '#e0f2fe', padding: '0.5rem', borderRadius: '50%', height: '36px', width: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Bot size={18} color="#0284c7" />
              </div>
              <div style={{ background: '#ffffff', border: '1px solid var(--border-color)', padding: '0.8rem 1.2rem', borderRadius: '0 16px 16px 16px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both' }}></span>
                <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.2s' }}></span>
                <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--text-secondary)', borderRadius: '50%', display: 'inline-block', animation: 'bounce 1.4s infinite ease-in-out both', animationDelay: '0.4s' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Preset Questions Selector */}
        <div style={{ padding: '0.8rem 1rem', borderTop: '1px solid var(--border-color)', background: '#ffffff', overflowX: 'auto', whiteSpace: 'nowrap', display: 'flex', gap: '0.6rem' }}>
          {PRESET_QA.map((qa, index) => (
            <button 
              key={index} 
              onClick={() => handleSendMessage(qa.question)}
              className="glass"
              style={{ 
                padding: '0.4rem 0.8rem', 
                fontSize: '0.8rem', 
                cursor: 'pointer', 
                borderRadius: '20px', 
                flexShrink: 0,
                color: 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
                background: '#f8fafc',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => { e.target.style.borderColor = '#0284c7'; e.target.style.color = '#0284c7'; e.target.style.background = '#e0f2fe'; }}
              onMouseLeave={(e) => { e.target.style.borderColor = 'var(--border-color)'; e.target.style.color = 'var(--text-secondary)'; e.target.style.background = '#f8fafc'; }}
            >
              {qa.question}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputText); }} 
          style={{ padding: '1rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.8rem', background: '#ffffff' }}
        >
          <input 
            type="text" 
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Sorunuzu buraya yazın..."
            className="form-input"
            style={{ borderRadius: '24px', background: '#f8fafc' }}
          />
          <button 
            type="submit" 
            className="nav-btn nav-btn-primary" 
            style={{ borderRadius: '50%', width: '45px', height: '45px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
          >
            <Send size={18} />
          </button>
        </form>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1.0); }
        }
      `}} />
    </div>
  );
}
