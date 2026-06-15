import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { AppHeader } from '../../../shared/ui/app-header/app-header';
import { ExplorationModeService } from '../../services/exploration-mode';

@Component({
  selector: 'app-app-shell',
  imports: [AppHeader, NgClass],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.css',
})
export class AppShell {
  readonly explorationMode = inject(ExplorationModeService);
}
