# Classwork 03: Javascript Trail Report
## Mahin Rahman

### I built an interactive trail report page that displays the total distance of a trail using three trail segments. The page lets the user enter a site, hours, and temperature and generates a report based in the heat threshold. I used 105°F as the heat threshold because temperatures at this level represent extreme heat conditions that can make hiking more dangerous.

#### Break 1: I removed 'defer' from the script tag, and Javascript gave me error because it ran before the HTML elements were loaded.

#### Break 2: I gave a second button the same 'id="go"'. Only one button worked because 'querySelector('#go')' selected only the first element with that ID.

#### Break 3: I removed 'Number()' from the input values. There was no JavaScript error, but the result was incorrect because the hours value was treated as a string, so '3+1' became instead of '4'
