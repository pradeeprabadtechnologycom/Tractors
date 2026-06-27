import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function Contact() {
  const [searchParams] = useSearchParams()
  const prepopulatedSubject = searchParams.get('subject') || (searchParams.get('model') ? `Inquiry regarding ${searchParams.get('model')}` : '')

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(prepopulatedSubject)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setName('')
      setPhone('')
      setEmail('')
      setSubject('')
      setMessage('')
    }, 4500)
  }

  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Column Contact Cards */}
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-black text-slate-800 tracking-tight uppercase">Get in Touch</h1>
            <p className="text-slate-500 text-xs mt-1">Contact our regional dealers or submit an online support callback ticket.</p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b pb-2 border-slate-100 uppercase tracking-wide">Call Center</h3>
            <div className="text-xs space-y-1">
              <p className="text-slate-400">Toll Free Support helpline:</p>
              <p className="font-bold text-slate-800">1800-419-RJMT</p>
            </div>
            <div className="text-xs space-y-1">
              <p className="text-slate-400">Headquarters desk:</p>
              <p className="font-bold text-slate-800">+91 9999 123 456</p>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="font-extrabold text-slate-800 text-sm border-b pb-2 border-slate-100 uppercase tracking-wide">Support Desk</h3>
            <div className="text-xs space-y-1">
              <p className="text-slate-400">General Support Inbox:</p>
              <p className="font-bold text-slate-800">support@rjmtmachineries.com</p>
            </div>
            <div className="text-xs space-y-1">
              <p className="text-slate-400">Corporate partnerships:</p>
              <p className="font-bold text-slate-800">corporate@rjmtmachineries.com</p>
            </div>
          </div>
        </div>

        {/* Right Column Form */}
        <div className="md:col-span-2 bg-white border border-slate-200 shadow-xl rounded-2xl p-8">
          {submitted ? (
            <div className="py-12 flex flex-col items-center justify-center text-center space-y-3" id="contact-success-msg">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"/></svg>
              </div>
              <h3 className="font-extrabold text-slate-800 text-lg">Inquiry Submitted Successfully</h3>
              <p className="text-xs text-slate-500 max-w-sm">Thank you. An engineering representative from your nearest dealership zone will get in touch shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" id="detailed-contact-form">
              <h2 className="text-lg font-black text-slate-800 tracking-tight uppercase mb-4">Inquiry Form</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Your Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Pradeep Singh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="e.g. +91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Subject of Inquiry</label>
                <input
                  type="text"
                  placeholder="e.g. Backhoe Loader specifications query"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500 font-semibold"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Detailed Message</label>
                <textarea
                  rows="4"
                  placeholder="Describe your machinery payload requirements, target terrain, and requested attachments..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded px-3 py-2 text-xs text-slate-800 focus:outline-none focus:border-amber-500 leading-relaxed"
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-850 text-white font-extrabold py-2.5 rounded text-xs tracking-wider uppercase cursor-pointer transition-colors shadow-lg"
              >
                Submit Consultation Ticket
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  )
}
