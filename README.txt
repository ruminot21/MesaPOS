MesaPOS Multipanel

Rutas:
- Cliente: /index.html
- Mesero: /mesero/index.html
- Cocina: /cocina/index.html
- Administrador: /admin/index.html

Contraseña inicial del administrador:
1234

Funciones nuevas:
- El cliente ya no puede ver botones ni accesos a mesero o cocina.
- Mesero separado en su propia ruta.
- Cocina separada en su propia ruta.
- Administrador separado en su propia ruta.
- Mesero puede ver mesas con pagos pendientes.
- Mesero puede cobrar en efectivo, tarjeta o transferencia.
- El administrador puede cambiar nombre del local, cantidad de mesas, porcentaje de servicio, moneda, productos y contraseña.
- El administrador puede revisar y borrar el historial de pedidos.

Importante:
Esta versión usa localStorage. Funciona bien como demo y en varias pestañas del mismo navegador.
Para sincronizar en celulares distintos en tiempo real, debe conectarse a Firebase, Supabase o una API propia.


CORRECCIÓN DE SINCRONIZACIÓN

No abras los paneles haciendo doble clic directamente sobre cada archivo, porque aparecerán como:
file:///...

Eso puede provocar que cada carpeta tenga almacenamiento separado y cocina no reciba los pedidos.

FORMA CORRECTA EN PC:
1. Instala Python.
2. Abre la carpeta MesaPOS_Multipanel_Fix.
3. Ejecuta:
   python server.py
4. Abre estas direcciones:
   Cliente: http://localhost:8000/
   Mesero: http://localhost:8000/mesero/
   Cocina: http://localhost:8000/cocina/
   Admin: http://localhost:8000/admin/

También puedes subir toda la carpeta a GitHub Pages, Netlify, Render o Firebase Hosting.
Todos los paneles deben abrirse desde el mismo dominio.
