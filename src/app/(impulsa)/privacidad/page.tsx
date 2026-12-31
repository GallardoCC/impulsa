import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Privacidad | IMPULSA AI", description: "Qué datos trata este sitio y cómo ejercer sus derechos." };

export default function Privacy() {
  return (
    <article className="case case--text">
      <div className="wrap">
        <h1>Privacidad</h1>
        <h2>Qué hace este sitio con sus datos</h2>
        <p>El formulario prepara un mensaje en su propio navegador y abre su correo. Este sitio no guarda lo que usted escribe, no usa cookies propias y no tiene herramientas de seguimiento.</p>
        <h2>Cuando usted nos escribe</h2>
        <p>Si envía el mensaje, recibimos su dirección de correo, su nombre y lo que haya escrito. Lo usamos solo para responderle y preparar una propuesta. Su proveedor de correo trata esos datos según sus propias políticas.</p>
        <h2>Alojamiento</h2>
        <p>El sitio está alojado en Cloudflare Pages, con una copia en GitHub Pages. Estos servicios pueden registrar datos técnicos de la visita, como la dirección IP, por seguridad.</p>
        <h2>Sus derechos</h2>
        <p>
          Puede pedir acceso, corrección o eliminación de sus datos escribiendo a <a href={`mailto:${site.email}`}>{site.email}</a>. Por favor, no nos envíe datos de pacientes ni información sensible.
        </p>
      </div>
    </article>
  );
}
