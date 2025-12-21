import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';

export default function CollegeChatbot() {
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      text: 'Hello! 👋 I\'m your College Assistant Bot. How can I help you today?',
      points: [],
      category: null,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const responses = {
    admission: {
      category: '🎓 Admissions Information',
      text: 'Great! Let me provide you with comprehensive information about our admission process:',
      points: [
        '📅 Application deadline: July 31st, 2024',
        '📄 Required documents: 10th & 12th mark sheets, Transfer certificate, Migration certificate',
        '✍️ Entrance exam: Scheduled in August (JEE/NEET/CUET based on course)',
        '💻 Online application: Available 24/7 on our official website',
        '💳 Application fee: ₹1,500 (General) / ₹750 (SC/ST/OBC)',
        '📞 Helpline: Available Mon-Sat, 9 AM - 6 PM'
      ]
    },
    courses: {
      category: '📚 Courses & Programs',
      text: 'Excellent question! We offer diverse undergraduate and postgraduate programs across multiple disciplines:',
      points: [
        '💻 Computer Science & Engineering (B.Tech/M.Tech)',
        '📊 Business Administration (BBA/MBA)',
        '🏥 Medicine & Healthcare (MBBS/BDS/B.Pharma)',
        '🎨 Arts & Humanities (BA/MA in various streams)',
        '🌱 Environmental Sciences (B.Sc/M.Sc)',
        '🏗️ Architecture & Design (B.Arch/M.Arch)',
        '⚖️ Law (BA LLB/LLB)',
        '🔬 Pure Sciences (B.Sc/M.Sc in Physics, Chemistry, Biology)'
      ]
    },
    fees: {
      category: '💰 Fee Structure',
      text: 'Here\'s the detailed fee structure for academic year 2024-25:',
      points: [
        '📚 Tuition Fee: ₹80,000 - ₹1,50,000 per year (varies by course)',
        '🏠 Hostel Fee: ₹60,000 per year (AC) / ₹40,000 (Non-AC)',
        '🍽️ Mess Fee: ₹35,000 per year (3 meals daily)',
        '📖 Books & Library: ₹8,000 per year',
        '🏃 Sports & Activities: ₹5,000 per year',
        '💰 Scholarships: Merit-based (up to 100%) & Need-based available',
        '📝 One-time admission fee: ₹15,000',
        '💳 EMI facility available through leading banks'
      ]
    },
    campus: {
      category: '🏫 Campus & Facilities',
      text: 'I\'m glad you asked! Our world-class campus includes these amazing facilities:',
      points: [
        '📚 Central Library: 5 lakh+ books, digital resources, 24/7 access',
        '🔬 Modern Labs: Fully equipped computer, physics, chemistry & biology labs',
        '🏋️ Sports Complex: Olympic-size pool, gym, basketball, cricket, football grounds',
        '🏠 Hostel Accommodation: Separate boys & girls hostels for 5,000+ students',
        '🍔 Food Courts: 5 cafeterias serving diverse cuisines',
        '📡 High-speed Wi-Fi: 100 Mbps across entire campus',
        '🏥 Medical Center: 24/7 healthcare with qualified doctors',
        '🚌 Transport: Bus facility covering entire city',
        '🎭 Auditorium: 2000-seater with modern audio-visual systems'
      ]
    },
    scholarships: {
      category: '🏆 Scholarships & Financial Aid',
      text: 'That\'s wonderful that you\'re interested in scholarships! We offer various opportunities:',
      points: [
        '🏆 Merit Scholarship: 50-100% waiver for top performers',
        '📊 Sports Scholarship: For state/national level players',
        '👥 Need-based Scholarship: For economically weaker sections',
        '🎓 Research Scholarship: For postgraduate students',
        '🌟 Girl Child Scholarship: Special incentives for female students',
        '🏅 SC/ST/OBC Scholarship: Government-supported schemes',
        '💡 Innovation Scholarship: For students with exceptional projects'
      ]
    },
    placements: {
      category: '💼 Placements & Career',
      text: 'Fantastic! Our placement record is something we\'re really proud of:',
      points: [
        '💼 Placement Rate: 95% for engineering, 90% overall',
        '💰 Average Package: ₹6-8 LPA',
        '🚀 Highest Package: ₹45 LPA (2023-24)',
        '🏢 Top Recruiters: TCS, Infosys, Wipro, Amazon, Microsoft, Google',
        '👔 Training: Soft skills, aptitude, technical training provided',
        '🤝 Internships: Mandatory internships with leading companies',
        '📈 Career Support: Dedicated placement cell with industry connections'
      ]
    },
    contact: {
      category: '📞 Contact Information',
      text: 'I\'d be happy to help you get in touch with us! Here are all the ways to contact:',
      points: [
        '📞 Admissions: +91 98765-43210',
        '☎️ Main Office: +91 11-2345-6789',
        '📧 Email: admissions@college.edu.in',
        '🌐 Website: www.college.edu.in',
        '📍 Address: Sector 21, Knowledge Park, New Delhi - 110001',
        '⏰ Office Hours: Monday-Saturday, 9:00 AM - 6:00 PM',
        '📱 WhatsApp Support: +91 98765-43210',
        '💬 Live Chat: Available on website'
      ]
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { 
      type: 'user', 
      text: input, 
      points: [],
      category: null,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    const userQuery = input;
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const lowerInput = userQuery.toLowerCase();
      let response = null;
      let foundMatch = false;

      if (lowerInput.includes('admission') || lowerInput.includes('apply') || lowerInput.includes('join') || lowerInput.includes('enroll')) {
        response = responses.admission;
        foundMatch = true;
      } else if (lowerInput.includes('course') || lowerInput.includes('program') || lowerInput.includes('branch') || lowerInput.includes('degree') || lowerInput.includes('study')) {
        response = responses.courses;
        foundMatch = true;
      } else if (lowerInput.includes('fee') || lowerInput.includes('cost') || lowerInput.includes('tuition') || lowerInput.includes('price') || lowerInput.includes('rupee') || lowerInput.includes('money') || lowerInput.includes('payment')) {
        response = responses.fees;
        foundMatch = true;
      } else if (lowerInput.includes('campus') || lowerInput.includes('facility') || lowerInput.includes('facilities') || lowerInput.includes('infrastructure') || lowerInput.includes('library') || lowerInput.includes('hostel') || lowerInput.includes('lab')) {
        response = responses.campus;
        foundMatch = true;
      } else if (lowerInput.includes('scholarship') || lowerInput.includes('financial aid') || lowerInput.includes('waiver') || lowerInput.includes('discount')) {
        response = responses.scholarships;
        foundMatch = true;
      } else if (lowerInput.includes('placement') || lowerInput.includes('job') || lowerInput.includes('career') || lowerInput.includes('recruit') || lowerInput.includes('company') || lowerInput.includes('salary') || lowerInput.includes('package')) {
        response = responses.placements;
        foundMatch = true;
      } else if (lowerInput.includes('contact') || lowerInput.includes('phone') || lowerInput.includes('email') || lowerInput.includes('address') || lowerInput.includes('call') || lowerInput.includes('reach')) {
        response = responses.contact;
        foundMatch = true;
      }

      if (foundMatch && response) {
        const botMessage = { 
          type: 'bot', 
          text: response.text, 
          points: response.points,
          category: response.category,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      } else {
        const botMessage = { 
          type: 'bot', 
          text: 'I\'m not sure I understood that correctly. Let me help you with the information I have! 😊', 
          points: [
            '🎓 Admission process and requirements',
            '📚 Available courses and programs',
            '💵 Fee structure and payment options',
            '🏫 Campus facilities and infrastructure',
            '🏆 Scholarships and financial aid',
            '💼 Placements and career opportunities',
            '📞 Contact information and support'
          ],
          category: '💡 How I Can Help',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
      }
      
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const quickQuestions = [
    { text: '🎓 Admissions', query: 'Tell me about admissions' },
    { text: '📚 Courses', query: 'What courses do you offer?' },
    { text: '💰 Fees', query: 'What is the fee structure?' },
    { text: '🏆 Scholarships', query: 'Tell me about scholarships' },
    { text: '💼 Placements', query: 'What about placements?' },
    { text: '📞 Contact', query: 'How can I contact you?' }
  ];

  const handleQuickQuestion = (query) => {
    setInput(query);
  };

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%)',
      padding: '16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1200px',
        height: '90vh',
        backgroundColor: '#1a1a1a',
        borderRadius: '24px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        border: '1px solid rgba(147, 51, 234, 0.3)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        
        {/* Header */}
        <div style={{
          background: 'linear-gradient(90deg, #9333ea, #ec4899, #9333ea)',
          color: 'white',
          padding: '24px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}>
          <div style={{
            width: '64px',
            height: '64px',
            backgroundColor: 'white',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot size={36} color="#9333ea" />
          </div>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: '28px', fontWeight: 'bold', margin: 0 }}>College Assistant Bot</h1>
            <p style={{ fontSize: '14px', margin: '4px 0 0 0', opacity: 0.9 }}>
              <span style={{
                width: '8px',
                height: '8px',
                backgroundColor: '#4ade80',
                borderRadius: '50%',
                display: 'inline-block',
                marginRight: '8px'
              }}></span>
              Always here to help you!
            </p>
          </div>
        </div>

        {/* Messages */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          backgroundColor: '#1a1a1a'
        }}>
          {messages.map((message, index) => (
            <div key={index}>
              <div
                style={{
                  display: 'flex',
                  gap: '12px',
                  marginBottom: '8px',
                  flexDirection: message.type === 'user' ? 'row-reverse' : 'row'
                }}
              >
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  background: message.type === 'bot' 
                    ? 'linear-gradient(135deg, #9333ea, #ec4899)' 
                    : 'linear-gradient(135deg, #3b82f6, #6366f1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {message.type === 'bot' ? (
                    <Bot size={24} color="white" />
                  ) : (
                    <User size={24} color="white" />
                  )}
                </div>
                <div style={{ maxWidth: '75%' }}>
                  {message.category && (
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      backgroundColor: 'rgba(147, 51, 234, 0.2)',
                      border: '1px solid rgba(147, 51, 234, 0.4)',
                      borderRadius: '12px',
                      padding: '4px 12px',
                      marginBottom: '8px',
                      fontSize: '12px',
                      fontWeight: '600',
                      color: '#c084fc'
                    }}>
                      <Sparkles size={14} />
                      {message.category}
                    </div>
                  )}
                  <div style={{
                    borderRadius: '16px',
                    padding: '16px',
                    background: message.type === 'bot'
                      ? '#2a2a2a'
                      : 'linear-gradient(135deg, #3b82f6, #6366f1)',
                    color: 'white',
                    border: message.type === 'bot' ? '1px solid rgba(147, 51, 234, 0.3)' : 'none'
                  }}>
                    <p style={{ margin: 0, fontWeight: 500 }}>{message.text}</p>
                    {message.points.length > 0 && (
                      <ul style={{ marginTop: '16px', paddingLeft: 0, listStyle: 'none' }}>
                        {message.points.map((point, idx) => (
                          <li key={idx} style={{
                            padding: '8px',
                            marginBottom: '8px',
                            borderRadius: '8px',
                            display: 'flex',
                            gap: '12px',
                            fontSize: '14px'
                          }}>
                            <span style={{ color: '#a78bfa', fontWeight: 'bold' }}>•</span>
                            <span style={{ color: '#d1d5db' }}>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <span style={{ fontSize: '12px', color: '#6b7280', marginTop: '4px', display: 'block', paddingLeft: '8px' }}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #9333ea, #ec4899)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Bot size={24} color="white" />
              </div>
              <div style={{
                background: '#2a2a2a',
                borderRadius: '16px',
                padding: '16px',
                border: '1px solid rgba(147, 51, 234, 0.3)'
              }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: '#9333ea',
                    borderRadius: '50%',
                    animation: 'bounce 1s infinite'
                  }}></div>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: '#ec4899',
                    borderRadius: '50%',
                    animation: 'bounce 1s infinite 0.2s'
                  }}></div>
                  <div style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: '#3b82f6',
                    borderRadius: '50%',
                    animation: 'bounce 1s infinite 0.4s'
                  }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div style={{
            padding: '16px 24px 0',
            backgroundColor: '#1a1a1a'
          }}>
            <p style={{ 
              fontSize: '14px', 
              color: '#9ca3af', 
              marginBottom: '12px',
              fontWeight: '600'
            }}>
              Quick questions:
            </p>
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '16px'
            }}>
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(q.query)}
                  style={{
                    backgroundColor: 'rgba(147, 51, 234, 0.1)',
                    border: '1px solid rgba(147, 51, 234, 0.3)',
                    borderRadius: '12px',
                    padding: '8px 16px',
                    color: '#c084fc',
                    fontSize: '13px',
                    fontWeight: '500',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.backgroundColor = 'rgba(147, 51, 234, 0.2)';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.backgroundColor = 'rgba(147, 51, 234, 0.1)';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  {q.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div style={{
          padding: '16px',
          backgroundColor: 'rgba(42, 42, 42, 0.5)',
          borderTop: '1px solid rgba(147, 51, 234, 0.3)'
        }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about our college..."
              style={{
                flex: 1,
                padding: '16px',
                backgroundColor: '#2a2a2a',
                border: '2px solid rgba(147, 51, 234, 0.3)',
                borderRadius: '16px',
                color: 'white',
                fontSize: '16px',
                outline: 'none'
              }}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              style={{
                background: input.trim() ? 'linear-gradient(135deg, #9333ea, #ec4899)' : '#4a4a4a',
                color: 'white',
                padding: '16px 24px',
                borderRadius: '16px',
                border: 'none',
                cursor: input.trim() ? 'pointer' : 'not-allowed',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </div>
  );
}