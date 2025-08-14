FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files first (to leverage caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Expose app port
EXPOSE 5173

# Run Vite in dev mode, accessible from outside the container
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]