# 3D Photo Gallery

I learned Three.js by following a YouTube tutorial by Dan Greenheck. This project helped me learn how to make a 3D scene in the browser and add pictures, lighting, movement, and click controls.

## What This Project Does

This project shows a 3D gallery with seven pictures. The pictures are placed around a circle. You can use the left and right arrow pictures to turn the gallery and view another artwork.

- The first picture title appears when the page loads.
- The gallery title fades out while the gallery turns.
- The new title appears after the turn finishes.
- The bottom area has a dark mirror-like floor.
- The page also adjusts when the browser window changes size.

## How It Works

The project uses Three.js to create and show the 3D scene. It uses Vite to run and open the project in a browser.

The main code is in `main.js`. It creates the scene, adds the pictures and arrows, changes the camera view, and handles mouse clicks.

## Main Terms Used in `main.js`

- **Three.js**: A JavaScript library used to make 3D content in a web browser.
- **Scene**: The place that holds all 3D objects, lights, and the camera.
- **Camera**: A point of view that decides what the user sees. This project uses a `PerspectiveCamera`, which makes near objects look larger and far objects look smaller.
- **Renderer**: Draws the 3D scene on the screen. `WebGLRenderer` uses WebGL to do this.
- **Canvas**: The area in the browser where the renderer draws the scene.
- **Perspective**: The way 3D objects look smaller as they move farther away.
- **Mesh**: A 3D object with a shape and a surface. Each border, picture, and arrow is a mesh.
- **Geometry**: The shape of a mesh. This project uses box shapes and a circle shape.
- **BoxGeometry**: A 3D box shape. It is used for picture frames and arrow buttons.
- **CircleGeometry**: A flat round shape. It is used for the mirror floor.
- **Material**: Controls how the outside of a mesh looks, such as its color or picture.
- **MeshStandardMaterial**: A material that reacts to light in a realistic way.
- **Texture**: An image placed on a 3D surface. Each artwork and arrow uses a texture.
- **TextureLoader**: Loads image files from the `public` folder and turns them into textures.
- **ColorSpace**: Controls how image colors are displayed. The project uses `SRGBColorSpace` for the artwork.
- **Light**: Makes objects visible and gives them shadows and highlights. This project uses a `SpotLight`.
- **SpotLight**: A light that shines in one direction, like a flashlight.
- **Reflector**: A Three.js helper that makes a surface look like a mirror.
- **Object3D**: An empty object that can hold and move other 3D objects.
- **rootNode**: The main empty object that holds the complete gallery. Turning this object turns every picture together.
- **baseNode**: An empty object for one picture in the circle. Each picture and arrow are placed on a separate base node.
- **Position**: The place of an object in 3D space. The code uses X, Y, and Z values.
- **Rotation**: The angle or turn of an object. The code changes Y rotation to turn the gallery around.
- **Axis**: A direction used for position or rotation:
  - **X axis** moves left and right.
  - **Y axis** moves up and down.
  - **Z axis** moves forward and backward.
- **Vector**: A value that stores two or three numbers for points or directions. `Vector2` stores X and Y values.
- **Raycaster**: Sends an invisible line from the camera through a mouse position. It helps the code find which arrow was clicked.
- **Mouse NDC**: Normalized mouse position. The code changes a browser click position into a value between `-1` and `1` before using the raycaster.
- **Intersection**: A place where the raycaster line touches a 3D object.
- **UserData**: Extra information stored on an object. Each arrow stores the number of the picture that should appear next.
- **Tween**: Smoothly changes a value over time. In this project, a Tween turns the gallery slowly instead of moving it in one quick step.
- **Easing**: Controls how the Tween starts and stops. `Quadratic.InOut` makes the turn start and end slowly.
- **Animation loop**: A function that runs again and again. It updates Tweens and draws the scene each frame.
- **Frame**: One image in the moving animation. The animation loop creates many frames every second.
- **Resize event**: Runs when the browser window size changes. It updates the camera and renderer.
- **Click event**: Runs when the user clicks the page. It checks if the user clicked a gallery arrow.

## How the Gallery Turns

1. The page loads seven meshes and places them around the root node.
2. The user clicks a left or right arrow.
3. The raycaster finds the clicked arrow.
4. The arrow's `userData` gives the index of the next picture.
5. A Tween changes the root node's Y rotation.
6. The title fades out, then changes, and fades back in.

## Run the Project

```bash
npm install
npm run dev
```
