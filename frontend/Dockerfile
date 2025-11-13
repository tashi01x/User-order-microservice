# ------------------------
# Stage 1: Build React App
# ------------------------
FROM node:18-alpine AS build

# Set working directory inside container
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all remaining files
COPY . .

# Build the production-optimized React app
RUN npm run build

# ------------------------
# Stage 2: Serve App with Nginx
# ------------------------
FROM nginx:alpine

# Copy build output from previous stage
COPY --from=build /app/dist /usr/share/nginx/html

# Expose port 80 for Nginx
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
