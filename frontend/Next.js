import { supabase } from "@/lib/supabaseClient";

async function enregistrerDonnees(data) {
  const { error } = await supabase
    .from("inscriptions")
    .insert([data]);

  if (error) {
    console.error(error);
    alert("Erreur lors de l’enregistrement.");
  } else {
    alert("Demande envoyée !");
  }
}
