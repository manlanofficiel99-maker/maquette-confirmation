/* ============================================================
   TOUT CE QUI CHANGE D'UNE CONFIRMATION À L'AUTRE EST ICI.
   Modifiez le texte entre guillemets, enregistrez, rechargez la page.
   ============================================================ */
window.INVITATION = {
  // true = affiche « Exemple de démonstration » et des invités fictifs.
  // Mettez false pour un vrai client.
  demo: true,

  // Année-mois-jourTheure (heure de Ouagadougou)
  debut: "2027-05-16T09:00:00Z",
  fin: "2027-05-16T17:00:00Z",
  reponseAvant: "avant le 2 mai",

  prenom: "Grâce",
  noms: "Grâce Kaboré",
  parents: "Clarisse et Jean-Baptiste, ses parents",
  marraine: "Véronique, sa marraine",
  ville: "Ouagadougou",

  // La phrase d'ouverture. Avec un lien personnalisé, le nom de l'invité vient devant.
  ouverture: "Grâce va être confirmée.",
  titreMot: "Elle a dit oui",
  mot: "Le jour de son baptême, nous avons répondu à sa place. Cette fois, Grâce répond elle-même. Le dimanche de la Pentecôte, l'évêque posera la main sur sa tête. Venez prier avec elle.",

  // Portrait : photo sans fond, coupée au buste. Vide = le vitrail seul.
  photos: { portrait: "images/grace.webp", proche: "images/frere.webp" },
  descriptions: {
    portrait: "Grâce, souriante, une croix en argent autour du cou",
    proche: "Emmanuel, le petit frère de Grâce, en chemise blanche"
  },

  // Quelques mots d'un proche. Mettez proche: null pour retirer cette partie.
  proche: {
    titre: "Son petit frère portera le cierge",
    texte: "« Grâce m'a appris le Notre Père sur le chemin de l'école. J'oubliais toujours la fin, alors on recommençait. Ce jour-là, je marcherai devant elle. »",
    nom: "Emmanuel, 9 ans"
  },

  // Les sept dons. couleur : celle du verre. souhait : ce que l'invité envoie.
  dons: [
    { nom: "Sagesse", sens: "Goûter ce qui est bon", souhait: "la sagesse", couleur: "#f9b91c" },
    { nom: "Intelligence", sens: "Comprendre avec le cœur", souhait: "l'intelligence", couleur: "#f26a1b" },
    { nom: "Conseil", sens: "Choisir le bon chemin", souhait: "le conseil", couleur: "#12a572" },
    { nom: "Force", sens: "Tenir quand c'est dur", souhait: "la force", couleur: "#e01a45" },
    { nom: "Science", sens: "Voir Dieu dans sa création", souhait: "la science", couleur: "#1f9fe0" },
    { nom: "Piété", sens: "Prier comme on parle à un père", souhait: "la piété", couleur: "#3a5cf0" },
    { nom: "Crainte de Dieu", sens: "S'émerveiller devant lui", souhait: "la crainte de Dieu", couleur: "#9a4df0" }
  ],

  tenue: "Venez en rouge ou en blanc si vous le pouvez : le rouge est la couleur de la Pentecôte.",

  // recherche : ce que Google Maps doit chercher. Vide = pas de bouton Itinéraire.
  // contact : la personne qui guide les invités. Demandez-lui son accord, son
  //   numéro sera visible par tous. Effacez la ligne s'il n'y a personne.
  programme: [
    { heure: "8 h 30", titre: "L'accueil", lieu: "Parvis de la cathédrale", detail: "Les places se remplissent vite. La famille s'assoit à gauche de l'allée.",
      recherche: "Cathédrale de l'Immaculée Conception, Ouagadougou",
      contact: { nom: "Pascal", accueil: "vous attend sur le parvis", numero: "+226 00 00 00 41" } },
    { heure: "9 h", titre: "La messe", lieu: "Cathédrale de Ouagadougou", detail: "Grâce est confirmée avec les jeunes de sa paroisse. Gardez vos téléphones silencieux." },
    { heure: "11 h 30", titre: "Les photos", lieu: "Devant la cathédrale", detail: "D'abord avec sa marraine, puis avec vous tous." },
    { heure: "13 h", titre: "Le repas", lieu: "Cour des Kaboré, Cissin", detail: "Riz gras, poulet braisé et bissap. Les chants continuent après le dessert.",
      recherche: "Cissin, Ouagadougou",
      contact: { nom: "Odile", accueil: "vous guide jusqu'à la cour", numero: "+226 00 00 00 42" } }
  ],

  lieu: {
    nom: "La cathédrale de Ouagadougou",
    adresse: "Centre-ville, Ouagadougou",
    repere: "Garez-vous tôt : le dimanche de la Pentecôte, les rues autour sont pleines dès 8 h.",
    recherche: "Cathédrale de l'Immaculée Conception, Ouagadougou"
  },

  // lien : lien de paiement donné par le client (facultatif, commence par https://)
  cadeau: {
    titre: "Un geste pour elle",
    texte: "Votre prière suffit. Si vous voulez aussi l'aider, Grâce met de côté pour ses études. Vérifiez le nom avant de valider l'envoi.",
    comptes: [
      { service: "Orange Money", numero: "+226 00 00 00 43", titulaire: "Clarisse Kaboré", lien: "" },
      { service: "Moov Money", numero: "+226 00 00 00 44", titulaire: "Jean-Baptiste Kaboré", lien: "" }
    ]
  },

  // Numéro WhatsApp qui reçoit les réponses, sans + ni espace : "22670123456".
  // Vide = WhatsApp demande à qui envoyer (pratique pour la démonstration).
  whatsapp: "",

  // Votre signature en bas de page (nom ou agence). Vide = ligne masquée.
  signature: { texte: "", whatsapp: "" },

  // LISTE EN LIGNE (voir liste-en-ligne/GUIDE.txt). Vides = démonstration.
  listeEnLigne: "",
  tableau: "",

  // Code de la liste de démonstration : ce n'est pas une vraie protection.
  codeListe: "1234"
};
