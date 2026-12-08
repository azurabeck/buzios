import { Component, computed, inject } from '@angular/core';
import { QrCode } from '../../../componentes/qr-code/qr-code';
import { CONFIG } from '../../../config';
import { IdiomaService } from '../../../idioma.service';

/** WhatsApp e Instagram para falar com o motorista. */
@Component({
  selector: 'app-contato',
  imports: [QrCode],
  templateUrl: './contato.html',
  styleUrl: './contato.scss',
})
export class Contato {
  protected readonly idioma = inject(IdiomaService);
  protected readonly instagram = CONFIG.instagram;

  /** +55 21 97580-3541 */
  protected readonly numero = CONFIG.whatsapp.replace(
    /^(\d{2})(\d{2})(\d{4,5})(\d{4})$/,
    '+$1 $2 $3-$4',
  );

  protected readonly linkWhats = computed(
    () => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(this.idioma.t().whatsMsg)}`,
  );
  protected readonly telegram = CONFIG.telegram ? '@' + CONFIG.telegram : this.numero;
  protected readonly linkTelegram = `https://t.me/${CONFIG.telegram || '+' + CONFIG.whatsapp}`;
  protected readonly linkInsta = `https://instagram.com/${CONFIG.instagram}`;
}
