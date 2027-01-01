import Link from "next/link";
import type { DemandeReparation } from "../../types/models";
import "./DemandeCard.css";

interface DemandeCardProps {
  demande: DemandeReparation;
}

export function DemandeCard({ demande }: DemandeCardProps) {
  return (
      <article className="demandeCard">
        <header>
          <span>{demande.categorie_id}</span>
          <span>{demande.statut}</span>
        </header>
        <h3>{demande.titre}</h3>
        <p>
          {demande.localisation} . Publié le {demande.cree_le}
        </p>
        <p>{demande.description}</p>
        <Link href={`/demandes/${demande.id}`}>Voir le détail</Link>
      </article>
  );
}
