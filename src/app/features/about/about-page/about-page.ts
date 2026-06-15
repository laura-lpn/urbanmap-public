import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { RouterLink } from '@angular/router';

import { ExplorationModeService } from '../../../core/services/exploration-mode';
import { ExplorationMode } from '../../../core/models/exploration-mode.type';

@Component({
  selector: 'app-about-page',
  imports: [NgClass, RouterLink],
  templateUrl: './about-page.html',
  styleUrl: './about-page.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutPage {
  readonly explorationMode = inject(ExplorationModeService);

  readonly content = computed(() => {
    if (this.explorationMode.isHouses()) {
      return {
        label: 'Maison toulousaine',
        title: 'La maison toulousaine, une architecture ordinaire devenue emblématique',
        subtitle:
          'Une typologie issue des faubourgs, entre héritage populaire, identité locale et mutations urbaines.',
        text: [
          `Souvent discrète dans le paysage urbain, la maison toulousaine participe pourtant fortement à l’identité de Toulouse. Implantée dans les faubourgs, alignée sur rue et ouverte sur un jardin à l’arrière, elle témoigne d’une manière d’habiter héritée du XIXe siècle.`,
          `Le corpus étudié permet d’observer ses constantes : faible hauteur, brique, corniches, oculi, travées, matériaux de façade, mais aussi ses transformations contemporaines comme les extensions, surélévations ou modifications d’ouvertures.`,
          `La carte prolonge ce travail en rendant visible la répartition des maisons étudiées, leurs caractéristiques architecturales et leurs variations selon les quartiers.`,
        ],
        stats: [
          'Corpus d’environ 150 maisons',
          'Faubourgs toulousains',
          'Matériaux, oculi, travées, extensions',
        ],
        pdf: '/assets/pdf/memoire-maison-toulousaine.pdf',
      };
    }

    return {
      label: 'Graffiti à Toulouse',
      title: 'Le graffiti, entre pratique urbaine et reconnaissance artistique',
      subtitle:
        'Une lecture de Toulouse par ses traces peintes, ses supports, ses artistes et ses lieux d’expression.',
      text: [
        `Le graffiti propose une autre lecture de la ville : celle des traces, des messages et des appropriations de l’espace public. À Toulouse, il s’inscrit dans une histoire urbaine faite de lieux emblématiques, d’artistes, de festivals et de commandes publiques.`,
        `Le corpus rassemble des œuvres réparties dans différents quartiers, avec des informations sur les artistes, les techniques, les supports, les dates, les thèmes et les contextes de réalisation.`,
        `La carte permet d’explorer ces œuvres comme un musée urbain à ciel ouvert, en révélant leur localisation, leur diversité et leur inscription dans le paysage toulousain.`,
      ],
      stats: [
        'Corpus de graffitis toulousains',
        'Artistes, techniques et supports',
        'Entre illégalité, commande et événement culturel',
      ],
      pdf: '/assets/pdf/memoire-graffiti-toulouse.pdf',
    };
  });

  setMode(mode: ExplorationMode): void {
    this.explorationMode.setMode(mode);
  }
}
