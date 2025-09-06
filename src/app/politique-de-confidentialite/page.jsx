import Link from "next/link";

const PrivacyPolicyPage = () => {
  return (
    <section className="py-8 xl:py-16  bg-secondary text-foreground">
      <div className="container_fluid">
        <h2 className="text-2xl lg:text-3xl mb-3 xl:mb-12 font-jost font-semibold">
          Politique de confidentialité
        </h2>
        <div className="space-y-8 xl:space-y-12">
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Application de la Politique de confidentialité
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              La Politique définit la manière dont Constructions Christian
              Belleau recueille, utilise et protège les renseignements fournis
              volontairement par les utilisateurs de son site et ceux transmis
              automatiquement par leur serveur Web. La présente Politique
              s’applique à l’ensemble du site https://belleau.ca ainsi qu’aux
              produits et services offerts par Constructions Christian Belleau.
              La Politique explique également comment réviser ou mettre à jour
              vos renseignements personnels et de quelle façon communiquer avec
              Constructions Christian Belleau pour toute question, suggestion ou
              commentaire. En tout temps, Constructions Christian Belleau se
              réserve le droit de modifier sa Politique, et ce, sans préavis.
              Nous vous recommandons de lire attentivement notre Politique et de
              la consulter régulièrement.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Collecte des renseignements
            </h2>
            <h5 className="text-[clamp(2rem,3vw,2.8125rem)] pt-4 leading-none font-jost">
              a) Renseignements personnels
            </h5>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Aux fins de cette Politique, le terme « renseignements personnels
              » renvoie à l’information qui permet d’identifier une personne
              physique. Toute action qui se rapporte à une réservation en ligne,
              à une inscription, à l’envoi d’un curriculum vitae ou à un
              formulaire de contact nécessite la transmission volontaire de vos
              renseignements personnels. Lorsque ces renseignements sont
              obligatoires au traitement de votre demande, vous êtes avisé.
              Parmi ces renseignements, Constructions Christian Belleau
              recueille :
            </p>
            <ul className="list-disc list-inside ml-6">
              <li>Nom et prénom</li>
              <li>Sexe </li>
              <li>Adresse civique</li>
              <li>Adresse courriel</li>
              <li>Numéro de téléphone </li>
              <li>Numéro de carte de crédit</li>
            </ul>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              <em>
                À noter que cette liste n’est pas exhaustive et peut être
                appelée à changer, et ce, sans préavis.
              </em>
            </p>
            <h5 className="text-[clamp(2rem,3vw,2.8125rem)] pt-4 leading-none font-jost">
              b) Renseignements non personnels
            </h5>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Aux fins de cette Politique, le terme « renseignements non
              personnels » fait référence aux renseignements anonymes qui sont
              habituellement enregistrés par les serveurs Web, tels que
              l’adresse de protocole Web (adresse IP), la date et l’heure de
              l’accès, de même que le système d’exploitation et le navigateur
              utilisés par l’internaute. Les statistiques démographiques sur nos
              visiteurs (groupe d’âge, pays d’appartenance, langue de
              correspondance, etc.) et leurs habitudes de navigation (pages
              consultées, nombre de visites, durée de consultation, etc.) sont
              également considérées comme des renseignements non personnels.
              Constructions Christian Belleau recueille de tels renseignements,
              principalement par l’intermédiaire de témoins (cookies). Les
              cookies sont de petits fichiers de données qu’installe le
              navigateur sur le disque dur de l’ordinateur d’un internaute, lors
              de sa première visite sur un site Web. Les données concernant
              l’utilisateur sont collectées pour permettre à Constructions
              Christian Belleau de fournir ses produits et services ainsi que
              pour les fins suivantes : publicité, analyse de comportement et
              statistiques, contact avec un client, interaction avec les réseaux
              sociaux et plateformes externes, inscription et authentification,
              réponse aux commentaires, remarketing et ciblage selon les
              habitudes de visite.
            </p>
          </div>{" "}
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Informations recueillies
            </h2>
            <h5 className="text-[clamp(2rem,3vw,2.8125rem)] pt-4 leading-none font-jost">
              a) Renseignements personnels
            </h5>
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Coordonnées
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Les coordonnées fournies volontairement par les utilisateurs du
              site Web https://belleau.ca peuvent être utilisées pour les
              raisons suivantes : confirmer la réception d’une commande, envoyer
              de l’information sur les produits et services de notre entreprise,
              entrer en contact avec eux, si nécessaire, comprendre leurs
              besoins et obtenir leur degré de satisfaction par l’intermédiaire
              d’un sondage.
            </p>
            <h5 className="text-[clamp(2rem,3vw,2.8125rem)] pt-4 leading-none font-jost">
              b) Renseignements non personnels
            </h5>
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Témoins (cookies)
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              L’utilisation de cookies permet à Constructions Christian Belleau
              de compiler des statistiques qui servent à l’analyse du trafic de
              son site Web et à la création d’annonces publicitaires.
            </p>
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Outil analytique
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Notre entreprise utilise l’outil d’analyse d’audience Google
              Analytics pour obtenir des statistiques démographiques sur ses
              visiteurs et des statistiques sur leurs habitudes de navigation.
              Nous pouvons également nous servir de ces données pour mieux
              comprendre leur comportement ou améliorer la structure de notre
              site https://belleau.ca. De plus, Google Analytics nous permet
              d’établir le profil de nos clients actuels ou potentiels, de façon
              à améliorer notre offre de produits et services. Pour collecter
              des renseignements anonymes et produire des rapports de
              statistiques, Google Analytics peut utiliser des cookies, mais
              sans vous identifier personnellement.
            </p>{" "}
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Publicité et remarketing
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Notre entreprise utilise les outils publicitaires Google Ads et
              Facebook Ads pour promouvoir ses produits et services en ligne
              ainsi que pour augmenter le trafic vers son site
              https://belleau.ca. Ces outils utilisent des cookies et autres
              technologies pour effectuer le suivi et l’analyse des données,
              évaluer la popularité du contenu, mieux comprendre les activités
              en ligne des internautes et publier des annonces publicitaires
              ciblées (qui tiennent compte notamment des centres d’intérêt, des
              visites de sites ou des données démographiques). La façon dont
              Constructions Christian Belleau utilise Google Ads et Facebook Ads
              lui permet d’adapter ses pratiques marketing pour mieux répondre
              aux besoins de sa clientèle et afficher des annonces qui, selon
              l’entreprise, sont susceptibles de l’intéresser.
            </p>{" "}
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Désactivation des cookies
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Tout utilisateur est en mesure d’activer ou désactiver
              l’utilisation des cookies par Google. Pour ce faire, rendez-vous à
              l’adresse suivante : <br />
              <Link
                href="https://support.google.com/accounts/answer/61416?hl=fr"
                target="_blank"
                className="underline text-primary"
              >
                https://support.google.com/accounts/answer/61416?hl=fr{" "}
              </Link>
            </p>{" "}
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Vous pouvez également désactiver la diffusion d’annonces ciblées
              par centres d’intérêt ou données démographiques sur Google, en
              consultant le{" "}
              <Link
                href="https://support.google.com/accounts/answer/61416?hl=fr"
                target="_blank"
                className="underline text-primary"
              >
                Gestionnaire de préférences pour les annonces
              </Link>
              . Lorsque vous procédez à la désactivation de ce paramètre, les
              annonces ne sont pas bloquées. Elles apparaissent toujours, mais
              elles ne sont généralement plus en lien avec vos centres
              d’intérêt, vos données démographiques ou les sites que vous avez
              visités.
            </p>
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Commentaires
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Quand les visiteurs laissent des commentaires sur le site, nous
              collectons les données recueillies à travers le formulaire de
              commentaires, ainsi que l’adresse IP des visiteurs à des fins de
              protection anti-spam.
            </p>{" "}
            <h6 className="text-base lg:text-2xl pt-4 font-medium">Médias</h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Si vous téléversez une image sur le site Web, il est déconseillé
              de téléverser des images incluant des informations de localisation
              (EXIF GPS). Les visiteurs du site Web peuvent télécharger et
              extraire toute information de localisation des images sur le site
              Web.
            </p>{" "}
            <h6 className="text-base lg:text-2xl pt-4 font-medium">Cookies</h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Si vous laissez un commentaire sur le site, vous pouvez consentir
              à l’utilisation des cookies en inscrivant votre nom, courriel et
              adresse Web. Ces cookies ont été mis en place pour votre bénéfice
              afin que vous n’ayez pas à les saisir de nouveau lors de la
              rédaction d’autres commentaires. Ces cookies sont enregistrés pour
              un (1) an. Si vous avez un compte et que vous vous connectez à
              celui-ci, nous allons créer un cookie temporaire afin de
              déterminer si votre navigateur accepte les cookies. Ce cookie ne
              contient aucune information personnelle et est supprimé lorsque
              vous fermez votre navigateur. Quand vous vous connectez au site,
              nous créons plusieurs cookies pour sauvegarder votre information
              de connexion et vos préférences d’affichage. Les cookies de
              connexion sont conservés pour deux (2) jours et les cookies de
              préférences d’affichage sont conservés pour un (1) an. Si vous
              sélectionnez l’option « Se souvenir de moi », vos informations de
              connexion seront conservées pour une période de deux (2) semaines.
              Si vous vous déconnectez de votre compte, les cookies de connexion
              seront automatiquement supprimés.
            </p>{" "}
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Contenu provenant de sources externes
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Certains articles sur ce site Web peuvent inclure du contenu
              provenant de sources externes (vidéos, images, articles, etc.). Le
              contenu provenant de sources externes se comporte de la même
              manière que si le visiteur les consultait sur le site de
              provenance. Ces sites de provenance peuvent recueillir des données
              sur vous, utiliser des cookies et utiliser, à leur tour, du
              contenu provenant de tierces parties et surveiller vos
              interactions avec ce contenu provenant de source externe, incluant
              le tracking de vos interactions avec le contenu provenant de
              source externe si vous avez un compte sur ce site et que vous êtes
              connectés à ce site.
            </p>{" "}
          </div>
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Délai de conservation des renseignements
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Vos informations personnelles sont conservées uniquement pour le
              temps correspondant aux fins pour lesquelles elles ont été
              collectées, et ce, à moins qu’une durée de conservation plus
              longue ne soit exigée ou autorisée par la loi.
            </p>
          </div>{" "}
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Divulgation de vos renseignements
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Tous les renseignements fournis par les utilisateurs de notre site
              Web, qu’ils soient personnels ou non, demeurent confidentiels.
              Chacun des employés de Constructions Christian Belleau est soumis
              au respect de la présente Politique. L’usage de ces données est
              réservé à Constructions Christian Belleau et aux fournisseurs et
              partenaires avec lesquelles l’entreprise entretient une relation
              d’affaires. Les renseignements leur seront transmis seulement si
              Constructions Christian Belleau juge qu’une telle divulgation est
              nécessaire pour garantir la prestation de son offre de produits et
              services. Dans tous les autres cas, aucune divulgation de vos
              renseignements à une tierce partie ne sera autorisée. Advenant le
              cas où Constructions Christian Belleau aurait besoin de
              transmettre un ou des renseignements personnels à une partie dont
              le service n’a pas été retenu par Constructions Christian Belleau,
              vous serez avisé par écrit, au préalable. Seul le consentement
              explicite de votre part pourra permettre cette divulgation.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Vos droits quant à l’utilisation <br /> de vos données
              personnelles
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Si vous avez un compte sur ce site ou si vous avez laissé des
              commentaires, vous pouvez demander un fichier contenant l’ensemble
              de l’information collectée sur vous, incluant toute information
              collectée par notre site. Vous pouvez faire la demande d’effacer
              toute information personnelle que nous possédons. Ceci n’inclut
              pas les informations collectées dans des buts administratifs,
              légaux ou pour des fins de sécurité.
            </p>
          </div>{" "}
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Où nous envoyons vos informations
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Les commentaires de la part des visiteurs sont susceptibles d’être
              vérifiés à travers un service automatisé de détection du spam.
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Information supplémentaire
            </h2>
            <h5 className="text-[clamp(2rem,3vw,2.8125rem)] pt-4 leading-none font-jost">
              Protection de vos renseignements
            </h5>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Nous déployons tous les efforts raisonnables pour assurer la
              sécurité des renseignements personnels fournis par les
              utilisateurs de notre site Web. Un technicien s’assure de la
              fonctionnalité du serveur et des formulaires utilisés pour notre
              site Web. De plus, Constructions Christian Belleau a adopté les
              mesures de sécurité appropriées pour protéger ses clients contre
              la perte ou l’utilisation non autorisée de leurs renseignements
              personnels, dont ceux relatifs à la carte de crédit.
            </p>{" "}
            <h5 className="text-[clamp(2rem,3vw,2.8125rem)] pt-4 leading-none font-jost">
              Collecte et utilisation de renseignements par une tierce partie
            </h5>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Il peut arriver que certains renseignements non personnels,
              définis précédemment, soient recueillis par une tierce partie.
            </p>
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Statistiques
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Pour recueillir de l’information sur ses utilisateurs et leurs
              habitudes de navigation, Constructions Christian Belleau utilise
              les statistiques de l’outil Google Analytics. Lorsque ces
              renseignements sont utilisés pour les fins personnelles de
              Constructions Christian Belleau, ils sont protégés par la présente
              Politique. Google Analytics peut toutefois collecter des données
              pour son propre usage. Dans ce cas, vos renseignements sont
              recueillis, utilisés et protégés selon sa propre Politique de
              confidentialité.
            </p>{" "}
            <h6 className="text-base lg:text-2xl pt-4 font-medium">
              Publicité et remarketing
            </h6>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Pour créer des annonces publicitaires, Constructions Christian
              Belleau utilise les outils Google Ads et Facebook Ads. Lorsque les
              renseignements fournis par ce service sont utilisés pour les fins
              personnelles de Constructions Christian Belleau, ils sont protégés
              par la présente Politique. Google Ads et Facebook Ads peuvent
              toutefois collecter des données pour leur propre usage. Dans ce
              cas, vos renseignements sont recueillis, utilisés et protégés
              selon leur politique respective :{" "}
              <Link
                href="https://support.google.com/accounts/answer/61416?hl=fr"
                target="_blank"
                className="underline text-primary"
              >
                Politique de confidentialité de Facebook – Politique de
                confidentialité de Google
              </Link>
              .
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Retrait et correction de vos <br /> renseignements personnels
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Alexanne Rainville est la personne responsable de la protection
              des renseignements personnels chez Constructions Christian
              Belleau. Pour retirer votre nom des listes de participation
              électronique de Constructions Christian Belleau ou pour modifier
              les renseignements personnels que vous avez fournis, faites-nous
              parvenir votre demande par courriel à{" "}
              <Link
                href="mailto:rprp@belleau.ca"
                target="_blank"
                className="underline text-primary"
              >
                rprp@belleau.ca
              </Link>
              .
            </p>
          </div>
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Mise à jour de la politique ci-dessus
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Nous pouvons modifier le contenu de la présente Politique de
              confidentialité à tout moment. Nous vous invitons donc à la
              consulter de manière régulière afin de demeurer informé de la
              manière dont nous traitons les renseignements personnels.
            </p>
            <p>Cette version a été mise à jour le 03 octobre 2023.</p>
          </div>{" "}
          <div className="space-y-3">
            <h2 className="text-[clamp(2rem,1rem+3.26vw,75px)] leading-none xl:mb-8 font-jost">
              Questions et commentaires
            </h2>
            <p className="text-base lg:text-[22px] max-w-[917px]">
              Notre entreprise vous encourage à formuler toute demande
              d’information, suggestion ou commentaire à l’égard de la présente
              Politique de confidentialité. Vous pouvez communiquer avec nous en
              tout temps par courriel au{" "}
              <Link
                href="mailto:rprp@belleau.ca"
                target="_blank"
                className="underline text-primary"
              >
                rprp@belleau.ca
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PrivacyPolicyPage;
