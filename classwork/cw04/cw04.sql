-- Exercise 1

-- 1
Select count(*)
From cooling_centers
Where city = 'Phoenix' AND kind = 'Hydration Station'

--2
Select name
From cooling_centers
Where city = 'Mesa'
And pets = 'Yes';

--3
Select name
From cooling_centers
Where city ='Scottsdale'
And pets ='Yes';

--4
Select name 
From cooling_centers
Where city = 'Scottsdale'
Order By name;

-- Exercise 2

--1
Select city, count (*) As station_count
From rail_stations  
Group By city
Order by station_count DESC;

--2
Select cc.name, c.name As city, c.pop_2020
From cooling_centers As cc
Join cities As c
On cc.city=c.name
Where c.pop_2020<50000;

--3
Select Distinct c.name
From cities As c
Join cooling_centers As cc
On c.name = cc.city
Where c.county Ilike 'Maricopa'
And cc.kind Ilike '%library%'
Order By c.name;

--4
Select Avg(c.pop_2020) As average_population
From cities As c
Where c.name In (Select Distinct city From cooling_centers);

-- Exercise 3

-- 1

Select Count(Distinct cc.id)
From cooling_centers As cc
Join rail_stations As rs
On ST_Dwithin(cc.geom::geography, rs.geom::geography, 400)
Where cc.kind='Hydration Station'
And rs.service = 'Light Rail';

--2

Select city, Count(*) As streetcar_station_count
From rail_stations
Where service='StreetCar'
Group By city
Order By city;

-- 3

Select rs.name, ST_Distance(rs.geom::geography, cc.geom::geography) As distance_meters
From rail_stations As rs
Join cooling_centers As cc
On cc.name = 'Burton Barr Central Library'
Order By ST_Distance(rs.geom::geography, cc.geom::geography)
Limit 1;

-- 4

Select Count(*)
From cooling_centers As cc
Join cities As c
On ST_Within(cc.geom, c.geom)
Where c.name='Mesa';

Select Count(*)
From cooling_centers
Where city='Mesa';