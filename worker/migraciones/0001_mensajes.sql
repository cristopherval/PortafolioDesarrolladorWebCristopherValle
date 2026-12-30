CREATE TABLE mensajes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  creado TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  nombre TEXT NOT NULL,
  correo TEXT NOT NULL,
  telefono TEXT NOT NULL DEFAULT '',
  mensaje TEXT NOT NULL,
  idioma TEXT NOT NULL DEFAULT '',
  enviado INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX mensajes_pendientes ON mensajes (enviado) WHERE enviado = 0;
