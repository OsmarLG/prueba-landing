# prueba-landing

Landing page moderna (HTML + CSS + JavaScript puro) para presentar OpenClaw multi-agente: orquestación, agentes especializados, delegación y resultados.

## Stack

- HTML5
- CSS3 (animaciones, gradientes, glassmorphism ligero)
- JavaScript vanilla (reveal on scroll con IntersectionObserver)

## Estructura

```text
prueba-landing/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
└── README.md
```

## Demo local

Desde la carpeta del proyecto:

```bash
cd /root/.openclaw/agents-workspaces/elroi-dev/projects/prueba-landing
python3 -m http.server 8000
```

Abrir en navegador:

- http://localhost:8000

## Compartir públicamente (temporal)

Desde la raíz del workspace:

```bash
cd /root/.openclaw/agents-workspaces/elroi-dev
./scripts/share.sh prueba-landing 8000
```

Ejemplo real validado (túnel temporal):

- https://www-alberta-holder-medal.trycloudflare.com

Para detener túnel y servidor del proyecto:

```bash
./scripts/share-stop.sh prueba-landing
```

## Repositorio

- GitHub: https://github.com/OsmarLG/prueba-landing
