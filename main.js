const but1 = document.getElementById('but1');
if(but1){
    but1.addEventListener('click', ()=>{
        window.location.href = 'index2.html'
    });
}
const but2 = document.getElementById('but2');
if(but2){
    but2.addEventListener('click', ()=>{
        window.location.href = 'index3.html'
    });
}

const nomPageLogin = 'login.html'; 
if (!window.location.pathname.endsWith(nomPageLogin) && !sessionStorage.getItem('acces_autorise')) {
    window.location.href = nomPageLogin;
}

const boutonConnexion = document.getElementById('bouton-connexion');
if (boutonConnexion) {
    boutonConnexion.addEventListener('click', () => {
        const pseudo = document.getElementById('champ-pseudo').value.trim();
        const mdp = document.getElementById('champ-mdp').value.trim();
        const erreur = document.getElementById('texte-erreur');

        if (!pseudo || !mdp) {
            erreur.textContent = "Remplis les deux champs !";
            return;
        }

        let comptes = JSON.parse(localStorage.getItem('liste_comptes') || '{}');

        if (comptes[pseudo]) {
            if (comptes[pseudo] === mdp) {
                sessionStorage.setItem('acces_autorise', pseudo);
                window.location.href = 'index.html';
            } else {
                erreur.textContent = "Mauvais mot de passe pour ce pseudo.";
            }
        } else {
            comptes[pseudo] = mdp;
            localStorage.setItem('liste_comptes', JSON.stringify(comptes));
            sessionStorage.setItem('acces_autorise', pseudo);
            window.location.href = 'index.html';
        }
    });
}
const but3 = document.getElementById('but3');
if(but3){
    but3.addEventListener('click', ()=>{
        window.location.href = 'index4.html'
    });
}

