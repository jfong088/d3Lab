var margin = { left: 80, right: 20, top: 20, bottom: 100 };
var width = 600 - margin.left - margin.right;
var height = 400 - margin.top - margin.bottom;
var time = 0;
var interval;
var formattedData;

var g = d3.select("#chart-area")
    .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
    .append("g")
        .attr("transform", "translate(" + margin.left + ", " + margin.top + ")");

var x = d3.scaleLog()
    .domain([142, 150000])
    .range([0, width])
    .base(10);

var y = d3.scaleLinear()
    .domain([0, 90])
    .range([height, 0]);

var area = d3.scaleLinear()
    .domain([2000, 1400000000])
    .range([25 * Math.PI, 1500 * Math.PI]);

var color = d3.scaleOrdinal(d3.schemePastel1);

var xLabel = g.append("text")
    .attr("y", height + 50)
    .attr("x", width / 2)
    .attr("font-size", "20px")
    .attr("text-anchor", "middle")
    .text("GDP Per Capita ($)");

var yLabel = g.append("text")
    .attr("transform", "rotate(-90)")
    .attr("y", -40)
    .attr("x", -1 * (height / 2))
    .attr("font-size", "20px")
    .attr("text-anchor", "middle")
    .text("Life Expectancy (Years)");

var timeLabel = g.append("text")
    .attr("y", height - 10)
    .attr("x", width - 40)
    .attr("font-size", "40px")
    .attr("opacity", "0.4")
    .attr("text-anchor", "middle")
    .text("1800");

var xAxisCall = d3.axisBottom(x)
    .tickValues([400, 4000, 40000])
    .tickFormat(d3.format("$.0f"));

g.append("g")
    .attr("class", "x axis")
    .attr("transform", "translate(0, " + height + ")")
    .call(xAxisCall);

var yAxisCall = d3.axisLeft(y);
g.append("g")
    .attr("class", "y axis")
    .call(yAxisCall);

var continents = ["europe", "asia", "americas", "africa"];
var legend = g.append("g")
    .attr("transform", "translate(" + (width - 10) + "," + (height - 125) + ")");

continents.forEach((continent, i) => {
    var legendRow = legend.append("g")
        .attr("transform", "translate(0, " + (i * 20) + ")");
    legendRow.append("rect")
        .attr("width", 10)
        .attr("height", 10)
        .attr("fill", color(continent));
    legendRow.append("text")
        .attr("x", -10)
        .attr("y", 10)
        .attr("text-anchor", "end")
        .style("text-transform", "capitalize")
        .text(continent);
});

d3.json("data/data.json").then((data) => {
    formattedData = data.map((year) => {
        return year["countries"].filter((country) => {
            return (country.income && country.life_exp);
        }).map((country) => {
            country.income = +country.income;
            country.life_exp = +country.life_exp;
            return country;
        });
    });

    step(data);
});

$("#play-button").on("click", function() {
    var button = $(this);
    if (button.text() === "Play") {
        button.text("Pause");
        step();
    } else {
        button.text("Play");
        clearInterval(interval);
    }
});

$("#reset-button").on("click", function() {
    time = 0;
    d3.json("data/data.json").then((data) => {
        update(formattedData[0], data[0].year);
    });
});

$("#continent-select").on("change", function() {
    d3.json("data/data.json").then((data) => {
        update(formattedData[time], data[time].year);
    });
});

function step() {
    d3.json("data/data.json").then((data) => {
        interval = setInterval(() => {
            time = (time < 214) ? time + 1 : 0;
            update(formattedData[time], data[time].year);
        }, 100);
    });
}

function update(data, year) {
    var t = d3.transition().duration(100);
    var continent = $("#continent-select").val();

    var filteredData = data.filter((d) => {
        if (continent === "all") return true;
        else return d.continent === continent;
    });

    timeLabel.text(year);

    var circles = g.selectAll("circle")
        .data(filteredData, (d) => { return d.country; });

    circles.exit().remove();

    circles.enter()
        .append("circle")
        .attr("fill", (d) => { return color(d.continent); })
        .merge(circles)
        .transition(t)
            .attr("cx", (d) => { return x(d.income); })
            .attr("cy", (d) => { return y(d.life_exp); })
            .attr("r", (d) => { return Math.sqrt(area(d.population) / Math.PI); });
}