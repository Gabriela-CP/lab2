import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 


interface Producto {
  nombre: string;
  stock: number;
}

@Component({
  selector: 'app-productos',
  standalone: true, 
  imports: [CommonModule], 
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit { 
  // 2. Arreglo de datos
  productos: Producto[] = [
    { nombre: 'Laptop', stock: 15 },
    { nombre: 'Teclado Mecánico', stock: 5 },
    { nombre: 'Mouse Inalámbrico', stock: 2 }, 
    { nombre: 'Monitor 27"', stock: 10 },
    { nombre: 'Webcam HD', stock: 1 }, 
    { nombre: 'Disco Duro SSD 1TB', stock: 7 },
    { nombre: 'Memoria RAM 16GB', stock: 3 },
    { nombre: 'Cable HDMI', stock: 20 },
    { nombre: 'Router Wi-Fi', stock: 4 }, 
    { nombre: 'Audífonos Gaming', stock: 6 },
  ];

  constructor() { }

  ngOnInit(): void {
  }

  
  esStockBajo(stock: number): boolean {
    return stock <= 5;
  }
}