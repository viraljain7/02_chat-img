import React from 'react'

function RightSideLoginPage() {
  return (
    <div className="hidden lg:flex w-1/2 bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 relative overflow-hidden">
        {/* Background shapes */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 left-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-purple-500/10 rounded-full blur-3xl"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center p-16 text-white">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-8 border border-white/20">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Trusted by 50,000+ teams</span>
            </div>

            <h1 className="text-5xl font-bold mb-6 leading-tight">
              Messaging built for modern teams
            </h1>
            <p className="text-xl text-blue-100 mb-12 leading-relaxed">
              Secure, fast and scalable chat for businesses that value reliability.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              <div className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
                  <div className="text-sm font-medium text-blue-200 mb-2">
                    Latency
                  </div>
                  <div className="text-3xl font-bold">&lt;50ms</div>
                </div>
              </div>

              <div className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
                  <div className="text-sm font-medium text-blue-200 mb-2">
                    Uptime
                  </div>
                  <div className="text-3xl font-bold">99.99%</div>
                </div>
              </div>

              <div className="group">
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105">
                  <div className="text-sm font-medium text-blue-200 mb-2">
                    Security
                  </div>
                  <div className="text-3xl font-bold">E2E</div>
                </div>
              </div>
            </div>

            {/* Testimonial */}
            <div className="mt-12 bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-linear-to-br from-blue-400 to-indigo-400 rounded-full flex items-center justify-center shrink-0 text-xl font-bold">
                  S
                </div>
                <div>
                  <p className="text-blue-50 mb-3 italic">
                    "ChatPro transformed how our remote team collaborates. The speed and reliability are unmatched."
                  </p>
                  <div className="text-sm">
                    <div className="font-semibold">Sarah Chen</div>
                    <div className="text-blue-200">CTO, TechFlow Inc.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  )
}

export default RightSideLoginPage
