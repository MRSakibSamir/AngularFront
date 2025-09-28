import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-sales-add',
  templateUrl: './sales-add.component.html',
  styleUrls: ['./sales-add.component.scss']
})
export class SalesAddComponent implements OnInit {
  products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Mouse', price: 25 }
  ];

  sale = {
    productId: 1,
    quantity: 1,
    price: 1200
  };

  ngOnInit(): void {
    this.updatePrice();
  }

  updatePrice() {
    const selectedProduct = this.products.find(p => p.id === +this.sale.productId);
    if (selectedProduct) {
      this.sale.price = selectedProduct.price;
    }
  }

  processSale() {
    console.log('Processing sale:', this.sale);
  }
}


