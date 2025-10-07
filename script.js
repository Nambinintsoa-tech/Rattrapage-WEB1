const nomInput = document.getElementById('nomDepense');
const montantInput = document.getElementById('montantDepense');
const categorieSelect = document.getElementById('categorie');
const validerBtn = document.getElementById('valider');
const annulerBtn = document.getElementById('annuler');
const colorerBtn = document.getElementById('colorer');
const tableau = document.getElementById('tableDepenses').querySelector('tbody');
validerBtn.addEventListener('click', () => {
    const nom = nomInput.value.trim();
    const montant = montantInput.value.trim();
    const categorie = categorieSelect.value;  if (nom === "" || montant === "") {
        alert("Veuillez remplir tous les champs !");
        return;
    }
    const newRow = document.createElement('tr');

    newRow.innerHTML = `<td>${nom}</td><td>${montant}</td><td>${categorie}</td>`;
    tableau.appendChild(newRow);  nomInput.value = "";
    montantInput.value = "";
    categorieSelect.value = "Nourriture";
});annulerBtn.addEventListener('click', () => {

    nomInput.value = "";
    montantInput.value = "";
    categorieSelect.value = "Nourriture";
});
colorerBtn.addEventListener('click', () => {
    const lignes = tableau.querySelectorAll('tr');
    lignes.forEach(ligne => {
        const categorie = ligne.cells[2].textContent;
        if (categorie === "Nourriture") {
            ligne.classList.toggle('nourriture'); // alterne la couleur
             }
            });
});