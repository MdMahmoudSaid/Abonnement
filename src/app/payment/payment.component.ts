import { Component } from '@angular/core';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {

  bank ={
    name:'',
    code : ''
  }

  change(){
    this.bank.name = 'CLICK';
    this.bank.code = '220403207';
  }
  amanty (){
    this.bank.name = 'AMANTY';
    this.bank.code = '530043876';
  }
  barid (){
    this.bank.name = 'BARID CASHE';
    this.bank.code = '210943560';
  }
  sedad (){
    this.bank.name = 'SEDAD';
    this.bank.code = '012450500';
  }
  bamis (){
    this.bank.name = 'BAMIS';
    this.bank.code = '030405223';
  }
  bankily (){
    this.bank.name = 'BANKILY';
    this.bank.code = '010203456';
  }
  bim(){
    this.bank.name = 'BIM BANK';
    this.bank.code = '002233440';
  }
  masrvi (){
    this.bank.name = 'MASRVI';
    this.bank.code = '764500890';
  }

}
