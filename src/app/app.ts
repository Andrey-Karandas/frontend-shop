import { Component, ViewChild } from '@angular/core';
import { ProductList } from './components/product-list/product-list';
import { Header } from './components/header/header';
import { Basket } from "@app/components/basket/basket";
import { Authentication } from '@app/components/authentication/authentication';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    ProductList,
    Header,
    Basket,
    Authentication
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  @ViewChild(ProductList) productList!: ProductList;

  loadMore(){
    this.productList.loadMore()
  }

}