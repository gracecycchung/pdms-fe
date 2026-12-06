import { Component } from '@angular/core';
import { UnderDev } from '../../components/under-dev/under-dev';

@Component({
  imports: [UnderDev],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {}
