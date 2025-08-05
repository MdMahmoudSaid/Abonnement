import { Component } from '@angular/core';
import {Router}  from '@angular/router';

@Component({
  selector: 'app-entrepreneur',
  templateUrl: './entrepreneur.component.html',
  styleUrls: ['./entrepreneur.component.css']
})
export class EntrepreneurComponent {

  title ='Entrepreneur';
  constructor(private router:Router ){}

  goToPage(pageName:string):void{
    this.router.navigate([`/${pageName}`]);
  }

}
