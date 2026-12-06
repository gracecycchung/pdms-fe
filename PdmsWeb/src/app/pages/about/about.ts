import { Component } from '@angular/core';
import { UnderDev } from '../../components/under-dev/under-dev';

@Component({
  imports: [UnderDev],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {}
