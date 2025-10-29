import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Acerca } from './pages/acerca/acerca';
import { Contacto } from './pages/contacto/contacto';
import { Glosario } from './pages/glosario/glosario';
import { DescubrimientosMain } from './pages/descubrimientos/descubrimientos-main/descubrimientos-main';
import { AgujerosNegros } from './pages/descubrimientos/agujeros-negros/agujeros-negros/agujeros-negros';
import { Singularidad } from './pages/descubrimientos/agujeros-negros/singularidad/singularidad';
import { Estrellas } from './pages/descubrimientos/estrellas/estrellas/estrellas';
import { Supernovas } from './pages/descubrimientos/estrellas/supernovas/supernovas';
import { Galaxias } from './pages/descubrimientos/galaxias/galaxias/galaxias';
import { ViaLactea } from './pages/descubrimientos/galaxias/via-lactea/via-lactea';
import { Planetas } from './pages/descubrimientos/planetas/planetas/planetas';
import { Jupiter } from './pages/descubrimientos/planetas/jupiter/jupiter';
import { Marte } from './pages/descubrimientos/planetas/marte/marte';


export const routes: Routes = [
    { path: '', component: Home },
  { path: 'acerca', component: Acerca },
  { path: 'contacto', component: Contacto },
  { path: 'glosario', component: Glosario },
  { path: 'descubrimientos', component: DescubrimientosMain },
  { path: 'descubrimientos/agujeros-negros', component: AgujerosNegros },
  { path: 'descubrimientos/agujeros-negros/singularidad', component: Singularidad },
  { path: 'descubrimientos/estrellas', component: Estrellas },
  { path: 'descubrimientos/estrellas/supernovas', component: Supernovas },
  { path: 'descubrimientos/galaxias', component: Galaxias },
  { path: 'descubrimientos/galaxias/via-lactea', component: ViaLactea },
  { path: 'descubrimientos/planetas', component: Planetas },
  { path: 'descubrimientos/planetas/jupiter', component: Jupiter },
  { path: 'descubrimientos/planetas/marte', component: Marte },
  { path: '**', redirectTo: '' } // ruta por defecto
];
