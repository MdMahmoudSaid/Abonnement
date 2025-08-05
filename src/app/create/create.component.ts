import { Component, OnInit } from '@angular/core';
import {  FormControl,FormGroup } from '@angular/forms';
import { BackService } from '../back.service';

@Component({
  selector: 'app-create',
  templateUrl: './create.component.html',
  styleUrls: ['./create.component.css']
})
export class CreateComponent implements OnInit {

  employees : any []=[];

  constructor (private backService : BackService){}
  userForm : FormGroup = new FormGroup({
    id: new FormControl(),
    name: new FormControl(''),
    position: new FormControl('')
  })

  ngOnInit() : void {
    // this.employeeId = this.route.snapshot.paramMap.get('id');
    // this.backService.getMethode(this.employeeId)?.subscribe(data => this.employeeData = data);
    this.getMethode();
    
    }
  public getMethode() {
    this.backService.getPosts().subscribe ((data)=>{
      console.log("DATA",data);
      this.employees = data ;
    });
  }

  onSaveEmploye (){
    const data = this.userForm.value ;

    this.backService.postPosts(data).subscribe ((data:any)=>{
      alert("Employee created");
      this.getMethode();
      
    });
  }

}
