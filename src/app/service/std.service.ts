import { Injectable } from "@angular/core";
import { IRes, Istudent } from "../module/std";
import { Observable, of, Subject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class Studentservice {

  stdArr: Array<Istudent> = [
  {
    fname: 'Emma',
    lname: 'Watson',
    email: 'emma@gmail.com',
    contact: 9876543211,
    isActive: false,
    stdId: 'S102'
  },
  {
    fname: 'Jack',
    lname: 'Smith',
    email: 'jack@gmail.com',
    contact: 9876543212,
    isActive: true,
    stdId: 'S103'
  },
  {
    fname: 'Sophia',
    lname: 'Brown',
    email: 'sophia@gmail.com',
    contact: 9876543213,
    isActive: false,
    stdId: 'S104'
  },
  {
    fname: 'Michael',
    lname: 'Johnson',
    email: 'michael@gmail.com',
    contact: 9876543214,
    isActive: true,
    stdId: 'S105'
  }
  ];

  editStdSub$: Subject<Istudent> = new Subject<Istudent>();

  editStdObs$: Observable<Istudent> = this.editStdSub$.asObservable();

  constructor() { }

  emitEditStd(std: Istudent) {
    this.editStdSub$.next(std);
  }

  fetchStudent(): Observable<Istudent[]> {
    return of(this.stdArr);
  }

  createStudent(student: Istudent): Observable<IRes<Istudent>> {
    this.stdArr.push(student);

    return of({
      msg: `The student with id ${student.stdId} added successfullay..!!!`,
      data: student
    });
  }

  updateStd(updatedStd: Istudent): Observable<IRes<Istudent>> {
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId);

    this.stdArr[GET_INDEX] = updatedStd;

    return of({
      msg: `The student with id ${updatedStd.stdId} is updated successfully !!!`,
      data: updatedStd
    });
  }

  removeStd(id: string): Observable<IRes<Istudent>> {
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === id);

    let removeStd = this.stdArr.splice(GET_INDEX, 1);

    return of({
      msg: `The student with Id ${id} remove successfully`,
      data: removeStd[0]
    });
  }
}