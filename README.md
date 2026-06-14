# Learning D3.js 📊

A repository tracking my progress, exercises, and projects as I learn D3.js for data visualization. This collection moves from fundamental concepts like data binding and scales to complex, interactive visualizations and comprehensive dashboards.

---

## 📂 Repository Structure

The repository is organized into distinct lessons, challenges, and projects. Each folder is a self-contained web environment containing its own `index.html`, styling (`/css`), scripts (`/js`), and datasets (`/data`).

### Exercises

The exercises are structured progressively to build a solid foundation in D3.js:

* **Fundamentals (1-5):** Covers the basics of selecting DOM elements, data binding, loading external files (`.json`, `.csv`), utilizing scales, and rendering margins, groups, axes, and labels.
* **Interactivity & Animation (6-8):** Focuses on making charts dynamic. Includes simulating update events, the D3 update pattern, playing with transitions, and handling user events.
* **Advanced Chart Types (9-12):** Moves beyond basic bar charts to implement Line Charts, Area Charts, Stacked Area Charts, and Pie/Arc (Donut) Charts.

### Challenges & Projects

Larger applications that combine the concepts learned in the exercises:

* **Challenge 1 - Buildings of the World:** A standalone challenge to build a specific visualization based on global building data.
* **Project 1 - Star Lion Brewery:** A dynamic, updating bar chart project tracking revenue data over time.
* **Project 2 - Leaf Project:** A comprehensive data visualization project bringing together layout, styling, and interactive D3 elements.

---

## 🛠️ Technologies Used

* **D3.js:** Core library for data-driven document manipulation.
* **JavaScript / jQuery:** For logic and DOM manipulation.
* **HTML5 / CSS3:** Structure and styling.
* **Bootstrap:** For responsive layouts and quick UI styling.

---

## 🚀 How to Run Locally

Because these visualizations load external data files (like JSON, CSV, and TSV files), opening the `index.html` files directly in your browser by double-clicking them will likely result in a CORS (Cross-Origin) error.

To view the projects correctly, you need to run a local web server. The easiest way to do this is using Python, which comes pre-installed on most machines.

**1. Open your terminal or command prompt.**

**2. Navigate to the specific folder you want to view:**

> `cd excercise_1_d3_fundamentals`

**3. Start the Python server:**

* If you are using **Python 3** (most common):

> `python -m http.server`

* *If you are using Python 2 (older Macs):*

> `python -m SimpleHTTPServer`

**4. View the project:**
Open your web browser and go to `http://localhost:8000`. You should see the visualization running perfectly!
