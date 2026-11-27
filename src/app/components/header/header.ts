import { Component } from '@angular/core';
import { Basket } from "@app/components/basket/basket";
import { Authentication } from '@app/components/authentication/authentication';

@Component({
  imports: [Basket, Authentication],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
