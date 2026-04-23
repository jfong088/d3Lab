var margin = { left: 80, right: 20, top: 50, bottom: 100 };
var width = 600 - margin.left - margin.right;
var height = 400 - margin.top - margin.bottom;
var flag = true;

var g = d3.select("#chart-area")
    .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
    .append("g")
        .attr("transform", "translate(" + margin.left + ", " + margin.top + ")");

var x = d3.scaleBand()
    .range([0, width])
    .padding(0.2);

var y = d3.scaleLinear()
    .range([height, 0]);

var xAxisGroup = g.append("g")
    .attr("class", "x axis")
    .attr("transform", "translate(0, " + height + ")");

var yAxisGroup = g.append("g")
    .attr("class", "y axis");

g.append("text")
    .attr("class", "x axis-label")
    .attr("x", width / 2)
    .attr("y", height + 60)
    .attr("font-size", "20px")
    .attr("text-anchor", "middle")
    .text("Month");

var yLabel = g.append("text")
    .attr("class", "y axis-label")
    .attr("x", -(height / 2))
    .attr("y", -60)
    .attr("font-size", "20px")
    .attr("text-anchor", "middle")
    .attr("transform", "rotate(-90)")
    .text("Revenue");

d3.json("data/revenues.json").then((data) => {
    data.forEach((d) => {
        d.revenue = +d.revenue;
        d.profit = +d.profit;
    });

    d3.interval(() => {
        var newData = flag ? data : data.slice(1);
        update(newData);
        flag = !flag;
    }, 1000);

    update(data);
}).catch((error) => {
    console.log(error);
});

function update(data) {
    var value = flag ? "revenue" : "profit";
    var t = d3.transition().duration(750);

    x.domain(data.map((d) => { return d.month; }));
    y.domain([0, d3.max(data, (d) => { return d[value]; })]);

    var xAxisCall = d3.axisBottom(x);
    xAxisGroup.transition(t).call(xAxisCall);

    var yAxisCall = d3.axisLeft(y)
        .tickFormat((d) => { return "$" + d; });
    yAxisGroup.transition(t).call(yAxisCall);

    var label = flag ? "Revenue" : "Profit";
    yLabel.text(label);

    var rects = g.selectAll("rect")
        .data(data, (d) => { return d.month; });

    rects.exit()
        .attr("fill", "red")
        .transition(t)
            .attr("y", y(0))
            .attr("height", 0)
        .remove();

    rects.enter().append("rect")
        .attr("fill", "grey")
        .attr("y", y(0))
        .attr("height", 0)
        .attr("x", (d) => { return x(d.month); })
        .attr("width", x.bandwidth)
        .merge(rects)
        .transition(t)
            .attr("x", (d) => { return x(d.month); })
            .attr("width", x.bandwidth)
            .attr("y", (d) => { return y(d[value]); })
            .attr("height", (d) => { return height - y(d[value]); });
}