import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ExplorationModeService } from '../../../core/services/exploration-mode';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-app-header',
  imports: [NgClass, RouterLink, RouterLinkActive],
  templateUrl: './app-header.html',
  styleUrl: './app-header.css',
})
export class AppHeader {
  readonly explorationMode = inject(ExplorationModeService);
}
