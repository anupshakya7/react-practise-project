# Use Node 18 (stable for vite 4 + tailwind)
FROM node:22

# Set Working Directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Force clean npm install dependencies
RUN npm install --legacy-peer-deps

# COPY rest of the project
COPY . .

# Expose Vite port
EXPOSE 5173

# Start dev server
CMD ["npm", "run", "dev"]