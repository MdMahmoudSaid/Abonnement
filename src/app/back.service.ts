import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { EmployerComponent } from './employer/employer.component';

@Injectable({
  providedIn: 'root'
})
export class BackService {
  
  employees: any[] = [];
  private apiUrl = 'http://localhost:3000/employees';
  private dpUrl = 'http://localhost:3000/departement';
  private medUrl = 'http://localhost:3000/medcine'
  constructor( private http: HttpClient) { }

  details() :Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getDp(): Observable<any[]>{
    return this.http.get<any[]>(this.dpUrl);
  }

  postDp(data:any):Observable<any>{
    return this.http.post<any>(this.dpUrl,data)
  }

  getPosts() : Observable<any[]>{
    return this.http.get<any[]>(this.apiUrl);
  }
  getMedcine(): Observable<any[]>{
    return this.http.get<any[]>(this.medUrl)
  }
  getDep(departementId: number){
    return this.http.get(`http://localhost:3000/departement/${departementId}`);
  }

  getEmployee(employeeId: number){
    return this.http.get(`http://localhost:3000/employees/${employeeId}`);
  }
  postPosts(data:any) : Observable<any>{
    return this.http.post<any>(this.apiUrl, data);
  }
  
  deleteDepartement(departementId:number) :Observable<any> {
    const deleteUrl= `http://localhost:3000/departement/${departementId}`;
    return this.http.delete(deleteUrl);
  }

  deleteEmployee(employeeId: number): Observable<any> {
    const deleteUrl = `http://localhost:3000/employees/${employeeId}`; 

    return this.http.delete(deleteUrl);
  }

  updateDp(data:any){
    return this.http.put<any>(`http://localhost:3000/departement/${data.id}`,data);
  }

  // updateEmployee(employeeId: number, updatedEmployee:any):Observable<any> {
  //   const updateUrl = `http://localhost:3000/employees/${employeeId}`; 

  //   return this.http.put(updateUrl, updatedEmployee);
  // }
  update (data:any){
    return this.http.put<any>(`http://localhost:3000/employees/${data.id}`,data);
  }
}
