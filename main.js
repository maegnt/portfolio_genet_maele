// Vidéo d'accueil : certains navigateurs bloquent l'autoplay, on réessaie en silence.
const video = document.querySelector('.discover__video');

if (video) {
  video.muted = true;

  // Respect des personnes qui ont réduit les animations : on met la vidéo en pause.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) {
    video.removeAttribute('autoplay');
    video.pause();
  } else {
    video.play().catch(() => { /* autoplay bloqué : le poster reste affiché */ });
  }

  // Pause quand la vidéo n'est plus visible (économise la batterie)
  new IntersectionObserver(([entry]) => {
    if (reduceMotion.matches) return;
    entry.isIntersecting ? video.play().catch(() => {}) : video.pause();
  }, { threshold: 0.2 }).observe(video);
}

 // Lance chaque vidéo quand elle apparaît à l'écran, et la met en pause quand elle n'est plus visible
  const videos = document.querySelectorAll('.site__media');
  const observateur = new IntersectionObserver((entrees) => {
    entrees.forEach(entree => {
      if (entree.isIntersecting) entree.target.play().catch(() => {});
      else entree.target.pause();
    });
  }, { threshold: 0.4 });
  videos.forEach(v => { v.muted = true; observateur.observe(v); });
 
// Envoi du formulaire via Web3Forms, sans quitter la page
    const form = document.getElementById('contact-form');
    const statut = document.getElementById('form-status');
    const bouton = form?.querySelector('button[type="submit"]');

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      bouton.disabled = true;
      statut.textContent = 'Envoi en cours…';
      try {
        const reponse = await fetch(form.action, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: new FormData(form)
        });
        const donnees = await reponse.json();
        if (donnees.success) {
          statut.textContent = 'Merci ! Votre message a bien été envoyé.';
          form.reset();
        } else {
          throw new Error(donnees.message);
        }
      } catch (erreur) {
        console.error(erreur);
        statut.textContent = 'Oups, l’envoi a échoué. Réessayez ou écrivez-moi à maelegnt@gmail.com.';
        // Temporaire, pour le diagnostic : affiche la réponse de Web3Forms
        statut.textContent += ' (Détail : ' + erreur.message + ')';
      } finally {
        bouton.disabled = false;
      }
    });


