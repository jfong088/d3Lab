var svg = d3.select("#chart-area")
    .append("svg")
    .attr("width", 500)
    .attr("height", 1000);

d3.json("data/buildings.json").then((data) => {
    data.forEach((d) => {
        d.height = +d.height;
    });

    var rectangles = svg.selectAll("rect")
        .data(data);

    rectangles.enter()
        .append("rect")
        .attr("x", (d, i) => {
            return (i * 45);
        })
        .attr("y", (d) => {
            return 1000 - d.height;
        })
        .attr("width", 30)
        .attr("height", (d) => {
            return d.height;
        })
        .attr("fill", "grey");
}).catch((error) => {
    console.log(error);
});