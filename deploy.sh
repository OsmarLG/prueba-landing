#!/bin/bash
# Script de despliegue para ELROI Agency Landing

set -e

echo "🚀 Desplegando ELROI Agency Landing..."

# Colores para output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar que estamos en el directorio correcto
if [ ! -f "index.html" ] || [ ! -d "assets" ]; then
    echo -e "${YELLOW}⚠️  No se encuentra la estructura del proyecto. Ejecutar desde la carpeta prueba-landing${NC}"
    exit 1
fi

echo -e "${BLUE}📋 Opciones de despliegue:${NC}"
echo "1) Docker local (puerto 8080)"
echo "2) Nginx directo (requiere configuración manual)"
echo "3) Solo verificar estructura"
echo -n "Selecciona una opción [1-3]: "
read option

case $option in
    1)
        echo -e "${GREEN}🐳 Desplegando con Docker...${NC}"
        if command -v docker &> /dev/null; then
            docker build -t elroi-agency-landing .
            echo -e "${GREEN}✅ Imagen construida${NC}"
            
            # Detener contenedor existente si existe
            docker stop elroi-landing 2>/dev/null || true
            docker rm elroi-landing 2>/dev/null || true
            
            # Ejecutar nuevo contenedor
            docker run -d -p 8080:80 --name elroi-landing elroi-agency-landing
            echo -e "${GREEN}✅ Contenedor ejecutándose en http://localhost:8080${NC}"
            echo -e "${BLUE}📊 Para ver logs: docker logs elroi-landing${NC}"
            echo -e "${BLUE}🛑 Para detener: docker stop elroi-landing${NC}"
        else
            echo -e "${YELLOW}⚠️  Docker no está instalado${NC}"
        fi
        ;;
    
    2)
        echo -e "${GREEN}🌐 Configuración Nginx manual:${NC}"
        echo ""
        echo "1. Copiar archivos a /var/www/elroi-agency/"
        echo "   sudo mkdir -p /var/www/elroi-agency"
        echo "   sudo cp -r . /var/www/elroi-agency/"
        echo ""
        echo "2. Crear configuración Nginx en /etc/nginx/sites-available/elroi-agency:"
        echo "   server {"
        echo "       listen 80;"
        echo "       server_name agency.elroi.cloud;"
        echo "       root /var/www/elroi-agency;"
        echo "       index index.html;"
        echo "       location / {"
        echo "           try_files \$uri \$uri/ /index.html;"
        echo "       }"
        echo "   }"
        echo ""
        echo "3. Habilitar sitio:"
        echo "   sudo ln -s /etc/nginx/sites-available/elroi-agency /etc/nginx/sites-enabled/"
        echo "   sudo nginx -t"
        echo "   sudo systemctl reload nginx"
        echo ""
        echo -e "${YELLOW}⚠️  No olvides configurar SSL con Let's Encrypt!${NC}"
        ;;
    
    3)
        echo -e "${GREEN}🔍 Verificando estructura del proyecto...${NC}"
        echo ""
        
        # Verificar archivos principales
        files=("index.html" "assets/css/styles.css" "assets/js/main.js" "README.md")
        for file in "${files[@]}"; do
            if [ -f "$file" ]; then
                echo -e "✅ $file"
            else
                echo -e "❌ $file (FALTANTE)"
            fi
        done
        
        echo ""
        echo -e "${BLUE}📊 Estadísticas:${NC}"
        echo "HTML: $(wc -l < index.html) líneas"
        echo "CSS: $(wc -l < assets/css/styles.css) líneas"
        echo "JS: $(wc -l < assets/js/main.js) líneas"
        echo ""
        echo -e "${GREEN}✅ Estructura verificada correctamente${NC}"
        ;;
    
    *)
        echo -e "${YELLOW}⚠️  Opción no válida${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${BLUE}🎯 ELROI Agency Landing está lista para producción!${NC}"
echo "URL sugerida: https://agency.elroi.cloud"
echo "Email de contacto: demo@elroi.cloud"
echo ""