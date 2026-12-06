import { Component } from '@angular/core';
import { Header } from '../../../components/header/header';
import { UnderDev } from '../../../components/under-dev/under-dev';

@Component({
  imports: [Header, UnderDev],
  selector: 'app-targets',
  styleUrl: './targets.css',
  templateUrl: './targets.html',
})
export class Targets {}
