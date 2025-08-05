import { Component, OnInit } from '@angular/core';


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  //employees: any[] = db.employees;
  posts: any[] = [];

  ngOnInit(){

  }

  title = 'Abonnement';
}
