/**
 * Listado completo con URL secreta.
 *
 * Por defecto el sitio solo muestra propiedades que ya tienen fotos.
 * Para ver TODAS (incluidas las que aún no tienen fotos), abre:
 *   https://inmobiliariaorquideas.com/propiedades?todas=1
 * El modo se recuerda mientras la pestaña siga abierta (sessionStorage).
 * Para salir: ?todas=0, o cierra la pestaña.
 */
const KEY = "orquideas_ver_todas";

export const mostrarTodas = (): boolean => {
  if (typeof window === "undefined") return false;
  try {
    const param = new URLSearchParams(window.location.search).get("todas");
    if (param === "1") sessionStorage.setItem(KEY, "1");
    if (param === "0") sessionStorage.removeItem(KEY);
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    // sessionStorage bloqueado (modo privado estricto): solo cuenta el parámetro
    return new URLSearchParams(window.location.search).get("todas") === "1";
  }
};
