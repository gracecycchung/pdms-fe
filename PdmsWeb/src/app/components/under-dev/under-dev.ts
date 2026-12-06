import { Component, input } from '@angular/core';
import { LucideLayoutDashboard } from '@lucide/angular';

@Component({
  selector: 'app-under-dev',
  imports: [LucideLayoutDashboard],
  templateUrl: './under-dev.html',
  styleUrl: './under-dev.css',
})
export class UnderDev {
  pageTitle = input.required<string>();
}
