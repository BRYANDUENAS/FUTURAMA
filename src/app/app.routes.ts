
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Productos } from './pages/productos/productos';
import { Detalles } from './pages/detalles/detalles';
import { Configuracion } from './pages/configuracion/configuracion';
import { Personajes } from './pages/personajes/personajes';
import { Component } from '@angular/core';
import { Detallesdepersonajes } from './pages/detallesdepersonajes/detallesdepersonajes';

export const routes: Routes = [
    {path: "home", component: Home},
    {path: "productos", component: Productos},
    {path: "personajes", component: Personajes},
    {path: "detalles/:titulo", component: Detalles},
    {path: "detallesdepersonajes/:id", component: Detallesdepersonajes}
];
