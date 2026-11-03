# <Classwork Number: Architecture Teardown>
## Mahin Rahman

### What Moved
### The route information that was previously hard-coded in index.html was moved into JavaScript objects in app.js. The route cards are now created dynamically from the routes array using the routeCard() and drawRoutes() functions.

###  Mark's Four Requests
### Broken route card: Route information is stored as objects and the HTML cards are generated automatically, reducing the need to manually edit individual route cards.
### New Rio Salado Path: The new route was added as another object in the routes array, allowing it to appear automatically with the other routes.
### Travel time: The minutesFor() and speedFor() functions calculate route times for walking, biking, and driving, and the buttons allow users to switch between them.
### Shade meaning: The shadeRating() function converts the shade percentage into a descriptive category so users can understand whether a route has low, moderate, or high shade.

### Return
### The routeCard() function must return the completed article element so that drawRoutes() can append it to the page. If routeCard() only logged the article instead of returning it, drawRoutes() would not receive the element and the route cards would not be displayed.