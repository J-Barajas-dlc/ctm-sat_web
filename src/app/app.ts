import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { JsonPipe } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';

@Component({
  selector: 'app-root',
  imports: [JsonPipe, NzButtonModule, NzCardModule],
  template: `
    <nz-card nzTitle="Prueba de conexión" style="max-width: 640px; margin: 48px auto;">
      <button nz-button nzType="primary" (click)="probar()">Probar conexión</button>
      <p><strong>1. Ping:</strong> {{ ping() | json }}</p>
      <p><strong>2. Ruta protegida sin sesión:</strong> {{ protegida() }}</p>
      <p><strong>3. POST con CSRF:</strong> {{ eco() | json }}</p>
    </nz-card>
  `,
})
export class App {
  private http = inject(HttpClient);
  ping = signal<unknown>('—');
  protegida = signal('—');
  eco = signal<unknown>('—');

  probar(): void {
    // Primero se pide la cookie CSRF; después, las tres pruebas.
    this.http.get('/sanctum/csrf-cookie').subscribe(() => {
      this.http.get('/api/ping').subscribe((r) => this.ping.set(r));

      this.http.get('/api/user').subscribe({
        next: () => this.protegida.set('Respondió con datos: revisar, no debería'),
        error: (e: HttpErrorResponse) =>
          this.protegida.set(e.status === 401 ? '401: correcto, no hay sesión' : `Error inesperado ${e.status}`),
      });

      this.http.post('/api/eco', { mensaje: 'hola' }).subscribe({
        next: (r) => this.eco.set(r),
        error: (e: HttpErrorResponse) => this.eco.set(`Error ${e.status}`),
      });
    });
  }
}
