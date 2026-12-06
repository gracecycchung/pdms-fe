import { Component } from '@angular/core';
import { Header } from '../../../components/header/header';
import { UnderDev } from '../../../components/under-dev/under-dev';

@Component({
  imports: [Header, UnderDev],
  selector: 'app-products',
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {}
