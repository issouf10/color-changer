document.addEventListener('DOMContentLoaded', () => {
    // Sélection des éléments DOM par leur ID
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');

    /**
     * Génère une couleur hexadécimale aléatoire.
     * La boucle itère 6 fois pour choisir 6 caractères parmi la chaîne 'letters'.
     * @returns {string} Une chaîne de caractères représentant la couleur (ex: #3E4B5A)
     */
    function getRandomColor() {
        const letters = '0123456789ABCDEF';
        let color = '#';
        for (let i = 0; i < 6; i++) {
            // Math.random() génère un nombre entre 0 et 1, multiplié par 16 pour l'index
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // On vérifie que le bouton existe avant d'ajouter l'écouteur pour éviter les erreurs
    if (changeColorBtn) {
        changeColorBtn.addEventListener('click', () => {
            const newColor = getRandomColor();
            
            // Modification de la propriété de style 'backgroundColor' de la boîte
            colorBox.style.backgroundColor = newColor;
        });
    }
});