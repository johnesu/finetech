export function SplashOverlay() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800">
      <div className="flex flex-col items-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
          <span className="text-3xl font-bold text-white">FP</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white">FinPay</h1>
        <p className="mt-1 text-sm text-white/70">Your trusted financial companion</p>
      </div>
      <div className="absolute bottom-12">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-2 w-2 rounded-full bg-white/60"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
