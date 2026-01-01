import React, { useState } from 'react';
import { Mail, Phone, CheckCircle2, Dumbbell, ExternalLink, Smartphone, QrCode, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';
import { GROWTH_LAB_LOGO } from '../constants';

interface PaymentSectionProps {
  isDark: boolean;
}

const PaymentSection: React.FC<PaymentSectionProps> = ({ isDark }) => {
  const [imgError, setImgError] = useState(false);
  const [showQr, setShowQr] = useState(false);
  const upiLink = "upi://pay?pa=8825061493-3@ybl&pn=The%20Growth%20Lab&am=269&cu=INR";
  const qrCodeImageUrl = "https://lh3.googleusercontent.com/d/17mkfo4oU-lWUiqaG_Zv7u66XzFLDHBbX";

  const handlePayment = () => {
    window.location.href = upiLink;
  };

  const benefits = [
    "Easy to understand language",
    "Practical step-by-step use cases",
    "Study materials",
    "Free access to all future content"
  ];

  return (
    <div className={`max-w-4xl mx-auto p-8 md:p-12 rounded-[2.5rem] border transition-all duration-500 ${isDark ? 'bg-black/40 border-white/10' : 'bg-white/80 border-black/10 shadow-2xl'} backdrop-blur-xl`}>
      <div className="text-center mb-10">
        <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20 transform -rotate-2">
          {!imgError ? (
            <img 
              src={GROWTH_LAB_LOGO} 
              alt="Growth Lab" 
              onError={() => setImgError(true)}
              className="w-12 h-12 object-contain" 
            />
          ) : (
            <Dumbbell className="w-8 h-8 text-white" />
          )}
        </div>
        <h2 className={`text-3xl md:text-4xl font-heading mb-3 leading-tight uppercase tracking-tight ${isDark ? 'text-white mix-blend-difference' : 'text-black'}`}>Claim Your Physique</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10 items-center">
        <ul className="space-y-4">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="flex items-center space-x-3 pop-on-scroll" style={{ transitionDelay: `${idx * 50}ms` }}>
              <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className={`text-sm font-bold ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{benefit}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col justify-center items-center p-8 rounded-3xl bg-blue-600 text-white shadow-xl shadow-blue-500/20 relative overflow-hidden transition-transform hover:scale-105 duration-500">
          <p className="text-blue-100 font-bold uppercase tracking-widest text-[10px] mb-1">Total Value: <span className="line-through">₹1,500</span></p>
          <p className="text-5xl font-heading mb-1">₹269</p>
          <p className="text-blue-100 text-xs font-medium italic">Limited Time Access</p>
        </div>
      </div>

      <div className="flex flex-col space-y-6">
        <div className="relative group pop-on-scroll">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
          <button 
            onClick={handlePayment}
            className={`relative w-full py-6 px-8 rounded-2xl font-black text-xl flex items-center justify-center transition-all shadow-xl transform active:scale-[0.98] glow-hover ${isDark ? 'bg-white text-black hover:bg-gray-100' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
          >
            GET THE COURSE NOW
            <ExternalLink className={`ml-3 w-5 h-5 ${isDark ? 'text-blue-600' : 'text-white'}`} />
          </button>
        </div>

        <div className="pop-on-scroll" style={{ transitionDelay: '100ms' }}>
          <button 
            onClick={() => setShowQr(!showQr)}
            className={`w-full py-4 rounded-2xl border flex items-center justify-center font-bold text-sm tracking-widest transition-all duration-300 ${isDark ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white' : 'bg-gray-100 border-black/10 hover:bg-gray-200 text-black'}`}
          >
            <QrCode className="mr-2 w-4 h-4" />
            {showQr ? 'HIDE QR CODE' : 'PAY WITH QR'}
            {showQr ? <ChevronUp className="ml-2 w-4 h-4" /> : <ChevronDown className="ml-2 w-4 h-4" />}
          </button>
        </div>

        {showQr && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500 flex flex-col items-center">
            <p className="text-center text-xs font-black mb-4 uppercase tracking-[0.2em] text-blue-600">SCAN WITH ANY UPI APP</p>
            <div className={`w-72 h-72 p-4 rounded-3xl shadow-2xl overflow-hidden transition-all duration-700 hover:scale-105 flex items-center justify-center ${isDark ? 'bg-white' : 'bg-white border-2 border-black/5'}`}>
              <img 
                src={qrCodeImageUrl} 
                alt="Payment QR Code" 
                className="w-full h-full object-contain"
                style={{ transform: 'scale(1.2)' }}
                loading="eager"
              />
            </div>
          </div>
        )}

        {/* Enhanced Disclaimer / Activation Details Section */}
        <div className={`relative overflow-hidden p-8 rounded-[2rem] border transition-all duration-500 pop-on-scroll ${isDark ? 'bg-red-500/[0.03] border-red-500/20' : 'bg-red-50/30 border-red-500/30'}`}>
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <AlertCircle className="w-24 h-24 text-red-600" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="flex h-1.5 w-1.5 rounded-full bg-red-600 animate-ping"></div>
              <p className="text-center text-[10px] font-black uppercase tracking-[0.3em] text-red-600">Action Required For Enrollment</p>
            </div>
            
            <h3 className={`text-center text-lg md:text-xl font-bold mb-4 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Required Activation Details
            </h3>
            
            <p className={`text-center text-xs md:text-sm font-semibold leading-relaxed max-w-lg mx-auto ${isDark ? 'text-gray-300' : 'text-slate-800'}`}>
              To finalize your access, please send a <span className="text-glow-red underline decoration-2 underline-offset-4 cursor-default">screenshot of the payment confirmation</span> to our support team below. 
              Include your <span className="text-glow-red px-1.5 py-0.5 bg-red-500/10 rounded cursor-default">Full Name, Age, & Phone Number</span> for instant activation.
            </p>
          </div>
        </div>

        <div className="text-center pt-2 pop-on-scroll" style={{ transitionDelay: '200ms' }}>
          <div className="flex flex-col items-center justify-center space-y-2">
            <a href="mailto:aarush56kk@gmail.com" className="group flex items-center space-x-2">
              <Mail className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" />
              <p className="text-blue-600 font-bold text-sm md:text-base tracking-wide border-b border-transparent group-hover:border-blue-600/50 transition-all">aarush56kk@gmail.com</p>
            </a>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-green-600" />
              <p className={`font-black text-lg md:text-2xl tracking-tighter transition-all hover:text-blue-600 ${isDark ? 'text-white' : 'text-black'}`}>+91 8825061493</p>
            </div>
          </div>
        </div>
        
        <div className={`flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse pt-4 ${isDark ? 'text-gray-500' : 'text-gray-600'}`}>
          <Smartphone className="w-3.5 h-3.5" />
          <span>Best experienced on mobile with UPI apps</span>
        </div>
      </div>
    </div>
  );
};

export default PaymentSection;