import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "cctv-installation-cost-kigali",
    date: "2026-07-20",
    en: {
      title: "How much does CCTV installation cost in Kigali?",
      metaTitle: "CCTV Installation Cost in Kigali (2026 Guide) | Maxventures",
      metaDescription: "What drives CCTV installation cost in Kigali: camera class, storage retention, cabling and maintenance — plus how leasing changes the budget conversation.",
      excerpt: "The honest answer is a range, and the range is driven by five factors you can control. Here is how to budget a CCTV project in Rwanda — and when leasing beats buying.",
      body: `The honest answer is a range — and the range is driven by five factors you control. Understanding them turns "how much?" into a specification you can actually compare between quotes.

## What drives the price of a CCTV system?

- Camera count and class — analog kits cost least; IP cameras cost more per unit but deliver better image quality, smarter analytics and cleaner scaling.
- Resolution and analytics — 2MP basic coverage versus 4K with motion zones, people counting or licence-plate recognition sit at very different price points.
- Storage retention — recording for 7 days costs a fraction of recording for 90. Retention policy is usually the most underestimated cost driver.
- Cabling and site conditions — distances, trenching, pole mounts and existing conduits change installation labour significantly.
- Maintenance — the cheapest quote without maintenance is often the most expensive system three years later, when a third of the cameras no longer record.

## Typical project tiers in Rwanda

Small office and shop systems (4–8 cameras, single NVR, basic retention) sit at the entry level. Mid-tier institutional systems (16–32 IP cameras, managed switch, redundant storage, several buildings) are the most common for schools and offices. Campus and multi-site deployments (50+ cameras, central monitoring, integration with access control) are engineered projects with formal design phases.

For a fixed price on your site, the only reliable path is a survey: camera positions, cable runs and storage sizing measured, not guessed. Maxventures provides this survey free in Kigali.

## Should you lease instead of buy?

If capex approval is the bottleneck, leasing converts the entire system — equipment, installation and maintenance — into a monthly operating cost. You get a working system now, maintenance is bundled so cameras stay recording, and refresh points are planned into the term.

## The bottom line

Do not compare CCTV quotes by the total price alone. Compare camera class, retention days, what maintenance is included, and who is accountable when a camera goes dark. A system that records reliably for five years is cheaper than a bargain that fails quietly in year two.`,
    },
    fr: {
      title: "Combien coûte une installation CCTV à Kigali ?",
      metaTitle: "Coût d'installation CCTV à Kigali (guide 2026) | Maxventures",
      metaDescription: "Ce qui détermine le coût d'une installation CCTV à Kigali : classe de caméras, rétention du stockage, câblage et maintenance — et quand la location est préférable.",
      excerpt: "La réponse honnête est une fourchette, déterminée par cinq facteurs que vous maîtrisez. Voici comment budgétiser un projet CCTV au Rwanda — et quand la location bat l'achat.",
      body: `La réponse honnête est une fourchette — déterminée par cinq facteurs que vous maîtrisez. Les comprendre transforme « combien ? » en une spécification que vous pouvez réellement comparer entre devis.

## Qu'est-ce qui détermine le prix d'un système CCTV ?

- Nombre et classe des caméras — les kits analogiques coûtent le moins cher ; les caméras IP coûtent plus par unité mais offrent une meilleure image, des analyses plus intelligentes et une évolutivité plus propre.
- Résolution et analyses — une couverture basique 2MP et de la 4K avec zones de mouvement, comptage de personnes ou lecture de plaques se situent à des niveaux de prix très différents.
- Rétention du stockage — enregistrer 7 jours coûte une fraction d'un enregistrement de 90 jours. La politique de rétention est le facteur de coût le plus sous-estimé.
- Câblage et conditions du site — distances, tranchées, mâts et gaines existantes modifient sensiblement la main-d'œuvre.
- Maintenance — le devis le moins cher sans maintenance est souvent le système le plus coûteux trois ans plus tard, quand un tiers des caméras n'enregistre plus.

## Niveaux de projets typiques au Rwanda

Les systèmes de petits bureaux et commerces (4–8 caméras, un NVR, rétention basique) constituent l'entrée de gamme. Les systèmes institutionnels intermédiaires (16–32 caméras IP, commutateur managé, stockage redondant, plusieurs bâtiments) sont les plus courants pour écoles et bureaux. Les déploiements de campus et multi-sites (50+ caméras, supervision centrale, intégration au contrôle d'accès) sont des projets d'ingénierie avec phases de conception formelles.

Pour un prix fixe sur votre site, la seule voie fiable est la visite technique : positions des caméras, chemins de câbles et stockage mesurés, pas devinés. Maxventures offre cette visite gratuitement à Kigali.

## Faut-il louer plutôt qu'acheter ?

Si l'approbation du capex est le blocage, la location convertit l'ensemble du système — équipement, installation et maintenance — en coût d'exploitation mensuel. Vous obtenez un système fonctionnel maintenant, la maintenance est incluse pour que les caméras continuent d'enregistrer, et les renouvellements sont planifiés.

## L'essentiel

Ne comparez pas les devis CCTV au prix total seul. Comparez la classe des caméras, les jours de rétention, la maintenance incluse, et qui est responsable quand une caméra s'éteint. Un système qui enregistre de façon fiable pendant cinq ans coûte moins cher qu'une bonne affaire qui tombe en panne discrètement la deuxième année.`,
    },
  },
  {
    slug: "test-your-backups",
    date: "2026-07-10",
    en: {
      title: "When did you last restore from backup?",
      metaTitle: "Backup Testing & Disaster Recovery in Rwanda | Maxventures",
      metaDescription: "A backup that has never been restored is a hope, not a plan. How Rwandan institutions should test backups and build a disaster recovery playbook.",
      excerpt: "Every organisation says it has backups. Far fewer have ever restored one. Here is the difference between a backup policy and a recovery capability.",
      body: `Every organisation says it has backups. Far fewer have ever restored one — and the difference between those two groups only becomes visible on the worst day of the year.

## Why backups fail when they are needed

- The job silently stopped months ago and nobody watches the alerts.
- The backup runs, but excludes the database or shared folder that actually matters.
- The backup sits on the same server, same building or same account that the incident just destroyed or encrypted.
- The restore has never been rehearsed, so recovery takes days while the procedure is invented under pressure.

Ransomware adds a newer failure mode: attackers deliberately find and encrypt backups first. A copy your admin can delete from their desk is a copy the attacker can delete too.

## What a real recovery capability looks like

Start from two numbers per system: how long can it be down (recovery time objective), and how much data can you lose (recovery point objective). An accounting system might tolerate four hours and zero data loss; an archive server might tolerate a week.

Then design against those numbers: the 3-2-1 rule (three copies, two media, one off-site), immutability so ransomware cannot encrypt history, and monitoring so a silent failure lasts hours, not months.

Finally — rehearse. A quarterly restore drill of one critical system takes an afternoon and answers the only question that matters: does this actually work, and how long does it take?

## The question to ask this week

Ask your team: "When did we last restore something from backup, and how long did it take?" If the answer is a guess, that is your project. Maxventures builds and tests backup and disaster recovery for institutions across Rwanda — including restore drills as part of the support contract.`,
    },
    fr: {
      title: "À quand remonte votre dernière restauration de sauvegarde ?",
      metaTitle: "Tests de sauvegarde et reprise d'activité au Rwanda | Maxventures",
      metaDescription: "Une sauvegarde jamais restaurée est un espoir, pas un plan. Comment les institutions rwandaises devraient tester leurs sauvegardes et bâtir un plan de reprise.",
      excerpt: "Toutes les organisations disent avoir des sauvegardes. Bien moins nombreuses sont celles qui en ont restauré une. Voici la différence entre une politique de sauvegarde et une capacité de reprise.",
      body: `Toutes les organisations disent avoir des sauvegardes. Bien moins nombreuses sont celles qui en ont déjà restauré une — et la différence entre ces deux groupes ne devient visible que le pire jour de l'année.

## Pourquoi les sauvegardes échouent quand on en a besoin

- La tâche s'est arrêtée silencieusement il y a des mois et personne ne surveille les alertes.
- La sauvegarde tourne, mais exclut la base de données ou le dossier partagé qui compte vraiment.
- La sauvegarde réside sur le même serveur, le même bâtiment ou le même compte que l'incident vient de détruire ou de chiffrer.
- La restauration n'a jamais été répétée : la reprise prend des jours pendant qu'on invente la procédure sous pression.

Les rançongiciels ajoutent un mode d'échec plus récent : les attaquants cherchent et chiffrent délibérément les sauvegardes en premier. Une copie que votre administrateur peut supprimer depuis son bureau est une copie que l'attaquant peut supprimer aussi.

## À quoi ressemble une vraie capacité de reprise

Partez de deux chiffres par système : combien de temps peut-il rester indisponible (objectif de temps de reprise), et combien de données pouvez-vous perdre (objectif de point de reprise). Un système comptable peut tolérer quatre heures et zéro perte ; un serveur d'archives peut tolérer une semaine.

Concevez ensuite selon ces chiffres : la règle 3-2-1 (trois copies, deux supports, une hors site), l'immuabilité pour que les rançongiciels ne puissent pas chiffrer l'historique, et la supervision pour qu'une panne silencieuse dure des heures, pas des mois.

Enfin — répétez. Un exercice trimestriel de restauration d'un système critique prend une après-midi et répond à la seule question qui compte : est-ce que cela fonctionne vraiment, et en combien de temps ?

## La question à poser cette semaine

Demandez à votre équipe : « À quand remonte notre dernière restauration, et combien de temps a-t-elle pris ? » Si la réponse est une supposition, voilà votre projet. Maxventures conçoit et teste la sauvegarde et la reprise d'activité pour les institutions du Rwanda — exercices de restauration inclus dans le contrat de support.`,
    },
  },
  {
    slug: "it-procurement-tenders-rwanda",
    date: "2026-06-28",
    en: {
      title: "How to specify an IT tender that gets you what you actually need",
      metaTitle: "IT Tender Specification Guide for Rwanda | Maxventures",
      metaDescription: "How Rwandan institutions can write IT and infrastructure tender specifications that attract comparable bids and deliver working systems — not just boxes.",
      excerpt: "Many IT tenders buy boxes and receive problems. A better specification costs nothing extra and changes everything about what arrives.",
      body: `Many IT tenders buy boxes and receive problems: equipment that arrives without installation, warranties nobody registered, and three vendors pointing at each other when the system fails. A better specification costs nothing extra — and changes everything about what arrives.

## Specify outcomes, not just part numbers

A tender that lists only model numbers invites the cheapest possible interpretation. Add the outcome: "supplied, installed, configured, tested and documented, with users trained and a 12-month support commitment." Now every bidder prices the same finish line, and your evaluation compares like with like.

## Five clauses that protect the institution

- Delivery and acceptance — define how acceptance is tested and documented before payment milestones.
- Warranty execution — require warranty registration in the institution's name and a named process for claims.
- Documentation — as-built drawings, configuration exports and asset registers as deliverables, not favours.
- Support terms — response times, coverage hours and escalation contacts written into the contract.
- Training and handover — who is trained, on what, and how competence is confirmed.

## Ask for the whole system

IT rarely fails alone. A server tender that ignores power and cooling buys downtime by omission. Where the project depends on UPS, air-conditioning, cabling or physical security, put them in the same scope — or explicitly coordinate the interfaces. Single-scope accountability is why integrated bids often cost less over the contract life than the sum of fragmented lots.

## Comparing bids beyond price

Score lifecycle cost (including maintenance and consumables), local support capability, reference letters from comparable institutions, and vendor authorization for the brands offered. The lowest compliant bid on paper is not always the lowest cost over three years of operation.

Maxventures prepares tender-ready quotations with warranty, documentation and support commitments as standard — and we are happy to review a draft specification before it is published.`,
    },
    fr: {
      title: "Comment spécifier un appel d'offres IT qui livre ce dont vous avez vraiment besoin",
      metaTitle: "Guide de spécification d'appels d'offres IT au Rwanda | Maxventures",
      metaDescription: "Comment les institutions rwandaises peuvent rédiger des spécifications d'appels d'offres IT qui attirent des offres comparables et livrent des systèmes fonctionnels.",
      excerpt: "Beaucoup d'appels d'offres IT achètent des cartons et reçoivent des problèmes. Une meilleure spécification ne coûte rien de plus et change tout ce qui est livré.",
      body: `Beaucoup d'appels d'offres IT achètent des cartons et reçoivent des problèmes : des équipements livrés sans installation, des garanties jamais enregistrées, et trois fournisseurs qui se renvoient la faute quand le système tombe. Une meilleure spécification ne coûte rien de plus — et change tout ce qui est livré.

## Spécifiez des résultats, pas seulement des références

Un appel d'offres qui ne liste que des numéros de modèles invite l'interprétation la moins-disante. Ajoutez le résultat attendu : « fourni, installé, configuré, testé et documenté, avec utilisateurs formés et un engagement de support de 12 mois. » Chaque soumissionnaire chiffre alors la même ligne d'arrivée, et votre évaluation compare des offres comparables.

## Cinq clauses qui protègent l'institution

- Livraison et réception — définissez comment la réception est testée et documentée avant les jalons de paiement.
- Exécution des garanties — exigez l'enregistrement des garanties au nom de l'institution et un processus nommé pour les réclamations.
- Documentation — plans de récolement, exports de configuration et registres d'actifs comme livrables, pas comme faveurs.
- Conditions de support — délais de réponse, plages de couverture et contacts d'escalade inscrits au contrat.
- Formation et remise — qui est formé, sur quoi, et comment la compétence est confirmée.

## Demandez le système complet

L'IT tombe rarement en panne seule. Un appel d'offres serveurs qui ignore l'énergie et le refroidissement achète de l'indisponibilité par omission. Quand le projet dépend d'onduleurs, de climatisation, de câblage ou de sécurité physique, mettez-les dans le même périmètre — ou coordonnez explicitement les interfaces. La responsabilité à périmètre unique explique pourquoi les offres intégrées coûtent souvent moins cher sur la durée du contrat que la somme de lots fragmentés.

## Comparer les offres au-delà du prix

Notez le coût du cycle de vie (maintenance et consommables inclus), la capacité de support local, les lettres de référence d'institutions comparables et l'autorisation constructeur pour les marques proposées. L'offre conforme la moins chère sur le papier n'est pas toujours le coût le plus bas sur trois ans d'exploitation.

Maxventures prépare des devis conformes aux appels d'offres avec garanties, documentation et engagements de support en standard — et nous relisons volontiers un projet de spécification avant sa publication.`,
    },
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
