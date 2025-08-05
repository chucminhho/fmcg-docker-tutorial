# Step 1: Start from a base image. 
# We're using an official Node.js image, version 18.
# The "-alpine" tag means it uses a very small, lightweight Linux distribution.
FROM node:18-alpine

# Step 2: Set the working directory inside the container.
# This is where our application code will live.
WORKDIR /app

# Step 3: Copy the package.json and package-lock.json first.
# This is a key optimization. Docker caches layers. As long as these files don't change,
# Docker won't re-run the next step, speeding up future builds.
COPY package*.json ./

# Step 4: Install the application dependencies inside the image.
RUN npm install

# Step 5: Copy the rest of our application's source code into the image.
COPY . .

# Step 6: Expose the port the application runs on.
# This is just metadata/documentation for the user. It doesn't actually open the port.
EXPOSE 3000

# Step 7: Define the command to run when the container starts.
CMD [ "node", "index.js" ]