export default function AuthLayout({
  title,
  subtitle,
  children
}) {
  return (
    <div className="min-h-screen bg-[#f4f6f9] flex items-center justify-center p-6">

      <div className="w-full max-w-6xl h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl grid lg:grid-cols-2">

        {/* LEFT SIDE */}
        <div className="relative hidden lg:block">

          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200"
            alt="doctor"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-blue-900/30" />

          <div className="absolute bottom-12 left-10 text-white">

            <div className="flex items-center gap-3 mb-6">

              <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center">
                <span className="text-blue-600 font-bold text-2xl">
                  M
                </span>
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  MediCare Plus
                </h2>
              </div>

            </div>

            <p className="text-lg max-w-md mb-8">
              Empowering Healthcare.
              One Click at a Time.
              Your Health. Your Records.
              Your Control.
            </p>

            <div className="space-y-3 text-base">

              <p>✓ Online Doctor Consultation</p>

              <p>✓ Appointment Booking System</p>

              <p>✓ Digital Medical Records</p>

              <p>✓ AI Healthcare Assistant</p>

              <p>✓ Prescription Management</p>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center px-10 py-10">

         <div className="w-full max-w-[420px]">

           <div className="mb-10">

  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold mb-6 shadow-lg">
    M
  </div>

  <h1 className="text-5xl font-bold text-gray-900 leading-tight">
    {title}
  </h1>

  <p className="text-gray-500 mt-3 text-lg">
    {subtitle}
  </p>

</div>

            {children}

          </div>

        </div>

      </div>

    </div>
  );
}