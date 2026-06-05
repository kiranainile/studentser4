import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/module/std';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { Studentservice } from 'src/app/service/std.service';
// import { Studentservice } from 'src/app/service/std.service';

@Component({
  selector: 'app-std-form',
  templateUrl: './std-form.component.html',
  styleUrls: ['./std-form.component.css']
})
export class StdFormComponent implements OnInit {

  isInEditMode: boolean = false;

  @ViewChild('stdForm') stdForm!: NgForm;

  editStd!: Istudent;

  constructor(
    private _studentService: Studentservice,
    private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.patchStdInfo();
  }

  patchStdInfo() {
    this._studentService.editStdObs$.subscribe({
      next: (std: Istudent) => {
        this.isInEditMode = true;
        this.editStd = std;

        setTimeout(() => {
          this.stdForm.form.patchValue(std);
        });
      }
    });
  }

  onStudentSubmit() {
    if (this.stdForm.valid) {
      let stdObj: Istudent = {
        ...this.stdForm.value,
        stdId: Date.now().toString()
      };

      this._studentService.createStudent(stdObj).subscribe({
        next: (res: any) => {
          this._snackBar.openSnackBar(res.msg);
          this.stdForm.reset();
        },
        error: (err: any) => {
          this._snackBar.openSnackBar(err.msg);
        }
      });
    }
  }

  onUpdate() {
    if (this.stdForm.valid) {
      let updatedStd: Istudent = {
        ...this.stdForm.value,
        stdId: this.editStd.stdId
      };

      this._studentService.updateStd(updatedStd).subscribe({
        next: (res: any) => {
          this._snackBar.openSnackBar(res.msg);
          this.stdForm.reset();
          this.isInEditMode = false;
        },
        error: (err: any) => {
          this._snackBar.openSnackBar(err.msg || err.error);
        }
      });
    }
  }
}