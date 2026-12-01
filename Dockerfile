# 1. use Node.js base env
FROM node:26-bookworm-slim

# 2. set working directory inside container
WORKDIR /app

# 3. Copy package files first
COPY package*.json ./

# 4. Install project dependencies
RUN npm ci

# 5. Copy the rest of the project
COPY . .

# 6. Build nextjs app
RUN npm run build

# 7. Expose the app port
EXPOSE 3000

# 8. Start Next.js in prod mode
CMD ["npm", "run", "start"]

# 8. Start Next.js in dev mode
# CMD ["npm", "run", "dev"]