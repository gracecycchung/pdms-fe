import { Component } from '@angular/core';
import { UnderDev } from '../../components/under-dev/under-dev';

@Component({
  imports: [UnderDev],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {}