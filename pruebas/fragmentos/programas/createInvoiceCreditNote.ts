// Generado por sdks/herramientas/fragmentos.mjs: el fragmento de la documentación, apuntando a Prism. No editar.
import { Trevol } from '../../../src/index.js';

const trevol = new Trevol(undefined, { baseUrl: process.env.TREVOL_PRISM_URL, maxRetries: 0 }); // lee TREVOL_API_KEY

const resultado = await trevol.invoices.createInvoiceCreditNote({
  id: 'inv_3f0c1a2b3f0c1a2b3f0c1a2b3f0c1a2b',
  invoiceCreditNoteInput: {
    external_id: 'DEV-2026-000045',
    lines: [{ line: 1, quantity: '1' }],
    description: 'Una unidad llegó dañada'
  },
  // idempotencyKey: 'VENTA-2026-000123', // opcional: si falta, el SDK pone una y la repite en los reintentos
});
console.log(resultado);
