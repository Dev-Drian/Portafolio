// La exportación estática agrega "/" al final de las rutas.
export const isActive = (pathname: string, link: string) =>
  (pathname.replace(/\/$/, "") || "/") === link;
