import MultiStepForm from './components/MultiStepForm'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-600 text-center mb-6">
    EXIST — Accompagnement Jeunesse
    </h1>
        <p className="text-gray-600">
          Plateforme de mise en relation entre structures et jeunes
        </p>
      </header>

      <MultiStepForm />

    
    </div>
  )
}
