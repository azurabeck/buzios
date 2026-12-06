import { Component, computed, input } from '@angular/core';
import qrcode from 'qrcode-generator';

const MARGEM = 4;

@Component({
  selector: 'app-qr-code',
  templateUrl: './qr-code.html',
  styleUrl: './qr-code.scss',
})
export class QrCode {
  readonly texto = input.required<string>();

  protected readonly desenho = computed(() => {
    qrcode.stringToBytes = (s) => [...new TextEncoder().encode(s)];
    const qr = qrcode(0, 'L');
    qr.addData(this.texto());
    qr.make();
    const n = qr.getModuleCount();
    let d = '';
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (qr.isDark(y, x)) d += `M${x + MARGEM} ${y + MARGEM}h1v1h-1z`;
      }
    }
    return { d, lado: n + MARGEM * 2 };
  });
}
