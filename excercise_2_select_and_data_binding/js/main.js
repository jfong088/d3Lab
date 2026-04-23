/*
*    main.js
*/

var data = [10, 20, 5, 25, 15]

var svg = d3.select("#chart-area").append("svg")
    .attr("width", "400")
    .attr("height", "400");

var rects = svg.selectAll("rect")
    .data(data);

rects.enter()
    .append("rect")
        .attr("x", (d, i) => {
            return (i * 60)
        })
        .attr("y", (d) => {
            return (400 - d);
        })
        .attr("width", 40)
        .attr("height", (d) => {
            return d;
        })
        .attr("fill", "green");
