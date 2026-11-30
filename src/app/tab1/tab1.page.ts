import { Component, OnInit, ChangeDetectorRef} from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonGrid, IonRow, IonCol, IonCard, IonImg, IonCardContent, IonInfiniteScroll, IonInfiniteScrollContent, IonButton, IonSpinner, IonModal} from '@ionic/angular';

import { MuuviesService } from '../services/muuvies.service';
import { MiListaService } from '../services/miLista.services';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonSearchbar, IonGrid, IonRow, IonCol, IonCard, IonImg, IonCardContent, IonInfiniteScroll, IonInfiniteScrollContent, DecimalPipe, IonButton, IonSpinner, IonModal],
})
export class Tab1Page implements OnInit {

  peliculas: any[] = [];
  pagina: number = 1;
  busqueda: string = '';
  cargando: boolean = false;
  hayMasPeliculas: boolean = true;
  errorCarga: boolean = false;

  private idPeticion = 0; //para ignorar respuestas viejas

  //url para los posters de las peliculas
  imagenUrl = 'https://image.tmdb.org/t/p/w500';
  peliculaSeleccionada: any = null;
  mostrarDetalle: boolean = false;

  constructor(private muuviesService: MuuviesService, 
    private miListaService: MiListaService,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarPeliculas();
  }

  private agregarSinDuplicados(nuevas: any[]) {
  const ids = new Set(this.peliculas.map(p => p.id));
  this.peliculas = [...this.peliculas, ...nuevas.filter(p => !ids.has(p.id))];
  }

  //cargar el top
  cargarPeliculas(event?: any) {
    if (this.cargando || !this.hayMasPeliculas) {
      event?.target.complete();
      return;
    }

    this.cargando = true;
    this.errorCarga = false;
    const id = this.idPeticion;

    const peticion$ = this.busqueda
    ? this.muuviesService.buscar(this.busqueda, this.pagina)
    : this.muuviesService.getTopMovies(this.pagina);

    peticion$.subscribe({next: (respuesta) => {
      if (id !== this.idPeticion) { event?.target.complete(); return; } //ignorar respuestas viejas
      this.agregarSinDuplicados(respuesta.results);
      this.pagina++;
      this.hayMasPeliculas = this.pagina <= respuesta.total_pages;
      this.cargando = false;
      event?.target.complete();
      this.changeDetectorRef.detectChanges(); //actualiza la vista después de recibir la respuesta
    },error: (error) => { console.error('Error al cargar las películas:', error); 
      this.cargando = false; this.errorCarga = true; event?.target.complete(); this.changeDetectorRef.detectChanges(); }});
  }

  //buscar por nombre
  buscarPeliculas(event: any) {
    this.busqueda = event.detail.value?.trim() || '';
    this.idPeticion++; //incrementar id para ignorar respuestas viejas
    this.pagina = 1;
    this.peliculas = [];
    this.hayMasPeliculas = true;
    this.cargando = false;
    this.cargarPeliculas();
  }

  //cargar mas peliculas al llegar al final de la lista
  cargarMas(event: any) {
      this.cargarPeliculas(event);
    }
 
  //agregar la pelicula a mi lista
  agregarAMiLista(pelicula: any) {
  console.log('Película seleccionada:', pelicula);

  this.miListaService.agregar(pelicula);

  console.log('Películas guardadas:', this.miListaService.obtenerPeliculas());
  console.log('LocalStorage:', localStorage.getItem('muuvies-mi-lista'));
  }

  estaEnMiLista(id: number): boolean {
    return this.miListaService.estaGuardada(id);
  }

  detalle(pelicula: any) {
  this.peliculaSeleccionada = pelicula;
  this.mostrarDetalle = true;
  }

  cerrarDetalle() {
    this.mostrarDetalle = false;
  }

 }
