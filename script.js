// ========================================
// RE-LUNCH : MENU ET PANIER
// ========================================

// Les plats et leurs prix seront complétés
// avec le menu officiel du restaurant.
const plats = [
    // POISSONS
    {
        id: 1,
        nom: "Bar braisé à la poêle",
        prix: 2000,
        description: "Bar avec complément",
        image:"images/Poisson-bar.jpeg"
    },
    {
        id: 2,
        nom: "Bar sauce basquaise",
        prix: 2500,
        description: "Bar avec complément",
        image:"images/Poisson-bar.jpeg"
    },
    {
        id: 3,
        nom: "Bar rôti",
        prix: 2500,
        description: "Bar avec complément",
        image:"images/Poisson-bar.jpeg"
    },
    {
        id: 4,
        nom: "Dane de poisson pané",
        prix: 2000,
        description: "Poisson pané avec complément",
        image:"images/Poisson-pané.jpeg "
    },
    {
        id: 5,
        nom: "Carpe à la poêle — petite",
        prix: 2000,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 6,
        nom: "Carpe à la poêle — moyenne",
        prix: 2500,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 7,
        nom: "Carpe à la poêle — grande",
        prix: 3000,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 8,
        nom: "Carpe rôtie — petite",
        prix: 2000,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 9,
        nom: "Carpe rôtie — moyenne",
        prix: 2500,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 10,
        nom: "Carpe rôtie — grande",
        prix: 3000,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 11,
        nom: "Carpe grillée — petite",
        prix: 1500,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 12,
        nom: "Carpe grillée — moyenne",
        prix: 2000,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },
    {
        id: 13,
        nom: "Carpe grillée — grande",
        prix: 2500,
        description: "Carpe avec complément",
        image:"images/Poisson-carpe.jpeg"
    },

    // POULET
    {
        id: 14,
        nom: "Poulet braisé — 1 morceau",
        prix: 1500,
        description: "Poulet avec complément",
        image:"images/Poulet-braisé.jpeg"
    },
    {
        id: 15,
        nom: "Poulet braisé — 2 morceaux",
        prix: 2500,
        description: "Poulet avec complément",
        image:"images/Poulet-braisé.jpeg"
    },
    {
        id: 16,
        nom: "Poulet braisé — 1/4",
        prix: 3000,
        description: "Poulet avec complément",
        image:"images/Poulet-braisé.jpeg"
    },
    {
        id: 17,
        nom: "Poulet braisé — demi-poulet",
        prix: 5000,
        description: "Poulet avec complément",
        image:"images/Poulet-braisé.jpeg"
    },
    {
        id: 18,
        nom: "Poulet braisé entier",
        prix: 10000,
        description: "Poulet avec complément",
        image:"images/Poulet-braisé.jpeg"
    },
    {
        id: 19,
        nom: "Poulet DG — 2 morceaux",
        prix: 2500,
        description: "Poulet DG",
        image:"images/Poulet-DG.jpeg"
    },
    {
        id: 20,
        nom: "Poulet DG — 1/4",
        prix: 3500,
        description: "Poulet DG",
        image:"images/Poulet-DG.jpeg"
    },
    {
        id: 21,
        nom: "Poulet DG — 2/4",
        prix: 6000,
        description: "Poulet DG",
        image:"images/Poulet-DG.jpeg"
    },
    {
        id: 22,
        nom: "Poulet mayonnaise",
        prix: 3500,
        description: "Poulet avec complément",
        image:"images/poulet-mayonnaise.jpeg"
    },
    {
        id: 23,
        nom: "poulet pané — 1 morceau",
        prix: 1500,
        description: "poulet pané avec complément",
        image:"images/poulet-pané.jpeg"
    },
    {
        id: 24,
        nom: "poulet grillé — 1 morceau",
        prix: 1500,
        description: "poulet grillé avec complément",
        image:"images/poulet-grillé.jpeg"
    },
    {
        id: 25,
        nom: "Poulet grillé — 2 morceaux",
        prix: 2000,
        description: "Poulet grillé avec complément",
        image:"images/poulet-grillé.jpeg"
    },
    {
        id: 26,
        nom: "Poulet grillé — 1/4",
        prix: 2500,
        description: "Poulet grillé avec complément",
        image:"images/poulet-grillé.jpeg"
    },
    {
        id: 27,
        nom: "Poulet grillé — demi-poulet",
        prix: 4000,
        description: "Poulet grillé avec complément",
        image:"images/poulet-grillé.jpeg"
    },
    {
        id: 28,
        nom: "Poulet grillé entier",
        prix: 8000,
        description: "Poulet grillé avec complément",
        image:"images/poulet-grillé.jpeg"
    },

    // VIANDE ET PÂTES
    {
        id: 29,
        nom: "Émincé de bœuf",
        prix: 2000,
        description: "Viande avec complément",
        image:"images/viande-émincée.jpeg"
    },
    {
        id: 30,
        nom: "Beefsteak",
        prix: 2000,
        description: "Viande avec complément",
        image:"images/Beefsteak.jpeg"
    },
    {
        id: 31,
        nom: "Farfalle bolognaise",
        prix: 2000,
        description: "Pâtes à la bolognaise",
        image:"images/Farfalle-bolognaise.jpeg"
    },
    {
        id: 32,
        nom: "Spaghetti polognaise",
        prix: 2500,
        description: "Spaghetti à la bolognaise",
        image:"images/Spaghetti.jpeg"
    },
    {
        id: 33,
        nom: "Spaghetti viande",
        prix: 1500,
        description: "Spaghetti à la viande",
        image:"images/Spaghetti.jpeg"
    },
    {
        id: 34,
        nom: "Ndolè sentimental",
        prix: 2500,
        description: "Ndolè avec complément",
        image:"images/Ndolè-sentimental.jpeg"
    },
    {
        id: 35,
        nom: "Tripes sautés",
        prix: 2500,
        description: "Tripes avec complément",
        image:"images/Tripes-sautés.jpeg"
    },

    // SHAWARMAS
    {
        id: 36,
        nom: "Shawarma",
        prix: 1000,
        description: "Un shawarma gourmand",
        image:"images/Shawarma.jpeg"
    },
    {
        id: 37,
        nom: "Extra shawarma",
        prix: 1500,
        description: "Un shawarma généreux",
        image:"images/shawarma.jpeg"
    },
    {
        id: 38,
        nom: "Shawarma kebab",
        prix: 1000,
        description: "Shawarma kebab",
        image:"images/Shawarma.jpeg"
    },
    {
    id: 39,
    nom: "Pomme plantain + spaghetti viande",
    prix: 1000,
    description: "Spaghetti viande avec pomme plantain",
    image:"images/Spaghetti.jpeg"
},
{
    id: 40,
    nom: "Pomme + spaghetti viande",
    prix: 1000,
    descrpion: "Spaghetti viande avec pomme",
    image:"images/Spaghetti.jpeg"
},
{
    id: 41,
    nom: "Plantain + spaghetti viande",
    prix: 1000,
    description: "Spaghetti viande avec plantain",
    image:"images/Spaghetti.jpeg"
},
{
    id: 42,
    nom: "Pomme plantain + spaghetti",
    prix: 1000,
    description: "Spaghetti avec pomme plantain",
    image:"images/Spaghetti.jpeg"
},
];   
// Le panier du client
let panier = [];

// Formater les prix en FCFA
function formaterPrix(prix) {
    return prix.toLocaleString("fr-FR") + " FCFA";
}

// Afficher les plats sur le site
// Afficher les plats regroupés par type
function afficherPlats() {
    const liste = document.getElementById("liste-plats");

    if (!liste) {
        console.error("La zone du menu est introuvable.");
        return;
    }

    liste.innerHTML = "";

    const groupes = [
        { nom: "Nos bars", ids: [1, 2, 3], emoji: "🐟" },
        { nom: "Poisson pané", ids: [4], emoji: "🐟" },
        { nom: "Nos carpes", ids: [5, 6, 7, 8, 9, 10, 11, 12, 13], emoji: "🐟" },
        { nom: "Poulet braisé", ids: [14, 15, 16, 17, 18], emoji: "🍗" },
        { nom: "Poulet DG", ids: [19, 20, 21], emoji: "🍗" },
        { nom: "Poulet mayonnaise", ids: [22], emoji: "🍗" },
        { nom: "Poulet pané", ids: [23], emoji: "🍗" },
        { nom: "Poulet grillé", ids: [24, 25, 26, 27, 28], emoji: "🍗" },
        { nom: "Émincé de bœuf", ids: [29], emoji: "🥩" },
        { nom: "Beefsteak", ids: [30], emoji: "🥩" },
        { nom: "Farfalle bolognaise", ids: [31], emoji: "🍝" },
        { nom: "Spaghetti", ids: [32, 33, 39, 40, 41, 42], emoji: "🍝" },
        { nom: "Ndolè sentimental", ids: [34], emoji: "🍲" },
        { nom: "Tripes sautées", ids: [35], emoji: "🍲" },
        { nom: "Nos shawarmas", ids: [36, 37, 38], emoji: "🌯" }
    ];

    groupes.forEach(function(groupe) {
        const carte = document.createElement("article");
        carte.className = "carte-plat";

        const platsDuGroupe = plats.filter(function(plat) {
            return groupe.ids.includes(plat.id);
        });

        const platAvecImage = platsDuGroupe.find(function(plat) {
            return plat.image && plat.image.trim() !== "";
        });

        const visuel = platAvecImage
            ? `<img src="${platAvecImage.image}" alt="${groupe.nom}">`
            : `<span style="font-size: 55px;">${groupe.emoji}</span>`;

        const variantes = platsDuGroupe.map(function(plat) {
            return `
                <div style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 10px;
                    padding: 10px 0;
                    border-bottom: 1px solid #eee;
                ">
                    <div>
                        <div>${plat.nom}</div>
                        <strong>${formaterPrix(plat.prix)}</strong>
                    </div>

                    <button
                        type="button"
                        onclick="ajouterAuPanier(${plat.id})"
                        ${plat.prix <= 0 ? "disabled" : ""}
                    >
                        Choisir
                    </button>
                </div>
            `;
        }).join("");

        carte.innerHTML = `
            <div class="image-plat">
                ${visuel}
            </div>

            <div class="infos-plat">
                <h3>${groupe.nom}</h3>
                ${variantes}
            </div>
        `;

        liste.appendChild(carte);
    });
}
// un plat au panier
function ajouterAuPanier(id) {
    const plat = plats.find(function (element) {
        return element.id === id;
    });

    if (!plat || plat.prix <= 0) {
        alert("Le prix de ce plat doit d'abord être confirmé.");
        return;
    }

    const elementPanier = panier.find(function (element) {
        return element.id === id;
    });

    if (elementPanier) {
        elementPanier.quantite++;
    } else {
        panier.push({
            id: plat.id,
            nom: plat.nom,
            prix: plat.prix,
            quantite: 1
        });
    }

    afficherPanier();
}

// Afficher le contenu du panier
function afficherPanier() {
    const contenu = document.getElementById("contenu-panier");
    const totalElement = document.getElementById("total-panier");

    let total = 0;

    if (!contenu || !totalElement) {
        console.error("La zone du panier est introuvable.");
        return;
    }

    contenu.innerHTML = "";

    if (panier.length === 0) {
        contenu.textContent = "Votre panier est vide pour le moment.";
    }

    panier.forEach(function (element) {
        const ligne = document.createElement("div");
        ligne.className = "ligne-panier";

        const sousTotal = element.prix * element.quantite;
        total += sousTotal;

        ligne.innerHTML = `
            <span>
                ${element.nom} × ${element.quantite}
            </span>

            <strong>${formaterPrix(sousTotal)}</strong>

            <button
                onclick="modifierQuantite(${element.id}, -1)"
                aria-label="Diminuer la quantité"
            >−</button>

            <button
                onclick="modifierQuantite(${element.id}, 1)"
                aria-label="Augmenter la quantité"
            >+</button>

            <button
                onclick="retirerDuPanier(${element.id})"
            >Retirer</button>
        `;

        contenu.appendChild(ligne);
    });

    totalElement.textContent = formaterPrix(total);
}

// Modifier la quantité d'un plat
function modifierQuantite(id, variation) {
    const element = panier.find(function (plat) {
        return plat.id === id;
    });

    if (!element) {
        return;
    }

    element.quantite += variation;

    if (element.quantite <= 0) {
        retirerDuPanier(id);
        return;
    }

    afficherPanier();
}

// Retirer un plat du panier
function retirerDuPanier(id) {
    panier = panier.filter(function (plat) {
        return plat.id !== id;
    });

    afficherPanier();
}
function afficherComplements() {
    const liste = document.getElementById("liste-plats");
    if (!liste) return;

    const carte = document.createElement("article");
    carte.className = "carte-plat";
    carte.style.cssText =
        "background:white;color:#222;padding:15px;border-radius:10px;margin:20px 0;";

    const complements = [
    { id: 101, nom: "Frite de plantain mûr", prix: 500 },
    { id: 102, nom: "Frite de pomme", prix: 500 },
    { id: 103, nom: "Pomme à vapeur", prix: 500 },
    { id: 104, nom: "Plantain à vapeur", prix: 500 },
    { id: 105, nom: "Riz au curry", prix: 500 },
    { id: 106, nom: "Riz aux légumes", prix: 500 },
    { id: 107, nom: "Riz nature", prix: 500 }
];

    carte.innerHTML = `
        <h2 style="text-align:center;background:#f3b900;padding:12px;border-radius:8px;">
            COMPLÉMENTS
        </h2>

        <div style="height:160px;border:2px dashed #aaa;border-radius:8px;
        display:flex;align-items:center;justify-content:center;margin-bottom:15px;">
        <img src="images/Complements.jpeg"
        alt="Nos compléments"
        style="width:100%;height:100%;object-fit:cover;border-radius:10px;">
        </div>

        <p>Choisissez votre complément :</p>

        ${complements.map(function(c) {
            return `
                <label style="display:block;padding:10px 0;border-bottom:1px solid #ddd;">
                    <input type="radio" name="choix-complement" value="${c.id}">
                    ${c.nom}
                    <span style="float:right;">
                        ${c.prix === null ? "Prix à confirmer" : "500 FCFA"}
                    </span>
                </label>
            `;
        }).join("")}

        <button id="btn-ajouter-complement" type="button"
        style="margin-top:15px;padding:12px;background:#f3b900;
        border:0;border-radius:6px;cursor:pointer;">
            Ajouter au panier
        </button>
    `;

    liste.appendChild(carte);

    carte.querySelector("#btn-ajouter-complement").addEventListener("click", function() {
        const choix = carte.querySelector('input[name="choix-complement"]:checked');

        if (!choix) {
            alert("Choisissez d'abord un complément.");
            return;
        }

        const complement = complements.find(function(c) {
            return c.id === Number(choix.value);
        });

        if (complement.prix === null) {
            alert("Le prix de ce complément doit être confirmé avant la commande.");
            return;
        }

        const existant = panier.find(function(item) {
            return item.id === complement.id;
        });

        if (existant) {
            existant.quantite++;
        } else {
            panier.push({
                id: complement.id,
                nom: complement.nom,
                prix: complement.prix,
                quantite: 1
            });
        }

        afficherPanier();
        alert("Complément ajouté au panier !");
    });
}

// Initialiser le site
document.addEventListener("DOMContentLoaded", function () {
    afficherPlats();
    afficherComplements();
    afficherPanier();

    // Envoyer la commande sur WhatsApp
    const boutonCommander = document.getElementById("bouton-commander");

    if (boutonCommander) {
        boutonCommander.addEventListener("click", function () {
            const numero = "237657611743";

            if (panier.length === 0) {
                alert("Votre panier est vide !");
                return;
            }

            let message = "Bonjour Re-LUNCH ! Je souhaite confirmer ma commande.\n\n";
            message += "MA COMMANDE :\n";

            let total = 0;

            panier.forEach(function (plat) {
                const sousTotal = plat.prix * plat.quantite;
                total += sousTotal;

                message += "- " + plat.nom
                    + " x " + plat.quantite
                    + " = " + sousTotal + " FCFA\n";
            });

            message += "\nTOTAL : " + total + " FCFA";
            message += "\n\nMerci de confirmer ma commande.";

            const lien = "https://wa.me/" + numero
                + "?text=" + encodeURIComponent(message);

            window.open(lien, "_blank");
        });
    }
});