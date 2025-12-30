// frontend/src/components/MultiStepForm.jsx
import { useState } from 'react';
import WhoAreYou from './steps/WhoAreYou';
import NeedsStep from './steps/NeedsStep';
import Summary from './steps/Summary';

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    userType: "",
    structurePublicPrivate: "",
    structureSubtype: "",
    ageType: "",
    age: "",
    classe: "",
    emploi: "",
    recherche: "",
    formationOrigine: "",
    diplomes: "",
    needs: [],
    otherText: "",
    email: ""
  });

  const next = () => setStep(s => s + 1);
  const prev = () => setStep(s => s - 1);

  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center p-6 text-[#0B5FFF]">
      <div className="w-full max-w-4xl">
        <header className="mb-8 text-center">
          <h1 className="text-3xl font-bold">EXIST — Accompagnement Jeunesse</h1>
          <p className="text-[#0B5FFF]">Plateforme de mise en relation entre structures et jeunes</p>
        </header>

        <div className="bg-white shadow-xl rounded-2xl p-6">
          {step === 1 && <WhoAreYou data={data} setData={setData} next={next} />}
          {step === 2 && <NeedsStep data={data} setData={setData} next={next} prev={prev} />}
          {step === 3 && <Summary data={data} prev={prev} />}
        </div>
      </div>
    </div>
  );
}
