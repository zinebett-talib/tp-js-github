function infosEtudiant(nom, note) {
  let resultat = note >= 10 ? "Admis": "Ajourne";
    return `${nom} : ${note}/20 → ${resultat}`;
}

// Test
console.log(infosEtudiant("zineb", 17));
