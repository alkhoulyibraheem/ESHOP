import { Directive, effect, inject, TemplateRef, ViewContainerRef } from '@angular/core';
import { Account } from '../../Core/services/account';

@Directive({
  selector: '[IsAdmin]'
})
export class IsAdmin {
  private AcountSer = inject(Account)
  private ViewContainerRef = inject(ViewContainerRef)
  private TempeltRef = inject(TemplateRef)
  constructor() {
    effect(() => {
      if (this.AcountSer.IsAdmin()) {
        this.ViewContainerRef.createEmbeddedView(this.TempeltRef)
      } else {
        this.ViewContainerRef.clear()
      }
    })
   }

}
