import { Component } from '@angular/core';
import { Header } from '../../../components/header/header';
import { UnderDev } from '../../../components/under-dev/under-dev';

@Component({
  imports: [Header, UnderDev],
  selector: 'app-deployments',
  styleUrl: './deployments.css',
  templateUrl: './deployments.html',
})
export class Deployments {}
