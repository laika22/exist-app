import { useState } from 'react';
const PUBLIC_STRUCTURES = ["Lycée", "Collège", "École", "Université", "Centre de formation", "Autre"];
const PRIVATE_STRUCTURES = ["Association", "Entreprise", "École privée", "Autre"];

export default function WhoAreYou({data, setData, next}) {

   const [error, setError] = useState("");

  const handleNext = () => {
    // validation selon userType
    if (!data.userType) return setError("Veuillez choisir votre type");
    if (data.userType === "structure") {
      if (!data.structurePublicPrivate || !data.structureSubtype) 
        return setError("Tous les champs structure sont obligatoires");
    } else {
      if (!data.ageType || !data.age || !data.classe || !data.emploi || !data.recherche || !data.formationOrigine || !data.diplomes)
        return setError("Tous les champs particulier sont obligatoires");
    }
    setError("");
    next();
  };

  const structures = data.structurePublicPrivate === "public" ? PUBLIC_STRUCTURES :
                     data.structurePublicPrivate === "prive" ? PRIVATE_STRUCTURES : [];

  return (
    <div>
      {error && <p className="text-red-600 mb-4">{error}</p>}
      <h2 className="text-xl text-gray-600 font-semibold mb-4">Qui êtes-vous ?</h2>

      <div className="grid grid-cols-2 gap-4">
        <button className={`p-4 rounded-lg border ${data.userType==='structure' ? 'border-[#0B5FFF] shadow' : 'hover:shadow'}`}
          onClick={()=> setData({...data, userType:'structure'})}>Structure</button>
        <button className={`p-4 rounded-lg border ${data.userType==='particulier' ? 'border-[#0B5FFF] shadow' : 'hover:shadow'}`}
          onClick={()=> setData({...data, userType:'particulier'})}>Particulier</button>
      </div>

      {data.userType === 'structure' && (
        <div className="mt-4">
          <label className="block mb-2">Public / Privé</label>
          <select className="w-full p-2 border rounded" value={data.structurePublicPrivate}
            onChange={(e)=> setData({...data, structurePublicPrivate: e.target.value, structureSubtype: ""})}>
            <option value="">-- choisir --</option>
            <option value="public">Public</option>
            <option value="prive">Privé</option>
          </select>

          {data.structurePublicPrivate && (
            <select 
            className="mt-3 w-full p-2 border rounded"
            value={data.structureSubtype}
            onChange={(e)=> setData({...data, structureSubtype: e.target.value})}>
            <option value="">-- choisir le type --</option>
              {structures.map(opt => <option key={opt} value={opt}>{opt}</option>)}
            </select>
          )}

          {data.structureSubtype.toLowerCase() === "autre" && (
            <input className="mt-3 w-full p-2 border rounded" placeholder="Précisez..."
              value={data.otherText} onChange={(e)=> setData({...data, otherText: e.target.value})} />
          )}
        </div>
      )}

      {data.userType === "particulier" && (
        <div className="mt-4 flex flex-col gap-3">
          <input type="number" placeholder="Age" className="border rounded p-2" value={data.age} onChange={e=>setData({...data, age:e.target.value})}/>
          <input type="text" placeholder="Classe" className="border rounded p-2" value={data.classe} onChange={e=>setData({...data, classe:e.target.value})}/>
          <select value={data.emploi} className="border rounded p-2" onChange={e=>setData({...data, emploi:e.target.value})}>
            <option value="etudiant">Etudiant(e)</option>
            <option value="en_formation">En formation</option>
            <option value="apprentie">Apprenti(e)</option>
            <option value="en_emploi">En emploi</option>
            <option value="sans_emploi">Sans emploi</option>
          </select>
          <select value={data.recherche} className="border rounded p-2" onChange={e=>setData({...data, recherche:e.target.value})}>
            <option value="">Recherche</option>
            <option value="emploi">Emploi</option>
            <option value="formation">Formation</option>
            <option value="benevolat">Bénévolat</option>
            <option value="stage">Stage</option>
            <option value="alternance">Alternance</option>
          </select>
          <input type="text" placeholder="Formation d'origine" className="border rounded p-2" value={data.formationOrigine} onChange={e=>setData({...data, formationOrigine:e.target.value})}/>
          <input type="text" placeholder="Diplômes" className="border rounded p-2" value={data.diplomes} onChange={e=>setData({...data, diplomes:e.target.value})}/>
          <input type="email" placeholder="Email" className="border rounded p-2" value={data.email} onChange={e=>setData({...data, email:e.target.value})}/>
        </div>
      )}
      
      <div className="mt-6 flex justify-end">
       <button className="px-5 py-2 bg-[#0B5FFF] text-white rounded-lg" onClick={handleNext}>Suivant</button>

      </div>
    </div>
  );
}
