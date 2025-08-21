FROM node:18

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiamos package.json primero (para usar cache de Docker)
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el resto del proyecto
COPY . .

# Exponemos el puerto de la app
EXPOSE 3000

# Comando por defecto
CMD ["npm", "start"]
