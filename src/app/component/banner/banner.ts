import { CommonModule } from '@angular/common';
import { Component, DestroyRef, Directive, inject, OnDestroy } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { interval, Subject, takeUntil } from 'rxjs';


// class constructor
// @Directive()
// class BaseComponent {
//   destroy$: Subject<any> = new Subject();

//   ngOnDestroy() {
//     this.destroy$.next('a');
//     this.destroy$.complete();
//   }
// } extends BaseComponent

// override ngOnDestroy(): void {
//     super.ngOnDestroy();
//     console.log('additional logic goes here.......');
//   }

// function Contructor

// function destroyNoitifer() {
//   const myDestroy$: Subject<any> = new Subject();

//   const unregisterFun = inject(DestroyRef).onDestroy(
//     () => {
//       myDestroy$.next('starting......');
//       myDestroy$.complete();
//       console.log('Clean Up Logic......');
//     }
//   );

//   setTimeout(() => {
//     unregisterFun();
//   }, 3000);

//   return myDestroy$;
// }


@Component({
  selector: 'app-banner',
  imports: [CommonModule,],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
})
export class Banner implements OnDestroy {

  //Add to the function
  destroy!: Subject<void>;

  myDestroyRef = inject(DestroyRef);
  constructor() {
    // debugger;
    // this.destroy = destroyNoitifer();
  }

  myInterval: any;
  router: Router = inject(Router);
  counter = interval(1000).pipe(
    // takeUntil(this.destroy$)
    takeUntilDestroyed(this.myDestroyRef)
  ).subscribe((_resp: any) => {
    console.log(_resp)
    this.myInterval = _resp;
  });


  onNagivate() {
    this.router.navigate(['demo']);
  }


  ngOnDestroy(): void {

  }
}
