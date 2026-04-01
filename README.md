🌍 World Statistics Explorer
About This Project
Hi! This is my project submission for the Web Application Programming course. I am building a web app called "World Statistics Explorer" that lets users explore data about different countries around the world.

The main goal of this project is to practice fetching data from a public API and manipulating that data using JavaScript Array methods (like map, filter, sort, and reduce) without using traditional for/while loops.

API I Am Using
I decided to use the REST Countries API.

Endpoint: https://restcountries.com/v3.1/all
Optimization: To make the app load faster, I am using the ?fields= parameter (e.g., ?fields=name,flags,population,region,area,capital). This way, I only fetch the exact data I need instead of downloading huge JSON files.
Project Structure
I am building this as a Multi-Page Application (MPA) to keep my code clean and organized:

index.html: The main dashboard where all countries are listed.
details.html: A separate page that shows detailed information about a single country when clicked.
analytics.html: A page dedicated to showing global stats.
I have also separated my CSS and JavaScript into different folders (css/ and js/) so the logic and styling don't get mixed up.
Features & JavaScript Logic
Here is how I plan to implement the course requirements using Array Higher-Order Functions:

Search (using filter / find)

A search bar where users can type a country's name and see the results update instantly.
Filtering Data (using filter)

By Region: A dropdown to only show countries from a specific continent (like Asia or Europe).
By Population: An input to filter out countries that have a population below a certain number.
Sorting Data (using sort)

Users can sort the country cards by Population (Highest to Lowest) or by total Land Area.
Calculating Stats (using reduce)

On the analytics page, I will use the reduce() method to calculate things like the total combined population of all the countries currently showing on the screen.
Tech Stack
HTML5 - CSS3 (Writing custom CSS to practice my UI/layout skills)
Vanilla JavaScript (ES6+, Fetch API, Promises)
Created by: Manjeet