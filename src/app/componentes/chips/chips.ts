import { Component, input, model } from '@angular/core';

export interface Opcao<T> {
  valor: T;
  texto: string;
  detalhe?: string;
}

/** Botões de escolha única. */
@Component({
  selector: 'app-chips',
  templateUrl: './chips.html',
  styleUrl: './chips.scss',
})
export class Chips<T> {
  readonly opcoes = input.required<Opcao<T>[]>();
  readonly rotulo = input('');
  readonly valor = model.required<T>();
}
