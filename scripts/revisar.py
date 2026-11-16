"""Comprobación sencilla de páginas, archivos y rutas internas de GOVA."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse, unquote

RAIZ = Path(__file__).resolve().parents[1]
PAGINAS = ['index.html', 'proyectos.html', 'sobre-mi.html']


class RevisarHTML(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rutas = []
        self.ids = set()
        self.titulos = 0
        self.main = 0

    def handle_starttag(self, etiqueta, atributos):
        datos = dict(atributos)
        if 'id' in datos:
            self.ids.add(datos['id'])
        if etiqueta == 'h1':
            self.titulos += 1
        if etiqueta == 'main':
            self.main += 1
        for nombre in ('href', 'src'):
            if nombre in datos:
                self.rutas.append(datos[nombre])


def revisar():
    errores = []
    for nombre in PAGINAS:
        archivo = RAIZ / nombre
        analisis = RevisarHTML()
        analisis.feed(archivo.read_text(encoding='utf-8'))
        if analisis.titulos != 1:
            errores.append(f'{nombre}: se esperaba un h1')
        if analisis.main != 1:
            errores.append(f'{nombre}: se esperaba un main')
        for ruta in analisis.rutas:
            destino = urlparse(ruta)
            if destino.scheme or ruta.startswith('//') or destino.path.startswith('mailto:'):
                continue
            if not destino.path and destino.fragment:
                if destino.fragment not in analisis.ids:
                    errores.append(f'{nombre}: falta #{destino.fragment}')
                continue
            if not destino.path:
                continue
            fichero = (RAIZ / unquote(destino.path)).resolve()
            if not fichero.is_relative_to(RAIZ):
                errores.append(f'{nombre}: ruta fuera del proyecto: {ruta}')
                continue
            if not fichero.is_file():
                errores.append(f'{nombre}: no existe {ruta}')
            elif destino.fragment and destino.path.endswith('.html'):
                destino_html = RevisarHTML()
                destino_html.feed(fichero.read_text(encoding='utf-8'))
                if destino.fragment not in destino_html.ids:
                    errores.append(f'{nombre}: ancla no encontrada en {ruta}')
    if errores:
        for error in errores:
            print('ERROR:', error)
        raise SystemExit(1)
    print('OK: tres páginas, enlaces locales y recursos comprobados.')


if __name__ == '__main__':
    revisar()
