import { Component } from '@angular/core';
import { AsyncPipe, DecimalPipe } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard, IonImg, IonCardContent, IonButton} from '@ionic/angular';

import { MiListaService } from '../services/miLista.services';


@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard, IonImg, IonCardContent, IonButton, DecimalPipe, AsyncPipe]
})
export class Tab3Page {

  peliculas$ = this.miListaService.peliculas$;

  constructor(private miListaService: MiListaService) {}

  //saco una pelicula
  eliminarPelicula(id: number) {
    this.miListaService.quitar(id);
  }

}
