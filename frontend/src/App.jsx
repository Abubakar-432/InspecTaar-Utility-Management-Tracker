function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-brand-navy mb-3">
            Inspec-Taar
          </h1>
          <p className="text-xl text-muted">
            Stop Fearing Your Utility Bill
          </p>
        </div>

        {/* Color palette preview — confirms Tailwind config loaded */}
        <div className="bg-surface border border-line rounded-lg p-8 shadow-card">
          <h2 className="text-lg font-semibold mb-6">Brand Palette</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <div className="h-20 bg-brand-navy rounded" />
              <p className="text-sm text-muted">brand-navy</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-brand-blue rounded" />
              <p className="text-sm text-muted">brand-blue</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-brand-sky rounded" />
              <p className="text-sm text-muted">brand-sky</p>
            </div>
            <div className="space-y-2">
              <div className="h-20 bg-brand-pale rounded border border-line" />
              <p className="text-sm text-muted">brand-pale</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="space-y-2">
              <div className="h-16 bg-success rounded" />
              <p className="text-sm text-muted">success</p>
            </div>
            <div className="space-y-2">
              <div className="h-16 bg-warning rounded" />
              <p className="text-sm text-muted">warning</p>
            </div>
            <div className="space-y-2">
              <div className="h-16 bg-danger rounded" />
              <p className="text-sm text-muted">danger</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-line">
            <p className="text-sm text-muted">
              If you can see colored squares above, Tailwind is working and the
              IESCO/SNGPL palette is loaded correctly.
            </p>
          </div>
        </div>

        {/* Button preview */}
        <div className="mt-6 flex gap-3 justify-center">
          <button className="px-6 py-2.5 bg-brand-blue text-surface rounded-md font-medium hover:bg-brand-navy transition-colors">
            Primary Action
          </button>
          <button className="px-6 py-2.5 bg-surface border border-brand-blue text-brand-blue rounded-md font-medium hover:bg-brand-pale transition-colors">
            Secondary
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;