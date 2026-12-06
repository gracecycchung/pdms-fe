import { Component } from '@angular/core';
import { Header } from '../../../components/header/header';
import { UnderDev } from '../../../components/under-dev/under-dev';

@Component({
  imports: [Header, UnderDev],
  selector: 'app-accounts',
  styleUrl: './accounts.css',
  templateUrl: './accounts.html',
})
export class Accounts {}
