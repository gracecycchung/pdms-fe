import { Component } from '@angular/core';
import { UnderDev } from '../../../components/under-dev/under-dev';

@Component({
  imports: [UnderDev],
  selector: 'app-deployments',
  styleUrl: './deployments.css',
  templateUrl: './deployments.html',
})
export class Deployments {}
