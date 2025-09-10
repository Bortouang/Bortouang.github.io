/* let transactions = [
  { id: 1, titre: "Salaire", montant: 2000, categorie: "Salaire" },
  { id: 2, titre: "Courses", montant: -150, categorie: "Alimentation" },
  { id: 3, titre: "Bus", montant: -30, categorie: "Transport" },
]; */

let transactions = JSON.parse(localStorage.getItem("transaction")) || [];
document.querySelector("#filtrer").addEventListener("click", filtrage);
let titre = document.querySelector("#titre");
let montant = document.querySelector("#montant");
let categorie = document.querySelector("#categorie");
let btnAdd = document.querySelector("#ajouter");
let form = document.querySelector("#form");
let transvide = document.querySelector("#transvide");
let tableb = document.querySelector("#table");
let revenus = document.querySelector("#revenus");
let depenses = document.querySelector("#depenses");
let solde = document.querySelector("#solde");
let debut = null;
let fin = null;
filtrage();

function AfficherTransactions(transaction) {
  const table = document.querySelector("#corps");

  if (transaction.length === 0) {
    tableb.style.display = "none";
    transvide.style.display = "block";
    return;
  }

  tableb.style.display = "table";
  transvide.style.display = "none";
  table.innerHTML = transaction
    .map(
      (p) => `
            <tr>
                <td>${new Date(p.id).toLocaleDateString()}</td>
                <td>${p.title}</td>
                <td>${p.amount}</td>
                <td>${p.cat}</td>
                <td> <button class="btn-sup" data-id="${
                  p.id
                }">Supp</button> </td>
            </tr>
        `
    )
    .join("");
  let cal = [...transaction];
  let deja = cal.filter((x) => x.cat === "salaire");
  let revenue = deja.reduce((s, t) => s + t.amount, 0);
  revenus.textContent = revenue;

  let dep = cal.filter((x) => x.cat !== "salaire");
  let somme = dep.reduce((s, t) => s + t.amount, 0);
  depenses.textContent = somme;

  let reste = revenue - somme;
  solde.textContent = reste;
}

function filtrage(debut, fin) {
  let resultat = [...transactions];
  debut = new Date(document.querySelector("#debut").value).getTime();
  fin = new Date(document.querySelector("#fin").value).getTime() + 86400000 - 1;

  if (!debut) debut = -Infinity;
  if (!fin) fin = Infinity;
  resultat = resultat.filter((x) => x.id >= debut && x.id <= fin);

  AfficherTransactions(resultat);
}

function sauvegarde() {
  localStorage.setItem("transaction", JSON.stringify(transactions));
  AfficherTransactions(transactions);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = titre.value.trim();
  const amount = parseFloat(montant.value);
  const cat = categorie.value.trim();
  let ajout = { id: Date.now(), title, amount, cat };

  if ((title, amount, cat)) {
    transactions.push(ajout);
    sauvegarde();
    titre.value = "";
    montant.value = "";
  }
  AfficherTransactions(transactions);
});

tableb.addEventListener("click", (e) => {
  if (e.target.matches(".btn-sup")) {
    const index = parseInt(e.target.dataset.id);
    transactions = transactions.filter((x) => x.id != index);
    let resultat = debut && fin ? filtrage(debut, fin) : transactions;
    sauvegarde();
    AfficherTransactions(resultat);
  }
});
