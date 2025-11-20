# Ce fichier construit l'image Docker pour le développement local
# Pour ce faire, on utilise une image Alpine 

# On definit l'image de base pour le builder
FROM node:20-alpine AS builder

WORKDIR /app

# Copie package.json et package-lock.json pour installer les dépendances
COPY package.json package-lock.json ./

# Installe toutes les dépendances
RUN npm install

# Copie le reste du code de l'application
COPY . .

# image pour le développement local
FROM node:20-alpine

# Définit le répertoire de travail
WORKDIR /app

# Installe les dépendances nécessaires pour la gestion des volumes
COPY package.json package-lock.json ./
RUN npm install

# Copie tout le code de l'application
COPY . .

# Le port d'écoute de l'application
EXPOSE 3000

# Commande pour lancer l'application en mode développement
CMD ["npm", "run", "dev"]
