const NEEDS = [
  "Coaching scolaire",
  "Aide à la scolarité",
  "Anglais",
  "Aide à l'orientation",
  "Préparation Parcoursup",
  "Préparation concours",
  "Projet voyage / Erasmus",
  "Autre"
];

export default function NeedsStep({ data, setData, next, prev }) {
  const toggleNeed = (n) => {
    setData((prevData) => {
      const has = prevData.needs.includes(n);
      return {
        ...prevData,
        needs: has
          ? prevData.needs.filter((x) => x !== n)
          : [...prevData.needs, n]
      };
    });
  };

  const handleOtherChange = (e) => {
    setData((prevData) => ({ ...prevData, otherText: e.target.value }));
  };

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Vos besoins</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        {NEEDS.map((n) => {
          const selected = data.needs.includes(n);
          return (
            <button
              key={n}
              type="button"
              onClick={() => toggleNeed(n)}
              className={`text-left p-4 rounded-lg border transition ${
                selected
                  ? "border-[#0B5FFF] shadow"
                  : "border-gray-300 hover:shadow"
              }`}
            >
              {n}
            </button>
          );
        })}
      </div>

      {data.needs.includes("Autre") && (
        <textarea
          className="mt-4 w-full p-2 border rounded"
          placeholder="Précisez..."
          value={data.otherText}
          onChange={handleOtherChange}
        />
      )}

      <div className="mt-6 flex justify-between">
        <button type="button" className="px-5 py-2 border rounded" onClick={prev}>
          Précédent
        </button>
        <button
          type="button"
          className="px-5 py-2 bg-[#0B5FFF] text-white rounded-lg"
          onClick={next}
        >
          Suivant
        </button>
      </div>
    </div>
  );
}
