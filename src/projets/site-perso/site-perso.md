---
excludeFromEleventyCollections: true
---

# Comment mettre en valeur un projet informatique personnel à l'ère des LLMs

Tout d'abord, les projets informatiques personnels sont très différents des systèmes d'informations que l'on peut rencontrer en entreprise. Les systèmes d'informations reposent avant tout sur des processus humains propres à chaque assets qui permettent d'assurer que les évolutions sont justifiées au regard du métier, de la fiabilité et de la sécurité du système.

Un projet informatique personnel, dans la majorité des cas, ne couvre pas l'intégration à un système d'informations existant. Il est l'occasion d'apprendre ou d'approfondir les règles des protocoles informatiques, languages de programmation...

A l'heure où savoir transformer une logique en code informatique a perdu l'essentiel de sa valeur car facilement générable par LLM, de nombreuses parts des projets informatiques personnels sont bien mieux réalisés par un humain que par un LLM :

- donner une intention globale au projet
- répondre à l'intention au travers de choix cohérents
- faire persister la cohérence du projet
- créer des comportements qui sont très peu documentés sur Internet
- s'appuyer sur les toutes dernières technologies du web

## L'intention

Un site web personnel rapide à charger, centré sur du contenu texte de qualité, qui respecte les préférences des utilisateurs. Maintenable par mes propres soins et durable dans le temps. Qui ne ressemble pas au design monolithe-noir-et-blanc de la majorité des sites web. Dont le contenu m'appartient et est la force d'attraction. Sécurisé.

## Les choix pour répondre à l'intention

### Choix d'architecture

Pour construire un site web personnel dont le contenu le plus amené à varier est des entrées de blog, deux choix s'offrent :

- une forme statique : les fichiers constituant le site sont générés avant la mise en production. Le build est donc antérieur à toute visite de l'utilisateur.
- une forme dynamique : les fichiers peuvent être générés à la volée en fonction des requêtes que l'utilisateur adresse au serveur. Il est possible de distinguer quel contenu peut-être consultable en fonction des différents types d'utilisateurs.

La forme dynamique est attrayante car bien plus fexible sur le papier, pourtant elle nécessite de gérer les intéractions avec une base de donnée, un language de programmation de serveur et offre davantage d'angles d'attaque pour les cyberattaques.

La forme statique offre moins de flexibilité mais est plus facilement maintenable : il suffit de connaître les languages frontend HTML, CSS, Javascript; la sécurité informatique se limite à contrôler la façon dont sont exposés les fichiers statiques.

J'ai donc choisi la forme statique car je n'ai pas besoin de distinguer du contenu en fonction des différents types d'utilisateurs, la maintenabilité de mon site par mes propres soins est indispensable et le contenu exposé doit être sécurisé.

### Choix de souveraineté

Le contenu doit m'appartenir et je dois dépendre du moins d'intermédiaire possible.

J'ai ainsi choisi d'héberger le contenu sous un nom de domaine qui m'est propre et de pouvoir gérer les enregistrement DNS comme je l'entends.

### Choix de conception technique