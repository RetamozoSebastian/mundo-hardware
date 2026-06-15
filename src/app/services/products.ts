import { Injectable } from '@angular/core';

export interface Product{
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root',
})


export class Products {

  private products:Product[] = [
  {
    id: 1,
    nombre: "RTX 4060",
    descripcion: "Placa de video NVIDIA GeForce RTX 4060 8GB GDDR6.",
    precio: 450000,
    imagen: "assets/img/rtx4060.png"
  },
  {
    id: 2,
    nombre: "Ryzen 5 5600X",
    descripcion: "Procesador AMD de 6 núcleos y 12 hilos para gaming y productividad.",
    precio: 220000,
    imagen: "assets/img/ryzen5600x.png"
  },
  {
    id: 3,
    nombre: "Kingston Fury 16GB",
    descripcion: "Memoria RAM DDR4 3200MHz de alto rendimiento.",
    precio: 65000,
    imagen: "assets/img/ram-kingston.png"
  },
  {
    id: 4,
    nombre: "SSD Samsung 970 EVO 1TB",
    descripcion: "Unidad SSD NVMe M.2 de alta velocidad para sistemas exigentes.",
    precio: 120000,
    imagen: "assets/img/ssd970evo.png"
  },
  {
    id: 5,
    nombre: "ASUS TUF B550M",
    descripcion: "Motherboard AM4 compatible con procesadores Ryzen.",
    precio: 180000,
    imagen: "assets/img/asus-b550m.png"
  }
]
  constructor() { }
  getProducts():Product[]{
return this.products;
  }
}
