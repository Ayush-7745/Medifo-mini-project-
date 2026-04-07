import React from 'react';
import { Link } from 'react-router-dom';
import { Search, ShieldCheck, MapPin, Activity, ArrowRight, Star, Heart, CheckCircle2, Navigation } from 'lucide-react';

export const Home = () => {
  return (
    <div className="flex flex-col items-center overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex items-center justify-center pt-20 pb-32 px-4 bg-slate-900">
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary-600/30 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-secondary-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-[10%] left-[20%] w-[35%] h-[35%] bg-blue-600/20 rounded-full blur-[110px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center space-y-12 px-4">
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full animate-fade-in shadow-2xl">
             <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
             <span className="text-white font-black text-xs uppercase tracking-[0.3em]">Next Gen Health Platform</span>
          </div>
          
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-black text-white leading-[1.05] tracking-tight animate-slide-up">
              Healthcare <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-secondary-400">Reimagined.</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed animate-fade-in">
              The world's most advanced medicine search & pharmacy locator. 
              Real-time stock tracking with verified medical insights.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 animate-slide-up">
            <Link to="/signup" className="group w-full sm:w-auto bg-primary-600 hover:bg-primary-500 text-white font-black py-5 px-12 rounded-[2rem] shadow-2xl shadow-primary-600/30 transition-all transform hover:-translate-y-1 active:scale-95 flex items-center justify-center text-lg">
              Get Started <ArrowRight className="ml-3 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/medicine-search" className="group w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/10 font-black py-5 px-12 rounded-[2rem] shadow-xl transition-all transform hover:-translate-y-1 flex items-center justify-center text-lg">
              <Search className="mr-3 w-5 h-5" /> Search Medicines
            </Link>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 border-t border-white/5 max-w-4xl mx-auto animate-fade-in">
             <div className="text-center">
                <div className="text-3xl font-black text-white">50k+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Users</div>
             </div>
             <div className="text-center">
                <div className="text-3xl font-black text-white">1.2k+</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Pharmacies</div>
             </div>
             <div className="text-center">
                <div className="text-3xl font-black text-white">4.9/5</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Rating</div>
             </div>
             <div className="text-center">
                <div className="text-3xl font-black text-white">24/7</div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Support</div>
             </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-4 w-full max-w-7xl relative">
        <div className="text-center mb-20 space-y-4">
           <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">How it works?</h2>
           <p className="text-slate-500 font-medium text-lg">Powerful features for patients and professionals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Feature 1 */}
          <div className="group bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-primary-500 transition-all duration-500 transform hover:-translate-y-2">
            <div className="bg-primary-50 group-hover:bg-primary-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 transition-colors duration-500">
              <Search className="h-10 w-10 text-primary-600 group-hover:text-white transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Medicine Discovery</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Advanced AI-powered search for medicine uses, side effects, and verified safety warnings.</p>
            <div className="mt-8 flex items-center text-primary-600 font-black text-xs uppercase tracking-widest group-hover:gap-2 transition-all">
               Explore <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100" />
            </div>
          </div>
          
          {/* Feature 2 */}
          <div className="group bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-primary-500 transition-all duration-500 transform hover:-translate-y-2">
            <div className="bg-blue-50 group-hover:bg-blue-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 transition-colors duration-500">
              <Navigation className="h-10 w-10 text-blue-600 group-hover:text-white transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Stock Locator</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Interactive map shows real-time availability in nearby stores. No more calling around.</p>
            <div className="mt-8 flex items-center text-blue-600 font-black text-xs uppercase tracking-widest group-hover:gap-2 transition-all">
               Locate <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100" />
            </div>
          </div>
          
          {/* Feature 3 */}
          <div className="group bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-primary-500 transition-all duration-500 transform hover:-translate-y-2">
            <div className="bg-green-50 group-hover:bg-green-600 w-20 h-20 rounded-[2rem] flex items-center justify-center mb-8 transition-colors duration-500">
              <ShieldCheck className="h-10 w-10 text-green-600 group-hover:text-white transition-colors duration-500" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">Verified Trust</h3>
            <p className="text-slate-500 font-medium leading-relaxed">Direct connection to pharmacy inventory systems ensures 99% accuracy in stock status.</p>
            <div className="mt-8 flex items-center text-green-600 font-black text-xs uppercase tracking-widest group-hover:gap-2 transition-all">
               Verify <ArrowRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Quote / Bottom CTA */}
      <section className="py-20 w-full bg-slate-50 border-y border-slate-200 px-4">
         <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="flex justify-center gap-1">
               {[1,2,3,4,5].map(i => <Star key={i} className="w-6 h-6 text-amber-400 fill-current" />)}
            </div>
            <blockquote className="text-3xl md:text-4xl font-black text-slate-900 italic leading-tight">
               "Medinfo changed how I manage my medications. Finding emergency supplies is now a matter of seconds."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
               <img src="https://i.pravatar.cc/100?img=12" alt="Reviewer" className="w-12 h-12 rounded-full ring-4 ring-white shadow-lg" />
               <div className="text-left">
                  <div className="font-black text-slate-900">Dr. Sarah Johnson</div>
                  <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">Medical Professional</div>
               </div>
            </div>
         </div>
      </section>

      {/* Final Section */}
      <footer className="w-full bg-slate-900 py-12 border-t border-white/5">
         <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
               <Activity className="w-8 h-8 text-primary-500" />
               <span className="text-xl font-black text-white tracking-tight">Medinfo</span>
            </div>
            <div className="flex gap-8 text-slate-400 text-sm font-bold uppercase tracking-widest">
               <a href="#" className="hover:text-primary-400">Privacy</a>
               <a href="#" className="hover:text-primary-400">T&C</a>
               <a href="#" className="hover:text-primary-400">Contact</a>
            </div>
            <p className="text-slate-500 text-xs font-medium italic">© 2026 Medinfo Health. All rights reserved.</p>
         </div>
      </footer>
    </div>
  );
};
