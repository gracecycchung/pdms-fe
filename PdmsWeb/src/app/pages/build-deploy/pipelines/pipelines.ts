import { Component } from '@angular/core';
import { Header } from '../../../components/header/header';
import { UnderDev } from '../../../components/under-dev/under-dev';

@Component({
  imports: [Header, UnderDev],
  selector: 'app-pipelines',
  styleUrl: './pipelines.css',
  templateUrl: './pipelines.html',
})
export class Pipelines {}
