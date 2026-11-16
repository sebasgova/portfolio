# Publicación en GitHub

Repositorio de destino: https://github.com/sebasgova/portfolio

Este proyecto incluye un historial local de **15 commits**. Antes de subirlo, revisa que la rama de GitHub tenga o no contenido. No uses `--force`.

## Si el repositorio está vacío

Descomprime la carpeta del proyecto que trae `.git`, abre una terminal dentro de ella y ejecuta:

```bash
git remote add origin https://github.com/sebasgova/portfolio.git
git push -u origin main
```

Si ya tienes un remoto `origin`, usa `git remote set-url origin ...` en vez de `git remote add`.

## Si el repositorio ya tiene commits

No reemplaces la rama principal. Puedes conservar el trabajo como rama nueva:

```bash
git remote add origin https://github.com/sebasgova/portfolio.git
git branch -m gova-ucc
git push -u origin gova-ucc
```

En GitHub comprueba el historial y decide cómo integrar los cambios con tu rama principal. Para preservar los 15 commits y además el historial anterior, puede ser necesario un merge de historias diferentes, que conviene revisar antes de hacer.

**Si usas la conexión de GitHub con ChatGPT**, verifica que las acciones de escritura estén habilitadas; no basta con que el repositorio sea público.
