export default function Footer() {
  return (
    <footer className="border-t border-dark-400 bg-dark-800/50 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center text-white font-bold text-[10px]">
              SG
            </div>
            <span className="text-sm text-dark-200">
              SqlGenie — Natural language to SQL
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-dark-300">
            <span>10 free queries/day</span>
            <span className="text-dark-400">•</span>
            <span>$9/mo unlimited</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
