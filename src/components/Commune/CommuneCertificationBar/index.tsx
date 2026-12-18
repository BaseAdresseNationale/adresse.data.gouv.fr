"use client";

import CardWrapper from "../../CardWrapper";
import type { ReactNode } from "react";
import { formatFr } from "@/lib/array";
import { assemblageSources } from "@/lib/api-ban";
import { BANCommune } from "@/types/api-ban.types";
import formatNumber from "@/app/carte-base-adresse-nationale/tools/formatNumber";
import { StyledWrapper } from "./CommuneCertificationBar.styles";
import { format, parseISO } from "date-fns";
import { fr } from "date-fns/locale";

interface CommuneCertificationBarProps {
  commune: BANCommune;
  lastRevisionsDetails: (string | ReactNode | null)[][] | null;
  certificationPercentage: number;
  communeHasBAL: boolean;
  banId: string | null;
}

export function CommuneCertificationBar({
  commune,
  certificationPercentage,
  communeHasBAL,
  lastRevisionsDetails,
  banId,
}: CommuneCertificationBarProps) {
  return (
    <StyledWrapper $certificationPercentage={certificationPercentage}>
      <CardWrapper>
        <div className="adresse-recap">
          <div>{new Intl.NumberFormat('fr-FR').format(commune.nbVoies)}</div>
          <label>voies, places et lieux-dits adressés</label>
        </div>
        <div className="adresse-recap">
          <div>{new Intl.NumberFormat('fr-FR').format(commune.nbNumeros)}</div>
          <label>adresses</label>
        </div>
        <div className="adresse-recap">
          <div>{certificationPercentage} %</div>
          <label>d&apos;adresses certifiées</label>
        </div>
      </CardWrapper>
      <CardWrapper>
        <div className="publication-recap">
          <label>
            <i className="fr-icon-send-plane-line" aria-hidden="true" />
            Mode de publication
          </label>
          <div>
            {!communeHasBAL && "Assemblage"}
            {communeHasBAL &&
              lastRevisionsDetails &&
              lastRevisionsDetails[0][2]}
          </div>
        </div>
        <div className="publication-recap">
          <label>
            <i className="ri-plug-line" aria-hidden="true" />
            Source
          </label>
          <div>
            {!communeHasBAL && formatFr(assemblageSources(commune.voies))}
            {communeHasBAL &&
              lastRevisionsDetails &&
              lastRevisionsDetails[0][3]}
          </div>
        </div>
        <div className="publication-recap">
          <label>
            <i className="fr-icon-refresh-line" aria-hidden="true" />
            Dernière mise à jour
          </label>
          <div>
            {communeHasBAL && commune && commune.dateRevision
              ? format(
                  parseISO(commune.dateRevision as string),
                  "'le' dd MMMM yyyy 'à' HH:mm",
                  { locale: fr },
                )
              : "-"}
          </div>
        </div>
      </CardWrapper>
      <CardWrapper>
        <div className="publication-recap">
          <label>
            <i className="ri-links-line" aria-hidden="true" />
            Code INSEE
          </label>
          <div>{commune.codeCommune}</div>
        </div>
        <div className="publication-recap">
          <label>
            <i className="ri-signpost-line" aria-hidden="true" />
            {Number(commune.codesPostaux.length) > 1 ? (
              <>
                <b>{formatNumber(commune.codesPostaux.length)}</b>&nbsp;codes
                Postaux
              </>
            ) : (
              <>{commune.codesPostaux.length || "Aucune"} code Postal</>
            )}{" "}
          </label>
          <div>{commune.codesPostaux.join(", ")}</div>
        </div>
        <div className="publication-recap">
          <label>
            <i className="ri-key-line" aria-hidden="true" />
            Identifiant BAN commune :
          </label>
          <div>{banId || "-"}</div>
        </div>
      </CardWrapper>
    </StyledWrapper>
  );
}

export default CommuneCertificationBar;
