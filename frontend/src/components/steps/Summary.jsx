import { useState } from 'react';

export default function Summary({ data, prev }) {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await fetch((import.meta.env.VITE_API_URL || 'http://localhost:4000') + '/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      setDone(json);
    } catch (err) {
      setDone({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  // transforme les besoins en texte lisible
  const needsText = data.needs.length ? data.needs.join(', ') : 'Aucun';

  return (
    <div className="bg-gray-50 shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">Résumé de votre saisie</h2>

      <div className="space-y-2 text-gray-700">
        <p><strong>Type d’utilisateur :</strong> {data.userType || '—'}</p>
        {data.userType === 'structure' && (
          <>
            <p><strong>Public / Privé :</strong> {data.structurePublicPrivate || '—'}</p>
            <p><strong>Type de structure :</strong> {data.structureSubtype || '—'}</p>
          </>
        )}
        {data.userType === 'particulier' && (
          <>
            <p><strong>Âge :</strong> {data.ageType || '—'}</p>
            <p><strong>Email :</strong> {data.email || '—'}</p>
          </>
        )}
        <p><strong>Besoins :</strong> {needsText}</p>
        {data.otherText && <p><strong>Autre :</strong> {data.otherText}</p>}
      </div>

      <div className="mt-6 flex justify-between">
        <button className="px-5 py-2 border rounded" onClick={prev}>Modifier</button>
        <button
          className="px-5 py-2 bg-[#0B5FFF] text-white rounded-lg"
          onClick={handleSubmit}
          disabled={loading}
        >
  {loading ? 'Envoi...' : 'Confirmer et Envoyer'}
        </button>
      </div>

      {done && !done.error && (
        <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded text-green-800">
          Envoyé
        </div>
      )}

      {done && done.error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded text-red-600">
          {done.error}
        </div>
      )}
    </div>
  );
}